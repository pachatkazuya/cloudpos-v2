import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

export enum PaymentMethod {
  Card   = 'Card',
  Cash   = 'Cash',
  QRCode = 'QRCode',
}

export enum PaymentStatus {
  Pending   = 'Pending',
  Completed = 'Completed',
  Failed    = 'Failed',
}

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() orderId: string;
  @Column({ type: 'decimal', precision: 10, scale: 2 }) amount: number;
  @Column({ type: 'enum', enum: PaymentMethod, default: PaymentMethod.Card }) method: PaymentMethod;
  @Column({ type: 'enum', enum: PaymentStatus, default: PaymentStatus.Pending }) status: PaymentStatus;
  @Column({ nullable: true }) transactionRef: string;
  @Column({ nullable: true }) failureReason: string;
  @Column({ type: 'timestamptz', nullable: true }) processedAt: Date;
  @CreateDateColumn() createdAt: Date;
}
