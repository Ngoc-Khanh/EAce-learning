import { Test } from '@nestjs/testing'
import * as argon2 from 'argon2'
import { IUserRepository } from 'src/domain/ports/repositories'
import {
  IncorrectPasswordException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import { ChangePasswordUseCase } from './change-password.use-case'

describe('ChangePasswordUseCase', () => {
  let useCase: ChangePasswordUseCase
  let userRepository: { findOneBy: jest.Mock; update: jest.Mock }

  beforeEach(async () => {
    userRepository = {
      findOneBy: jest.fn(),
      update: jest.fn().mockResolvedValue(undefined),
    }

    const module = await Test.createTestingModule({
      providers: [
        ChangePasswordUseCase,
        { provide: IUserRepository, useValue: userRepository },
      ],
    }).compile()

    useCase = module.get(ChangePasswordUseCase)
  })

  it('should change password successfully', async () => {
    const hashed = await argon2.hash('old-password')
    userRepository.findOneBy.mockResolvedValue({
      id: 1,
      globalId: 'uuid-1',
      password: hashed,
    })

    const result = await useCase.handle({
      userGlobalId: 'uuid-1',
      currentPassword: 'old-password',
      newPassword: 'new-password',
    })

    expect(result.message).toBe('Password changed successfully')
    expect(userRepository.update).toHaveBeenCalledWith(
      { id: 1 },
      expect.objectContaining({ password: expect.stringMatching(/^\$argon2/) })
    )
  })

  it('should throw UserNotFoundException when user not found', async () => {
    userRepository.findOneBy.mockResolvedValue(null)

    await expect(
      useCase.handle({
        userGlobalId: 'nonexistent',
        currentPassword: 'old',
        newPassword: 'new',
      })
    ).rejects.toThrow(UserNotFoundException)
  })

  it('should throw IncorrectPasswordException on wrong current password', async () => {
    const hashed = await argon2.hash('correct-password')
    userRepository.findOneBy.mockResolvedValue({
      id: 1,
      globalId: 'uuid-1',
      password: hashed,
    })

    await expect(
      useCase.handle({
        userGlobalId: 'uuid-1',
        currentPassword: 'wrong-password',
        newPassword: 'new-password',
      })
    ).rejects.toThrow(IncorrectPasswordException)
  })
})
