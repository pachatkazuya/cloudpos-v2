import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { WinstonModule } from 'nest-winston';
import * as winston from 'winston';

async function bootstrap() {
  const serviceName = process.env.SERVICE_NAME ?? 'unknown';
  const port = parseInt(process.env.PORT ?? '3000', 10);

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
  await app.listen(port);
  logger.log(serviceName + ' started on port ' + port);
}

bootstrap();
