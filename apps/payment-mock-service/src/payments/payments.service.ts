import { Injectable, Inject, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClientProxy } from '@nestjs/microservices';
import { Payment, PaymentMethod, PaymentStatus } from './payment.entity';
import { ProcessPaymentDto } from './dto/process-payment.dto';
import { Events } from '../messaging/events';

const SUCCESS_RATE = 0.9;

@Injectable()
export class PaymentsService {
  private readonly logger = new Logger(PaymentsService.name);

  constructor(
    @InjectRepository(Payment) private readonly repo: Repository<Payment>,
    @Inject('ORDER_SERVICE') private readonly orderClient: ClientProxy,
  ) {}

  async process(dto: ProcessPaymentDto): Promise<Payment> {
    const payment = this.repo.create({
      orderId: dto.orderId,
      amount: dto.amount,
      method: dto.method ?? PaymentMethod.Card,
    });

    const success = Math.random() < SUCCESS_RATE;

    if (success) {
      payment.status = PaymentStatus.Completed;
      payment.transactionRef = `TXN-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
      payment.processedAt = new Date();
    } else {
      payment.status = PaymentStatus.Failed;
      payment.failureReason = 'Card declined (simulated)';
      payment.processedAt = new Date();
    }

    const saved = await this.repo.save(payment);

    const event = success ? Events.PAYMENT_COMPLETED : Events.PAYMENT_FAILED;
    this.orderClient.emit(event, {
      orderId: saved.orderId,
      paymentId: saved.id,
      amount: saved.amount,
      transactionRef: saved.transactionRef ?? null,
      failureReason: saved.failureReason ?? null,
    });

    this.logger.log(`Payment ${saved.status} for order ${saved.orderId} — ref: ${saved.transactionRef ?? 'N/A'}`);
    return saved;
  }

  async findByOrder(orderId: string): Promise<Payment | null> {
    return this.repo.findOne({ where: { orderId }, order: { createdAt: 'DESC' } });
  }

  async handleOrderCreated(data: { orderId: string; totalAmount: number }): Promise<void> {
    this.logger.log(`Auto-processing payment for order ${data.orderId}`);
    await this.process({ orderId: data.orderId, amount: data.totalAmount });
  }
}
