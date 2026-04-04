import { ExecutionContext, Injectable } from '@nestjs/common'
import { ThrottlerGuard } from '@nestjs/throttler'
import type { FastifyReply, FastifyRequest } from 'fastify'

@Injectable()
export class FastifyThrottlerGuard extends ThrottlerGuard {
  protected getRequestResponse(context: ExecutionContext) {
    const ctx = context.switchToHttp()
    return {
      req: ctx.getRequest<FastifyRequest>(),
      res: ctx.getResponse<FastifyReply>(),
    }
  }

  protected getTracker(req: FastifyRequest): Promise<string> {
    return Promise.resolve(req.ip)
  }
}
