
/**
 * =========================================================
 * PROJECT: E-POS
 * FILE: apps/api/src/main.ts
 * PURPOSE: API bootstrap, security headers, validation and
 * HTTP server configuration.
 * =========================================================
 */

import 'reflect-metadata';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import helmet from 'helmet';
import { AppModule } from './app.module';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  const config = app.get(ConfigService);
  const port = config.get<number>('PORT', 3000);
  const frontendUrl = config.get<string>(
    'FRONTEND_URL',
    'http://localhost:5173',
  );

  app.setGlobalPrefix('api');
  app.use(helmet());

  app.enableCors({
    origin: frontendUrl.split(',').map((url) => url.trim()),
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  await app.listen(port, '0.0.0.0');
  console.log(`E-POS API listening on http://localhost:${port}/api`);
}

void bootstrap();

/**
 * ================= END OF FILE ==========================
 * PROJECT: E-POS
 * LOCATION: apps/api/src/main.ts
 * =========================================================
 */
