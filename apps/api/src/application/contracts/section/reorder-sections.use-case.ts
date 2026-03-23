import { IUseCase } from '@eace-learning/lib.common'
import {
  IReorderSectionsBodyDto,
  IReorderSectionsResponseDto,
} from '@eace-learning/lib.types'

export interface IReorderSectionsCommand extends IReorderSectionsBodyDto {
  userGlobalId: string
}

export interface IReorderSectionsResult extends IReorderSectionsResponseDto {}

export interface IReorderSectionsUseCase extends IUseCase<
  IReorderSectionsCommand,
  IReorderSectionsResult
> {}

export const IReorderSectionsUseCase = Symbol('IReorderSectionsUseCase')
