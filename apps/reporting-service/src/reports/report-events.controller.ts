import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { ReportsService } from './reports.service';
import { Events } from '../messaging/events';

@Controller()
export class ReportEventsController {
  constructor(private readonly reportsService: ReportsService) {}

  @EventPattern(Events.ORDER_FULFILLED)
  async onOrderFulfilled(
    @Payload() data: { orderId: string; customerId: string; totalAmount: number; itemCount: number; fulfilledAt: string },
  ) {
    await this.reportsService.recordSale(data);
  }
}
