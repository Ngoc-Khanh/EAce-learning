export interface IHealthStatus {
  status: 'ok' | 'booting' | 'error'
  uptime: number
  uptimeFormatted: string
  metrics: {
    cpu: string
    memory: string
  }
  version: string
  commit: string | null
}
