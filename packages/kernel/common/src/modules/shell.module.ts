import { Injectable, Module } from '@nestjs/common'
import { execFile } from 'child_process'

export interface IShellService {
  exec(
    command: string,
    args: string[],
    env?: Record<string, string>
  ): Promise<[string, string]>
}

export const IShellService = Symbol('IShellService')

@Injectable()
export class ShellService implements IShellService {
  public exec(
    command: string,
    args: string[],
    env?: Record<string, string>
  ): Promise<[string, string]> {
    return new Promise((resolve) => {
      execFile(
        command,
        args,
        {
          cwd: process.cwd(),
          env: { ...process.env, ...(env ?? {}) },
        },
        (_err, stdout, stderr) => {
          resolve([stdout, stderr])
        }
      )
    })
  }
}

@Module({})
export class ShellModule {
  public static forRoot(global = false) {
    return {
      module: ShellModule,
      providers: [
        {
          provide: IShellService,
          useClass: ShellService,
        },
      ],
      exports: [IShellService],
      global,
    }
  }
}
