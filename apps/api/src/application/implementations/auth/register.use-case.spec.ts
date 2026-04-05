import { JwtService } from '@nestjs/jwt'
import { Test } from '@nestjs/testing'
import { IUserRepository } from 'src/domain/ports/repositories'
import { UserAlreadyExistsException } from 'src/domain/exceptions'
import { RegisterUseCase } from './register.use-case'

describe('RegisterUseCase', () => {
  let useCase: RegisterUseCase
  let userRepository: { findOneBy: jest.Mock; save: jest.Mock }
  let jwtService: { sign: jest.Mock }

  beforeEach(async () => {
    userRepository = {
      findOneBy: jest.fn(),
      save: jest.fn().mockImplementation((data) => ({
        id: 1,
        ...data,
        role: 'STUDENT',
      })),
    }
    jwtService = { sign: jest.fn().mockReturnValue('mock-token') }

    const module = await Test.createTestingModule({
      providers: [
        RegisterUseCase,
        { provide: IUserRepository, useValue: userRepository },
        { provide: JwtService, useValue: jwtService },
      ],
    }).compile()

    useCase = module.get(RegisterUseCase)
  })

  it('should register a new user and return accessToken', async () => {
    userRepository.findOneBy.mockResolvedValue(null)

    const result = await useCase.handle({
      username: 'john',
      email: 'john@test.com',
      password: 'password123',
      firstName: 'John',
      lastName: 'Doe',
    })

    expect(result.accessToken).toBe('mock-token')
    expect(userRepository.save).toHaveBeenCalledTimes(1)
    expect(userRepository.save).toHaveBeenCalledWith(
      expect.objectContaining({
        username: 'john',
        email: 'john@test.com',
        firstName: 'John',
        lastName: 'Doe',
      })
    )
  })

  it('should hash the password before saving', async () => {
    userRepository.findOneBy.mockResolvedValue(null)

    await useCase.handle({
      username: 'john',
      email: 'john@test.com',
      password: 'password123',
      firstName: 'John',
      lastName: 'Doe',
    })

    const savedUser = userRepository.save.mock.calls[0][0]
    expect(savedUser.password).not.toBe('password123')
    expect(savedUser.password).toMatch(/^\$argon2/)
  })

  it('should throw UserAlreadyExistsException when email exists', async () => {
    userRepository.findOneBy.mockResolvedValue({
      id: 1,
      email: 'john@test.com',
    })

    await expect(
      useCase.handle({
        username: 'john',
        email: 'john@test.com',
        password: 'password123',
        firstName: 'John',
        lastName: 'Doe',
      })
    ).rejects.toThrow(UserAlreadyExistsException)
  })

  it('should generate a globalId (UUID) for the user', async () => {
    userRepository.findOneBy.mockResolvedValue(null)

    await useCase.handle({
      username: 'john',
      email: 'john@test.com',
      password: 'password123',
      firstName: 'John',
      lastName: 'Doe',
    })

    const savedUser = userRepository.save.mock.calls[0][0]
    expect(savedUser.globalId).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/
    )
  })
})
