import { Test } from '@nestjs/testing'
import {
  ICategoryRepository,
  ICourseRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'
import {
  CategoryNotFoundException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import { CreateCourseUseCase } from './create-course.use-case'

describe('CreateCourseUseCase', () => {
  let useCase: CreateCourseUseCase
  let courseRepo: { save: jest.Mock }
  let categoryRepo: { findOneBy: jest.Mock }
  let userRepo: { findOneBy: jest.Mock }

  beforeEach(async () => {
    courseRepo = {
      save: jest.fn().mockImplementation((data) => ({
        id: 1,
        ...data,
      })),
    }
    categoryRepo = { findOneBy: jest.fn() }
    userRepo = { findOneBy: jest.fn() }

    const module = await Test.createTestingModule({
      providers: [
        CreateCourseUseCase,
        { provide: ICourseRepository, useValue: courseRepo },
        { provide: ICategoryRepository, useValue: categoryRepo },
        { provide: IUserRepository, useValue: userRepo },
      ],
    }).compile()

    useCase = module.get(CreateCourseUseCase)
  })

  it('should create a course successfully', async () => {
    categoryRepo.findOneBy.mockResolvedValue({ id: 5, globalId: 'cat-uuid' })
    userRepo.findOneBy.mockResolvedValue({ id: 2, globalId: 'user-uuid' })

    const result = await useCase.handle({
      title: 'Test Course',
      description: 'A test course',
      price: 99,
      level: 'BEGINNER' as any,
      categoryGlobalId: 'cat-uuid',
      instructorGlobalId: 'user-uuid',
    })

    expect(result.title).toBe('Test Course')
    expect(result.slug).toContain('test-course')
    expect(courseRepo.save).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'Test Course',
        categoryId: 5,
        instructorId: 2,
      })
    )
  })

  it('should throw CategoryNotFoundException', async () => {
    categoryRepo.findOneBy.mockResolvedValue(null)

    await expect(
      useCase.handle({
        title: 'Test',
        price: 0,
        level: 'BEGINNER' as any,
        categoryGlobalId: 'bad-cat',
        instructorGlobalId: 'user-uuid',
      })
    ).rejects.toThrow(CategoryNotFoundException)
  })

  it('should throw UserNotFoundException', async () => {
    categoryRepo.findOneBy.mockResolvedValue({ id: 5 })
    userRepo.findOneBy.mockResolvedValue(null)

    await expect(
      useCase.handle({
        title: 'Test',
        price: 0,
        level: 'BEGINNER' as any,
        categoryGlobalId: 'cat-uuid',
        instructorGlobalId: 'bad-user',
      })
    ).rejects.toThrow(UserNotFoundException)
  })

  it('should generate a slug from the title', async () => {
    categoryRepo.findOneBy.mockResolvedValue({ id: 5 })
    userRepo.findOneBy.mockResolvedValue({ id: 2 })

    await useCase.handle({
      title: 'My Amazing Course 2024',
      price: 0,
      level: 'BEGINNER' as any,
      categoryGlobalId: 'cat-uuid',
      instructorGlobalId: 'user-uuid',
    })

    const saved = courseRepo.save.mock.calls[0][0]
    expect(saved.slug).toContain('my-amazing-course-2024')
  })
})
