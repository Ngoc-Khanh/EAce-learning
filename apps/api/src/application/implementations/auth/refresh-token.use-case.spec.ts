import { JwtService } from '@nestjs/jwt'
import { Test } from '@nestjs/testing'
import { InvalidCredentialsException } from 'src/domain/exceptions'
import { RefreshTokenUseCase } from './refresh-token.use-case'

describe('RefreshTokenUseCase', () => {
  let useCase: RefreshTokenUseCase
  let jwtService: { verify: jest.Mock; sign: jest.Mock }

  beforeEach(async () => {
    jwtService = {
      verify: jest.fn(),
      sign: jest.fn().mockReturnValue('new-token'),
    }

    const module = await Test.createTestingModule({
      providers: [
        RefreshTokenUseCase,
        { provide: JwtService, useValue: jwtService },
      ],
    }).compile()

    useCase = module.get(RefreshTokenUseCase)
  })

  it('should return new tokens when refresh token is valid', async () => {
    jwtService.verify.mockReturnValue({
      sub: 'uuid-1',
      email: 'john@test.com',
      role: 'STUDENT',
    })

    const result = await useCase.handle({ refreshToken: 'valid-refresh-token' })

    expect(result.accessToken).toBe('new-token')
    expect(result.refreshToken).toBe('new-token')
    expect(jwtService.verify).toHaveBeenCalledWith('valid-refresh-token')
  })

  it('should throw InvalidCredentialsException when token is invalid', async () => {
    jwtService.verify.mockImplementation(() => {
      throw new Error('invalid token')
    })

    await expect(
      useCase.handle({ refreshToken: 'invalid-token' })
    ).rejects.toThrow(InvalidCredentialsException)
  })

  it('should sign new tokens with correct payload', async () => {
    jwtService.verify.mockReturnValue({
      sub: 'uuid-1',
      email: 'john@test.com',
      role: 'ADMIN',
      iat: 123,
      exp: 456,
    })

    await useCase.handle({ refreshToken: 'valid-token' })

    expect(jwtService.sign).toHaveBeenCalledWith({
      sub: 'uuid-1',
      email: 'john@test.com',
      role: 'ADMIN',
    })
    expect(jwtService.sign).toHaveBeenCalledWith(
      { sub: 'uuid-1', email: 'john@test.com', role: 'ADMIN' },
      { expiresIn: '7d' }
    )
  })
})
