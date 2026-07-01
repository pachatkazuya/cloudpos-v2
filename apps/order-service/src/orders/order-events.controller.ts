import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { OrdersService } from './orders.service';
import { Events } from '../messaging/events';

@Controller()
export class OrderEventsController {
  constructor(private readonly ordersService: OrdersService) {}

  @MessagePattern(Events.PAYMENT_COMPLETED)
  async onPaymentCompleted(@Payload() data: { orderId: string }) {
    await this.ordersService.markPaid(data.orderId);
  }

  @MessagePattern(Events.PAYMENT_FAILED)
  async onPaymentFailed(@Payload() data: { orderId: string }) {
    await this.ordersService.markCancelled(data.orderId);
  }
}
