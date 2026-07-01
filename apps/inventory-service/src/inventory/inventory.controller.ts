import { Controller, Get, Post, Patch, Param, Body, UseGuards, Request } from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { AdjustStockDto, SetThresholdDto } from './dto/adjust-stock.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../common/role.enum';

@Controller('inventory')
@UseGuards(JwtAuthGuard)
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get('low-stock')
  @UseGuards(RolesGuard)
  @Roles(Role.Admin, Role.Supervisor)
  getLowStockAlerts() {
    return this.inventoryService.getLowStockAlerts();
  }

  @Get(':productId')
  getStock(@Param('productId') productId: string) {
    return this.inventoryService.getStock(productId);
  }

  @Get(':productId/movements')
  @UseGuards(RolesGuard)
  @Roles(Role.Admin, Role.Supervisor)
  getMovements(@Param('productId') productId: string) {
    return this.inventoryService.getMovements(productId);
  }

  @Post(':productId/adjust')
  @UseGuards(RolesGuard)
  @Roles(Role.Admin, Role.Supervisor)
  adjustStock(
    @Param('productId') productId: string,
    @Body() dto: AdjustStockDto,
    @Request() req: { user: { email: string } },
  ) {
    return this.inventoryService.adjustStock(productId, dto, req.user.email);
  }

  @Patch(':productId/threshold')
  @UseGuards(RolesGuard)
  @Roles(Role.Admin)
  setThreshold(@Param('productId') productId: string, @Body() dto: SetThresholdDto) {
    return this.inventoryService.setThreshold(productId, dto);
  }
}
