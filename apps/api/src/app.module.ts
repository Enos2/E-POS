
/**
 * =========================================================
 * PROJECT: E-POS
 * FILE: apps/api/src/app.module.ts
 * PURPOSE: Root API module and global configuration.
 * =========================================================
 */

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '../../.env'],
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

/**
 * ================= END OF FILE ==========================
 * PROJECT: E-POS
 * LOCATION: apps/api/src/app.module.ts
 * =========================================================
 */
