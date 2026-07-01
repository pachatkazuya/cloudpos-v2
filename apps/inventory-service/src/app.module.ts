import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { HealthController } from "./health.controller";
import { InventoryModule } from "./inventory/inventory.module";
import { Stock } from "./inventory/stock.entity";
import { StockMovement } from "./inventory/stock-movement.entity";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (config: ConfigService) => ({
        type: "postgres",
        host: config.get("POSTGRES_HOST", "localhost"),
        port: config.get<number>("POSTGRES_PORT", 5432),
        username: config.get("POSTGRES_USER", "cloudpos"),
        password: config.get("POSTGRES_PASSWORD", "cloudpos_dev_password"),
        database: config.get("POSTGRES_DB", "cloudpos_inventory"),
        entities: [Stock, StockMovement],
        synchronize: true,
        logging: config.get("NODE_ENV") !== "production",
      }),
      inject: [ConfigService],
    }),
    InventoryModule,
  ],
  controllers: [AppController, HealthController],
  providers: [AppService],
})
export class AppModule {}