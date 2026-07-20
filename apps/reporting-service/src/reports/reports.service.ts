import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SaleRecord } from './sale-record.entity';

@Injectable()
export class ReportsService {
  private readonly logger = new Logger(ReportsService.name);

  constructor(
    @InjectRepository(SaleRecord) private readonly repo: Repository<SaleRecord>,
  ) {}

  async recordSale(data: {
    orderId: string;
    customerId: string;
    totalAmount: number;
    itemCount: number;
    fulfilledAt: string;
  }): Promise<void> {
    const fulfilledAt = new Date(data.fulfilledAt);
    const saleDate = fulfilledAt.toISOString().split('T')[0];

    const record = this.repo.create({
      orderId: data.orderId,
      customerId: data.customerId,
      totalAmount: data.totalAmount,
      itemCount: data.itemCount,
      saleDate,
      fulfilledAt,
    });

    await this.repo.save(record);
    this.logger.log(`Sale recorded: order=${data.orderId} amount=${data.totalAmount}`);
  }

  async getDailySales(days = 30): Promise<Array<{ date: string; orders: number; revenue: string }>> {
    const since = new Date();
    since.setDate(since.getDate() - days);

    const rows = await this.repo
      .createQueryBuilder('s')
      .select('s.saleDate', 'date')
      .addSelect('COUNT(s.id)', 'orders')
      .addSelect('SUM(s.totalAmount)', 'revenue')
      .where('s.saleDate >= :since', { since: since.toISOString().split('T')[0] })
      .groupBy('s.saleDate')
      .orderBy('s.saleDate', 'DESC')
      .getRawMany<{ date: string; orders: string; revenue: string }>();

    return rows.map(r => ({ date: r.date, orders: parseInt(r.orders, 10), revenue: r.revenue }));
  }

  async getSummary(): Promise<{ totalOrders: number; totalRevenue: string; avgOrderValue: string }> {
    const result = await this.repo
      .createQueryBuilder('s')
      .select('COUNT(s.id)', 'totalOrders')
      .addSelect('SUM(s.totalAmount)', 'totalRevenue')
      .addSelect('AVG(s.totalAmount)', 'avgOrderValue')
      .getRawOne<{ totalOrders: string; totalRevenue: string; avgOrderValue: string }>();

    return {
      totalOrders: parseInt(result?.totalOrders ?? '0', 10),
      totalRevenue: parseFloat(result?.totalRevenue ?? '0').toFixed(2),
      avgOrderValue: parseFloat(result?.avgOrderValue ?? '0').toFixed(2),
    };
  }

  async getRecent(limit = 20): Promise<SaleRecord[]> {
    return this.repo.find({ order: { fulfilledAt: 'DESC' }, take: limit });
  }
}
