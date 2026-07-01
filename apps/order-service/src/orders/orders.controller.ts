import { Controller, Get, Post, Patch, Param, Body, UseGuards, Request } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../common/role.enum';

@Controller('orders')
@UseGuards(JwtAuthGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(@Body() dto: CreateOrderDto, @Request() req: { user: { email: string } }) {
    if (!dto.customerId) dto.customerId = req.user.email;
    return this.ordersService.create(dto);
  }

  @Get()
  @UseGuards(RolesGuard)
  @Roles(Role.Admin, Role.Supervisor)
  findAll() {
    return this.ordersService.findAll();
  }

  @Get(':id')
  @UseGuards(RolesGuard)
  @Roles(Role.Admin, Role.Supervisor)
  findOne(@Param('id') id: string) {
    return this.ordersService.findOne(id);
  }

  @Patch(':id/confirm')
  @UseGuards(RolesGuard)
  @Roles(Role.Admin, Role.Supervisor)
  confirm(@Param('id') id: string) {
    return this.ordersService.confirm(id);
  }

  @Patch(':id/fulfill')
  @UseGuards(RolesGuard)
  @Roles(Role.Admin, Role.Supervisor)
  fulfill(@Param('id') id: string) {
    return this.ordersService.fulfill(id);
  }

  @Patch(':id/cancel')
  @UseGuards(RolesGuard)
  @Roles(Role.Admin, Role.Supervisor)
  cancel(@Param('id') id: string) {
    return this.ordersService.cancel(id);
  }

}
