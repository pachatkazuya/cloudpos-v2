import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { OrderItem } from './order-item.entity';

export enum OrderStatus {
  Pending   = 'Pending',
  Confirmed = 'Confirmed',
  Paid      = 'Paid',
  Fulfilled = 'Fulfilled',
  Cancelled = 'Cancelled',
}

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() customerId: string;
  @Column({ type: 'enum', enum: OrderStatus, default: OrderStatus.Pending }) status: OrderStatus;
  @Column({ type: 'decimal', precision: 10, scale: 2 }) totalAmount: number;
  @Column({ nullable: true }) notes: string;
  @OneToMany(() => OrderItem, (item) => item.order, { cascade: true, eager: true })
  items: OrderItem[];
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
