import { Inject, Injectable } from '@nestjs/common'
import {
  IGetUsersCommand,
  IGetUsersResult,
  IGetUsersUseCase,
} from 'src/application/contracts/user'
import { IUserRepository } from 'src/domain/ports/repositories'

@Injectable()
export class GetUsersUseCase implements IGetUsersUseCase {
  public constructor(
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository,
  ) {}

  public async handle(command: IGetUsersCommand): Promise<IGetUsersResult> {
    const page = Math.max(command.page ?? 1, 1)
    const limit = Math.min(Math.max(command.limit ?? 10, 1), 100)
    const skip = (page - 1) * limit

    const qb = this.userRepository
      .createQueryBuilder('user')
      .select([
        'user.globalId',
        'user.username',
        'user.email',
        'user.firstName',
        'user.lastName',
        'user.avatar',
        'user.role',
        'user.status',
        'user.createdAt',
      ])

    if (command.search) {
      qb.andWhere(
        '(user.username ILIKE :search OR user.email ILIKE :search OR user.firstName ILIKE :search OR user.lastName ILIKE :search)',
        { search: `%${command.search}%` },
      )
    }

    if (command.role) {
      qb.andWhere('user.role = :role', { role: command.role })
    }

    if (command.status) {
      qb.andWhere('user.status = :status', { status: command.status })
    }

    const [users, total] = await qb
      .orderBy('user.createdAt', 'DESC')
      .skip(skip)
      .take(limit)
      .getManyAndCount()

    return {
      users: users.map((u: any) => ({
        globalId: u.globalId,
        username: u.username,
        email: u.email,
        firstName: u.firstName,
        lastName: u.lastName,
        avatar: u.avatar,
        role: u.role,
        status: u.status,
        createdAt: u.createdAt,
      })),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page < Math.ceil(total / limit),
        hasPreviousPage: page > 1,
      },
    }
  }
}
