import { Controller, Get } from '@nestjs/common'
import { HealthService } from './health.service'
import { IHealthStatus } from './types'

@Controller('/health')
export class HealthController {
  public constructor(private readonly healthService: HealthService) {}

  @Get()
  public async getHealthStatus(): Promise<IHealthStatus> {
    return await this.healthService.getHealthStatus()
  }
}
