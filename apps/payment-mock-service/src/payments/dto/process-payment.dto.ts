import { IsString, IsNotEmpty, IsNumber, IsPositive, IsEnum, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { PaymentMethod } from '../payment.entity';

export class ProcessPaymentDto {
  @IsString() @IsNotEmpty() orderId: string;
  @Type(() => Number) @IsNumber() @IsPositive() amount: number;
  @IsEnum(PaymentMethod) @IsOptional() method?: PaymentMethod = PaymentMethod.Card;
}
