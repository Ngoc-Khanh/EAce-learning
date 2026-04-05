import { Test } from '@nestjs/testing'
import {
  IUserRepository,
  IQuizRepository,
  IQuizAttemptRepository,
  IEnrollmentRepository,
  ICourseRepository,
} from 'src/domain/ports/repositories'
import { INotificationService } from 'src/domain/ports/notification'
import {
  QuizNotFoundException,
  UserNotFoundException,
  NotEnrolledException,
} from 'src/domain/exceptions'
import { SubmitAttemptUseCase } from './submit-attempt.use-case'

describe('SubmitAttemptUseCase', () => {
  let useCase: SubmitAttemptUseCase
  let userRepo: { findOneBy: jest.Mock }
  let quizRepo: { findOne: jest.Mock }
  let attemptRepo: { save: jest.Mock }
  let enrollmentRepo: { findOneBy: jest.Mock }
  let courseRepo: { findOneBy: jest.Mock }
  let notifService: { create: jest.Mock }

  const mockQuiz = {
    id: 1,
    globalId: 'quiz-uuid',
    title: 'Test Quiz',
    passingScore: 70,
    section: { courseId: 10 },
    questions: [
      {
        globalId: 'q1',
        content: 'What is 1+1?',
        type: 'SINGLE_CHOICE',
        answers: [
          { globalId: 'a1', isCorrect: true },
          { globalId: 'a2', isCorrect: false },
        ],
      },
      {
        globalId: 'q2',
        content: 'What is 2+2?',
        type: 'SINGLE_CHOICE',
        answers: [
          { globalId: 'a3', isCorrect: false },
          { globalId: 'a4', isCorrect: true },
        ],
      },
    ],
  }

  beforeEach(async () => {
    userRepo = { findOneBy: jest.fn() }
    quizRepo = { findOne: jest.fn() }
    attemptRepo = {
      save: jest.fn().mockImplementation((data) => ({ id: 1, ...data })),
    }
    enrollmentRepo = { findOneBy: jest.fn() }
    courseRepo = { findOneBy: jest.fn().mockResolvedValue({ slug: 'test' }) }
    notifService = { create: jest.fn().mockResolvedValue(undefined) }

    const module = await Test.createTestingModule({
      providers: [
        SubmitAttemptUseCase,
        { provide: IUserRepository, useValue: userRepo },
        { provide: IQuizRepository, useValue: quizRepo },
        { provide: IQuizAttemptRepository, useValue: attemptRepo },
        { provide: IEnrollmentRepository, useValue: enrollmentRepo },
        { provide: ICourseRepository, useValue: courseRepo },
        { provide: INotificationService, useValue: notifService },
      ],
    }).compile()

    useCase = module.get(SubmitAttemptUseCase)
  })

  it('should grade quiz correctly — all correct → pass', async () => {
    userRepo.findOneBy.mockResolvedValue({ id: 1, globalId: 'user-uuid' })
    quizRepo.findOne.mockResolvedValue(mockQuiz)
    enrollmentRepo.findOneBy.mockResolvedValue({ id: 1 })

    const result = await useCase.handle({
      userGlobalId: 'user-uuid',
      quizGlobalId: 'quiz-uuid',
      answers: [
        { questionGlobalId: 'q1', answerGlobalIds: ['a1'] },
        { questionGlobalId: 'q2', answerGlobalIds: ['a4'] },
      ],
    })

    expect(result.score).toBe(100)
    expect(result.passed).toBe(true)
    expect(result.correctCount).toBe(2)
    expect(result.totalQuestions).toBe(2)
  })

  it('should grade quiz correctly — partial correct → fail', async () => {
    userRepo.findOneBy.mockResolvedValue({ id: 1, globalId: 'user-uuid' })
    quizRepo.findOne.mockResolvedValue(mockQuiz)
    enrollmentRepo.findOneBy.mockResolvedValue({ id: 1 })

    const result = await useCase.handle({
      userGlobalId: 'user-uuid',
      quizGlobalId: 'quiz-uuid',
      answers: [
        { questionGlobalId: 'q1', answerGlobalIds: ['a1'] },
        { questionGlobalId: 'q2', answerGlobalIds: ['a3'] },
      ],
    })

    expect(result.score).toBe(50)
    expect(result.passed).toBe(false)
    expect(result.correctCount).toBe(1)
  })

  it('should throw UserNotFoundException', async () => {
    userRepo.findOneBy.mockResolvedValue(null)

    await expect(
      useCase.handle({
        userGlobalId: 'bad',
        quizGlobalId: 'quiz-uuid',
        answers: [],
      })
    ).rejects.toThrow(UserNotFoundException)
  })

  it('should throw QuizNotFoundException', async () => {
    userRepo.findOneBy.mockResolvedValue({ id: 1 })
    quizRepo.findOne.mockResolvedValue(null)

    await expect(
      useCase.handle({
        userGlobalId: 'user-uuid',
        quizGlobalId: 'bad',
        answers: [],
      })
    ).rejects.toThrow(QuizNotFoundException)
  })

  it('should throw NotEnrolledException', async () => {
    userRepo.findOneBy.mockResolvedValue({ id: 1 })
    quizRepo.findOne.mockResolvedValue(mockQuiz)
    enrollmentRepo.findOneBy.mockResolvedValue(null)

    await expect(
      useCase.handle({
        userGlobalId: 'user-uuid',
        quizGlobalId: 'quiz-uuid',
        answers: [],
      })
    ).rejects.toThrow(NotEnrolledException)
  })

  it('should send notification after submission', async () => {
    userRepo.findOneBy.mockResolvedValue({ id: 1, globalId: 'user-uuid' })
    quizRepo.findOne.mockResolvedValue(mockQuiz)
    enrollmentRepo.findOneBy.mockResolvedValue({ id: 1 })

    await useCase.handle({
      userGlobalId: 'user-uuid',
      quizGlobalId: 'quiz-uuid',
      answers: [
        { questionGlobalId: 'q1', answerGlobalIds: ['a1'] },
        { questionGlobalId: 'q2', answerGlobalIds: ['a4'] },
      ],
    })

    expect(notifService.create).toHaveBeenCalledTimes(1)
  })
})
