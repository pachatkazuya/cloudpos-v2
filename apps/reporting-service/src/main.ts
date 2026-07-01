import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { Transport, MicroserviceOptions } from "@nestjs/microservices";
import { AppModule } from "./app.module";
import { WinstonModule } from "nest-winston";
import * as winston from "winston";

async function bootstrap() {
  const serviceName = process.env.SERVICE_NAME ?? "unknown";
  const port = parseInt(process.env.PORT ?? "3000", 10);
  const rmqUrl = process.env.RABBITMQ_URL ?? "amqp://cloudpos:cloudpos_rabbit_password@localhost:5672/cloudpos";

  const logger = WinstonModule.createLogger({
    transports: [
      new winston.transports.Console({
        format: winston.format.combine(
          winston.format.timestamp(),
          winston.format((info) => ({ ...info, service: serviceName }))(),
          winston.format.json(),
        ),
      }),
    ],
  });

  const app = await NestFactory.create(AppModule, { logger });

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: [rmqUrl],
      queue: "cloudpos_reporting_queue",
      queueOptions: { durable: true },
      noAck: false,
    },
  });

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }));
  await app.startAllMicroservices();
  await app.listen(port);
  logger.log(serviceName + " started on port " + port);
}

bootstrap();