
/**
 * =========================================================
 * PROJECT: E-POS
 * FILE: apps/api/src/app.service.ts
 * PURPOSE: Provides API health status and runtime metadata.
 * =========================================================
 */

import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth() {
    return {
      status: 'ok',
      service: 'e-pos-api',
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.floor(process.uptime()),
      database: 'not-configured',
    };
  }
}

/**
 * ================= END OF FILE ==========================
 * PROJECT: E-POS
 * LOCATION: apps/api/src/app.service.ts
 * =========================================================
 */
