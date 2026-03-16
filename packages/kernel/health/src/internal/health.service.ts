import { Injectable, OnApplicationBootstrap } from '@nestjs/common'
import { cpus } from 'os'
import { IHealthStatus } from './types'

@Injectable()
export class HealthService implements OnApplicationBootstrap {
  private previousCpuUsage: NodeJS.CpuUsage = process.cpuUsage()
  private cpuUsageUser: number
  private cpuUsageSystem: number
  private cpuFreq: number
  private status: IHealthStatus['status'] = 'booting'

  public constructor() {
    setInterval(() => {
      this.previousCpuUsage = process.cpuUsage(this.previousCpuUsage)

      this.cpuUsageUser = this.previousCpuUsage.user
      this.cpuUsageSystem = this.previousCpuUsage.system
      const cores = cpus()
      this.cpuFreq =
        cores.reduce((acc, cpu) => acc + cpu.speed, 0) / cores.length
    }, 1000)
  }

  private formatDuration(seconds: number): string {
    const toFixed = (num: number) => num.toFixed(num < 10 ? 1 : 0)

    if (seconds < 60) return `${toFixed(seconds)}s`

    if (seconds < 3600) {
      const minutes = seconds / 60
      return `${toFixed(minutes)}m`
    }

    if (seconds < 86400) {
      const hours = seconds / 3600
      return `${toFixed(hours)}h`
    }

    const days = seconds / 86400
    return `${toFixed(days)}d`
  }

  private formatCpuUsage(usage: number): string {
    const usagePercentage = usage / 1e6
    const usageFreq = usagePercentage * this.cpuFreq

    return `${usagePercentage.toFixed(2)}% (${usageFreq.toFixed(2)} MHz)`
  }

  public async getHealthStatus(): Promise<IHealthStatus> {
    const uptime = process.uptime()
    const memoryUsage = process.memoryUsage()

    return {
      status: this.status,
      uptime: parseFloat(uptime.toFixed(2)),
      uptimeFormatted: this.formatDuration(uptime),
      metrics: {
        cpu: `user ${this.formatCpuUsage(this.cpuUsageUser)}, system ${this.formatCpuUsage(this.cpuUsageSystem)}`,
        memory: `${(memoryUsage.rss / 1024 / 1024).toFixed(2)} MB`,
      },
      version: process.env.npm_package_version || 'unknown',
      commit: null,
    }
  }

  public onApplicationBootstrap(): void {
    this.status = 'ok'
  }
}
