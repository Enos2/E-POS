
/**
 * =========================================================
 * PROJECT: E-POS
 * FILE: apps/api/src/app.controller.ts
 * PURPOSE: API health and service information endpoints.
 * =========================================================
 */

import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('health')
  getHealth() {
    return this.appService.getHealth();
  }

  @Get()
  getInformation() {
    return {
      name: 'E-POS API',
      version: '1.0.0',
      status: 'running',
      documentation: 'API documentation will be available here.',
    };
  }
}

/**
 * ================= END OF FILE ==========================
 * PROJECT: E-POS
 * LOCATION: apps/api/src/app.controller.ts
 * =========================================================
 */
