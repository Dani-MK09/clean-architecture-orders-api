import { InMemoryOrderRepository } from '../infrastructure/persistence/in-memory/InMemoryOrderRepository.js'
import { PostgresOrderRepository } from '../infrastructure/persistence/postgres/PostgresOrderRepository.js'
import { StaticPricingService } from '../infrastructure/http/StaticPricingService.js'
import { NoopEventBus } from '../infrastructure/messaging/NoopEventBus.js'
import { OutboxEventBus } from '../infrastructure/messaging/OutboxEventBus.js'
import { CreateOrder } from '../application/use-cases/CreateOrder.js'
import { AddItemToOrder } from '../application/use-cases/AddItemToOrder.js'
import { OrderRepository } from '../application/ports/OrderRepository.js'
import { PricingService } from '../application/ports/PricingService.js'
import { EventBus } from '../application/ports/EventBus.js'
import { ServerDependencies } from '../application/ports/ServerDependencies.js'
import { PinoLogger } from '../infrastructure/logging/PinoLogger.js'
import { Logger } from '../application/ports/Logger.js'
import { DatabaseFactory } from '../infrastructure/database/DatabaseFactory.js'
import { config } from './config.js'


export interface Dependencies extends ServerDependencies {
  // Ports
  orderRepository: OrderRepository
  pricingService: PricingService
  eventBus: EventBus
  logger: Logger
  
  cleanup?(): Promise<void>
}

export async function buildContainer(): Promise<Dependencies> {
  // Infrastructure layer - Adapters
  let orderRepository: OrderRepository
  let eventBus: EventBus
  let cleanup: (() => Promise<void>) | undefined
  
  if (config.DATABASE_TYPE === 'postgres') {
    const pool = DatabaseFactory.createPool()
    const client = await pool.connect()
    orderRepository = new PostgresOrderRepository(client)
    eventBus = new OutboxEventBus(pool)
    cleanup = async () => {
      client.release()
      await DatabaseFactory.closePool()
    }
  } else {
    orderRepository = new InMemoryOrderRepository()
    eventBus = new NoopEventBus()
  }
  
  const pricingService = new StaticPricingService()
  const logger = new PinoLogger()

  // Application layer - Use Cases
  const createOrderUseCase = new CreateOrder(orderRepository, eventBus)
  const addItemToOrderUseCase = new AddItemToOrder(orderRepository, pricingService, eventBus)

  return {
    // Ports
    orderRepository,
    pricingService,
    eventBus,
    logger,
    
    // Use Cases
    createOrderUseCase,
    addItemToOrderUseCase,
    
    cleanup
  }
}