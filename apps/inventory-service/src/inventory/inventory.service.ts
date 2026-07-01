import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Stock } from './stock.entity';
import { StockMovement, MovementType } from './stock-movement.entity';
import { AdjustStockDto, SetThresholdDto } from './dto/adjust-stock.dto';

@Injectable()
export class InventoryService {
  constructor(
    @InjectRepository(Stock) private readonly stockRepo: Repository<Stock>,
    @InjectRepository(StockMovement) private readonly movementRepo: Repository<StockMovement>,
  ) {}

  async getOrCreateStock(productId: string): Promise<Stock> {
    let stock = await this.stockRepo.findOne({ where: { productId } });
    if (!stock) {
      stock = this.stockRepo.create({ productId, quantity: 0 });
      stock = await this.stockRepo.save(stock);
    }
    return stock;
  }

  async getStock(productId: string): Promise<Stock & { isLowStock: boolean }> {
    const stock = await this.getOrCreateStock(productId);
    return { ...stock, isLowStock: stock.quantity <= stock.lowStockThreshold };
  }

  async adjustStock(
    productId: string,
    dto: AdjustStockDto,
    performedBy: string,
  ): Promise<{ stock: Stock; movement: StockMovement; isLowStock: boolean }> {
    const stock = await this.getOrCreateStock(productId);
    const previousQuantity = stock.quantity;
    let delta: number;

    switch (dto.type) {
      case MovementType.IN:
        delta = dto.quantity;
        break;
      case MovementType.OUT:
        if (stock.quantity < dto.quantity) {
          throw new BadRequestException(
            `Insufficient stock: have ${stock.quantity}, requested ${dto.quantity}`,
          );
        }
        delta = -dto.quantity;
        break;
      case MovementType.ADJUSTMENT:
        delta = dto.quantity - stock.quantity;
        break;
    }

    stock.quantity = previousQuantity + delta;
    const savedStock = await this.stockRepo.save(stock);

    const movement = await this.movementRepo.save(
      this.movementRepo.create({
        productId,
        type: dto.type,
        delta,
        previousQuantity,
        newQuantity: savedStock.quantity,
        reason: dto.reason,
        performedBy,
      }),
    );

    return {
      stock: savedStock,
      movement,
      isLowStock: savedStock.quantity <= savedStock.lowStockThreshold,
    };
  }

  async setThreshold(productId: string, dto: SetThresholdDto): Promise<Stock> {
    const stock = await this.getOrCreateStock(productId);
    stock.lowStockThreshold = dto.lowStockThreshold;
    return this.stockRepo.save(stock);
  }

  async getMovements(productId: string): Promise<StockMovement[]> {
    return this.movementRepo.find({
      where: { productId },
      order: { createdAt: 'DESC' },
    });
  }

  async getLowStockAlerts(): Promise<Array<Stock & { isLowStock: boolean }>> {
    const stocks = await this.stockRepo
      .createQueryBuilder('stock')
      .where('stock.quantity <= stock.lowStockThreshold')
      .getMany();
    return stocks.map((s) => ({ ...s, isLowStock: true }));
  }
}
