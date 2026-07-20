import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('sale_records')
export class SaleRecord {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() orderId: string;
  @Column() customerId: string;
  @Column({ type: 'decimal', precision: 10, scale: 2 }) totalAmount: number;
  @Column({ type: 'int' }) itemCount: number;
  @Column({ type: 'date' }) saleDate: string;
  @Column({ type: 'timestamptz' }) fulfilledAt: Date;
  @CreateDateColumn() createdAt: Date;
}
