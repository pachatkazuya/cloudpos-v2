import { IsString, IsNotEmpty, IsArray, ValidateNested, IsOptional, ArrayMinSize, IsNumber, IsPositive } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateOrderItemDto {
  @IsString() @IsNotEmpty() productId: string;
  @IsString() @IsNotEmpty() sku: string;
  @IsString() @IsNotEmpty() name: string;
  @IsNumber() @IsPositive() @Type(() => Number) quantity: number;
  @IsNumber() @IsPositive() @Type(() => Number) unitPrice: number;
}

export class CreateOrderDto {
  @IsString() @IsNotEmpty() customerId: string;
  @IsArray() @ValidateNested({ each: true }) @ArrayMinSize(1) @Type(() => CreateOrderItemDto)
  items: CreateOrderItemDto[];
  @IsString() @IsOptional() notes?: string;
}
