import { IsString, IsNotEmpty, IsNumber, IsPositive, IsOptional, IsBoolean } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateProductDto {
  @IsString() @IsNotEmpty() name: string;
  @IsString() @IsOptional() description?: string;
  @Type(() => Number) @IsNumber() @IsPositive() price: number;
  @IsString() @IsNotEmpty() sku: string;
  @IsString() @IsNotEmpty() category: string;
  @IsBoolean() @IsOptional() isActive?: boolean;
}
