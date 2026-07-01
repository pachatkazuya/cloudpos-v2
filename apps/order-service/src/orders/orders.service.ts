import { Injectable, NotFoundException, BadRequestException, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClientProxy } from '@nestjs/microservices';
import { Order, OrderStatus } from './order.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { Events } from '../messaging/events';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order) private readonly orderRepo: Repository<Order>,
    @Inject('PAYMENT_SERVICE') private readonly paymentClient: ClientProxy,
    @Inject('REPORTING_SERVICE') private readonly reportingClient: ClientProxy,
  ) {}

  async create(dto: CreateOrderDto): Promise<Order> {
    const totalAmount = dto.items.reduce(
      (sum, item) => sum + item.quantity * item.unitPrice,
      0,
    );

    const order = this.orderRepo.create({
      customerId: dto.customerId,
      notes: dto.notes,
      totalAmount,
      items: dto.items.map((item) => ({
        productId: item.productId,
        sku: item.sku,
        name: item.name,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        subtotal: item.quantity * item.unitPrice,
      })),
    });

    const saved = await this.orderRepo.save(order);
    this.paymentClient.emit(Events.ORDER_CREATED, {
      orderId: saved.id,
      customerId: saved.customerId,
      totalAmount: saved.totalAmount,
    });
    return saved;
  }

  async findAll(): Promise<Order[]> {
    return this.orderRepo.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<Order> {
    const order = await this.orderRepo.findOne({ where: { id } });
    if (!order) throw new NotFoundException(`Order ${id} not found`);
    return order;
  }

  async confirm(id: string): Promise<Order> {
    const order = await this.findOne(id);
    if (order.status !== OrderStatus.Pending)
      throw new BadRequestException(`Order must be Pending to confirm (current: ${order.status})`);
    order.status = OrderStatus.Confirmed;
    return this.orderRepo.save(order);
  }

  async markPaid(orderId: string): Promise<void> {
    const order = await this.findOne(orderId);
    if (order.status === OrderStatus.Confirmed || order.status === OrderStatus.Pending) {
      order.status = OrderStatus.Paid;
      await this.orderRepo.save(order);
    }
  }

  async markCancelled(orderId: string): Promise<void> {
    const order = await this.findOne(orderId);
    if (order.status !== OrderStatus.Fulfilled) {
      order.status = OrderStatus.Cancelled;
      await this.orderRepo.save(order);
    }
  }

  async fulfill(id: string): Promise<Order> {
    const order = await this.findOne(id);
    if (order.status !== OrderStatus.Paid)
      throw new BadRequestException(`Order must be Paid to fulfill (current: ${order.status})`);
    order.status = OrderStatus.Fulfilled;
    const saved = await this.orderRepo.save(order);
    this.reportingClient.emit(Events.ORDER_FULFILLED, {
      orderId: saved.id,
      customerId: saved.customerId,
      totalAmount: saved.totalAmount,
      itemCount: saved.items.length,
      fulfilledAt: new Date().toISOString(),
    });
    return saved;
  }

  async cancel(id: string): Promise<Order> {
    const order = await this.findOne(id);
    if (order.status === OrderStatus.Fulfilled)
      throw new BadRequestException('Cannot cancel a fulfilled order');
    order.status = OrderStatus.Cancelled;
    return this.orderRepo.save(order);
  }
}
