import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../common/role.enum';

@Controller('reports')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.Admin, Role.Supervisor)
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('sales/daily')
  getDailySales(@Query('days') days?: string) {
    return this.reportsService.getDailySales(days ? parseInt(days, 10) : 30);
  }

  @Get('sales/summary')
  getSummary() {
    return this.reportsService.getSummary();
  }

  @Get('recent')
  getRecent(@Query('limit') limit?: string) {
    return this.reportsService.getRecent(limit ? parseInt(limit, 10) : 20);
  }

}
