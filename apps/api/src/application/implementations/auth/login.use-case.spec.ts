import { JwtService } from '@nestjs/jwt'
import { Test } from '@nestjs/testing'
import * as argon2 from 'argon2'
import { UserStatuses } from '@eace-learning/lib.types'
import { IUserRepository } from 'src/domain/ports/repositories'
import {
  InvalidCredentialsException,
  UserBannedException,
} from 'src/domain/exceptions'
import { LoginUseCase } from './login.use-case'

describe('LoginUseCase', () => {
  let useCase: LoginUseCase
  let userRepository: { findOneBy: jest.Mock }
  let jwtService: { sign: jest.Mock }

  beforeEach(async () => {
    userRepository = { findOneBy: jest.fn() }
    jwtService = { sign: jest.fn().mockReturnValue('mock-token') }

    const module = await Test.createTestingModule({
      providers: [
        LoginUseCase,
        { provide: IUserRepository, useValue: userRepository },
        { provide: JwtService, useValue: jwtService },
      ],
    }).compile()

    useCase = module.get(LoginUseCase)
  })

  it('should login with valid email and password', async () => {
    const hashed = await argon2.hash('password123')
    userRepository.findOneBy.mockResolvedValue({
      id: 1,
      globalId: 'uuid-1',
      username: 'john',
      email: 'john@test.com',
      password: hashed,
      role: 'STUDENT',
      status: UserStatuses.ACTIVE,
    })

    const result = await useCase.handle({
      account: 'john@test.com',
      password: 'password123',
    })

    expect(result.accessToken).toBe('mock-token')
    expect(result.refreshToken).toBe('mock-token')
    expect(result.user.email).toBe('john@test.com')
    expect(userRepository.findOneBy).toHaveBeenCalledWith({
      email: 'john@test.com',
    })
  })

  it('should login with username instead of email', async () => {
    const hashed = await argon2.hash('password123')
    userRepository.findOneBy.mockResolvedValue({
      id: 1,
      globalId: 'uuid-1',
      username: 'john',
      email: 'john@test.com',
      password: hashed,
      role: 'STUDENT',
      status: UserStatuses.ACTIVE,
    })

    await useCase.handle({ account: 'john', password: 'password123' })

    expect(userRepository.findOneBy).toHaveBeenCalledWith({ username: 'john' })
  })

  it('should throw InvalidCredentialsException when user not found', async () => {
    userRepository.findOneBy.mockResolvedValue(null)

    await expect(
      useCase.handle({ account: 'nobody@test.com', password: 'wrong' })
    ).rejects.toThrow(InvalidCredentialsException)
  })

  it('should throw InvalidCredentialsException on wrong password', async () => {
    const hashed = await argon2.hash('correct-password')
    userRepository.findOneBy.mockResolvedValue({
      id: 1,
      globalId: 'uuid-1',
      password: hashed,
      status: UserStatuses.ACTIVE,
    })

    await expect(
      useCase.handle({ account: 'john@test.com', password: 'wrong-password' })
    ).rejects.toThrow(InvalidCredentialsException)
  })

  it('should throw UserBannedException for banned users', async () => {
    const hashed = await argon2.hash('password123')
    userRepository.findOneBy.mockResolvedValue({
      id: 1,
      globalId: 'uuid-1',
      password: hashed,
      status: UserStatuses.BANNED,
    })

    await expect(
      useCase.handle({ account: 'john@test.com', password: 'password123' })
    ).rejects.toThrow(UserBannedException)
  })

  it('should sign JWT with correct payload', async () => {
    const hashed = await argon2.hash('password123')
    userRepository.findOneBy.mockResolvedValue({
      id: 1,
      globalId: 'uuid-1',
      username: 'john',
      email: 'john@test.com',
      password: hashed,
      role: 'STUDENT',
      status: UserStatuses.ACTIVE,
    })

    await useCase.handle({ account: 'john@test.com', password: 'password123' })

    expect(jwtService.sign).toHaveBeenCalledWith({
      sub: 'uuid-1',
      email: 'john@test.com',
      role: 'STUDENT',
    })
    expect(jwtService.sign).toHaveBeenCalledWith(
      { sub: 'uuid-1', email: 'john@test.com', role: 'STUDENT' },
      { expiresIn: '7d' }
    )
  })
})
