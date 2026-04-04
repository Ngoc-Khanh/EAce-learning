import { Test } from '@nestjs/testing'
import { ICertificateRepository } from 'src/domain/ports/repositories'
import { VerifyCertificateUseCase } from './verify-certificate.use-case'

describe('VerifyCertificateUseCase', () => {
  let useCase: VerifyCertificateUseCase
  let certRepo: { findOne: jest.Mock }

  beforeEach(async () => {
    certRepo = { findOne: jest.fn() }

    const module = await Test.createTestingModule({
      providers: [
        VerifyCertificateUseCase,
        { provide: ICertificateRepository, useValue: certRepo },
      ],
    }).compile()

    useCase = module.get(VerifyCertificateUseCase)
  })

  it('should return valid certificate data when code exists', async () => {
    certRepo.findOne.mockResolvedValue({
      code: 'EACE-2026-ABC123',
      issuedAt: new Date('2026-01-01'),
      user: { firstName: 'John', lastName: 'Doe' },
      course: { title: 'Test Course', slug: 'test-course' },
    })

    const result = await useCase.handle({ code: 'EACE-2026-ABC123' })

    expect(result.valid).toBe(true)
    expect(result.certificate).not.toBeNull()
    expect(result.certificate!.code).toBe('EACE-2026-ABC123')
    expect(result.certificate!.student.firstName).toBe('John')
    expect(result.certificate!.course.title).toBe('Test Course')
  })

  it('should return valid: false when certificate not found', async () => {
    certRepo.findOne.mockResolvedValue(null)

    const result = await useCase.handle({ code: 'INVALID-CODE' })

    expect(result.valid).toBe(false)
    expect(result.certificate).toBeNull()
  })
})
