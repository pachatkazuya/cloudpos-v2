import { IsEnum, IsInt, IsPositive, IsString, IsOptional, Min } from 'class-validator';
import { MovementType } from '../stock-movement.entity';

export class AdjustStockDto {
  @IsEnum(MovementType)
  type: MovementType;

  @IsInt() @IsPositive()
  quantity: number;

  @IsString() @IsOptional()
  reason?: string;
}

export class SetThresholdDto {
  @IsInt() @Min(0)
  lowStockThreshold: number;
}
