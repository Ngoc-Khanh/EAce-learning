import { CourseStatuses } from '@eace-learning/lib.types'
import { Test } from '@nestjs/testing'
import {
  IEnrollmentRepository,
  ICourseRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'
import {
  AlreadyEnrolledException,
  CannotEnrollOwnCourseException,
  CourseNotFoundException,
  CourseNotPublishedException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import { EnrollCourseUseCase } from './enroll-course.use-case'

describe('EnrollCourseUseCase', () => {
  let useCase: EnrollCourseUseCase
  let userRepo: { findOneBy: jest.Mock }
  let courseRepo: { findOneBy: jest.Mock }
  let enrollmentRepo: { findOneBy: jest.Mock; save: jest.Mock }

  const mockUser = { id: 1, globalId: 'user-uuid' }
  const mockCourse = {
    id: 10,
    globalId: 'course-uuid',
    status: CourseStatuses.PUBLISHED,
    instructorId: 99,
  }

  beforeEach(async () => {
    userRepo = { findOneBy: jest.fn() }
    courseRepo = { findOneBy: jest.fn() }
    enrollmentRepo = {
      findOneBy: jest.fn(),
      save: jest.fn().mockImplementation((data) => ({ id: 1, ...data })),
    }

    const module = await Test.createTestingModule({
      providers: [
        EnrollCourseUseCase,
        { provide: IUserRepository, useValue: userRepo },
        { provide: ICourseRepository, useValue: courseRepo },
        { provide: IEnrollmentRepository, useValue: enrollmentRepo },
      ],
    }).compile()

    useCase = module.get(EnrollCourseUseCase)
  })

  it('should enroll successfully', async () => {
    userRepo.findOneBy.mockResolvedValue(mockUser)
    courseRepo.findOneBy.mockResolvedValue(mockCourse)
    enrollmentRepo.findOneBy.mockResolvedValue(null)

    const result = await useCase.handle({
      userGlobalId: 'user-uuid',
      courseGlobalId: 'course-uuid',
    })

    expect(result.message).toBe('Enrolled successfully')
    expect(enrollmentRepo.save).toHaveBeenCalledWith(
      expect.objectContaining({ userId: 1, courseId: 10 })
    )
  })

  it('should throw UserNotFoundException', async () => {
    userRepo.findOneBy.mockResolvedValue(null)

    await expect(
      useCase.handle({ userGlobalId: 'bad', courseGlobalId: 'course-uuid' })
    ).rejects.toThrow(UserNotFoundException)
  })

  it('should throw CourseNotFoundException', async () => {
    userRepo.findOneBy.mockResolvedValue(mockUser)
    courseRepo.findOneBy.mockResolvedValue(null)

    await expect(
      useCase.handle({ userGlobalId: 'user-uuid', courseGlobalId: 'bad' })
    ).rejects.toThrow(CourseNotFoundException)
  })

  it('should throw CourseNotPublishedException for draft courses', async () => {
    userRepo.findOneBy.mockResolvedValue(mockUser)
    courseRepo.findOneBy.mockResolvedValue({
      ...mockCourse,
      status: CourseStatuses.DRAFT,
    })

    await expect(
      useCase.handle({
        userGlobalId: 'user-uuid',
        courseGlobalId: 'course-uuid',
      })
    ).rejects.toThrow(CourseNotPublishedException)
  })

  it('should throw CannotEnrollOwnCourseException', async () => {
    userRepo.findOneBy.mockResolvedValue(mockUser)
    courseRepo.findOneBy.mockResolvedValue({
      ...mockCourse,
      instructorId: mockUser.id,
    })

    await expect(
      useCase.handle({
        userGlobalId: 'user-uuid',
        courseGlobalId: 'course-uuid',
      })
    ).rejects.toThrow(CannotEnrollOwnCourseException)
  })

  it('should throw AlreadyEnrolledException', async () => {
    userRepo.findOneBy.mockResolvedValue(mockUser)
    courseRepo.findOneBy.mockResolvedValue(mockCourse)
    enrollmentRepo.findOneBy.mockResolvedValue({ id: 1 })

    await expect(
      useCase.handle({
        userGlobalId: 'user-uuid',
        courseGlobalId: 'course-uuid',
      })
    ).rejects.toThrow(AlreadyEnrolledException)
  })
})
