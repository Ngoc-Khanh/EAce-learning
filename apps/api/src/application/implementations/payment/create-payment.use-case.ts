import {
  CourseStatuses,
  NotificationTypes,
  PaymentStatuses,
} from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { randomUUID } from 'crypto'
import {
  ICreatePaymentCommand,
  ICreatePaymentResult,
  ICreatePaymentUseCase,
} from 'src/application/contracts/payment'
import {
  AlreadyEnrolledException,
  CannotEnrollOwnCourseException,
  CourseNotFoundException,
  CourseNotPublishedException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import { INotificationService } from 'src/domain/ports/notification'
import {
  ICourseRepository,
  IEnrollmentRepository,
  IPaymentRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class CreatePaymentUseCase implements ICreatePaymentUseCase {
  public constructor(
    @Inject(IPaymentRepository)
    private readonly paymentRepository: IPaymentRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository,
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(IEnrollmentRepository)
    private readonly enrollmentRepository: IEnrollmentRepository,
    @Inject(INotificationService)
    private readonly notificationService: INotificationService
  ) {}

  public async handle(
    command: ICreatePaymentCommand
  ): Promise<ICreatePaymentResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    const course = await this.courseRepository.findOneBy({
      globalId: command.courseGlobalId,
    })
    if (!course) throw new CourseNotFoundException(command.courseGlobalId)

    if (course.status !== CourseStatuses.PUBLISHED) {
      throw new CourseNotPublishedException()
    }

    if (course.instructorId === user.id) {
      throw new CannotEnrollOwnCourseException()
    }

    const existingEnrollment = await this.enrollmentRepository.findOneBy({
      userId: user.id,
      courseId: course.id,
    })
    if (existingEnrollment) throw new AlreadyEnrolledException()

    // --- Mock payment processing ---
    // Simulate a 1-2s delay then always succeed
    const transactionId = `TXN-${Date.now()}-${randomUUID().slice(0, 8).toUpperCase()}`

    const payment = await this.paymentRepository.save({
      globalId: randomUUID(),
      userId: user.id,
      courseId: course.id,
      amount: course.price,
      method: command.method,
      status: PaymentStatuses.COMPLETED,
      transactionId,
      paidAt: new Date(),
    })

    // Auto-enroll after payment
    await this.enrollmentRepository.save({
      globalId: randomUUID(),
      userId: user.id,
      courseId: course.id,
    })

    // Notification
    await this.notificationService.create({
      userGlobalId: user.globalId,
      userId: user.id,
      title: 'Thanh toán thành công',
      message: `Bạn đã thanh toán ${course.price.toLocaleString('vi-VN')}đ cho khóa học "${course.title}". Bạn đã được đăng ký tự động.`,
      type: NotificationTypes.SYSTEM,
      link: `/apps/courses/${course.slug}`,
    })

    return {
      message: 'Payment completed successfully',
      paymentGlobalId: payment.globalId,
      status: payment.status,
    }
  }
}
