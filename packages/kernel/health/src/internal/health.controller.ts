import { Controller, Get } from '@nestjs/common'
import { HealthService } from './health.service'
import { IHealthStatus } from './types'

@Controller('/health')
export class HealthController {
  public constructor(private readonly healthService: HealthService) {}

  @Get()
  public getHealthStatus(): IHealthStatus {
    return this.healthService.getHealthStatus()
  }
}
