// Re-export enums from shared types package
export {
  CourseLevels,
  CourseStatuses,
  LessonTypes,
  NotificationTypes,
  UserRole,
  UserStatuses,
} from '@eace-learning/lib.types'

// Re-export DTOs that can be used directly for API calls
export type {
  IAdminDashboardResponseDto,
  ICreateCourseBodyDto,
  ICreateCourseResponseDto,
  ICreateReviewBodyDto,
  IEnrollCourseBodyDto,
  IGetCourseContentResponseDto,
  IGetMyCoursesResponseDto,
  IInstructorDashboardResponseDto,
  IStudentDashboardResponseDto,
  IUpdateProfileParamsDto,
  IUpdateProfileResponseDto,
} from '@eace-learning/lib.types'

// ---------------------------------------------------------------------------
// Frontend-specific types (adapted from shared types for JSON serialization)
// ---------------------------------------------------------------------------

/** Category subset used across components (explore, my-courses, filters) */
export type Category = {
  globalId: string
  name: string
  slug: string
}

/** Course in public explore listing */
export type ExploreCourse = {
  globalId: string
  title: string
  slug: string
  description: string | null
  thumbnail: string | null
  price: number
  level: string
  status: string
  category: { name: string; slug: string }
  instructor: { firstName: string; lastName: string }
  averageRating: number
  totalReviews: number
}

/** User's enrolled course */
export type MyCourse = {
  globalId: string
  title: string
  slug: string
  thumbnail: string | null
  progress: number
  totalLessons: number
  completedLessons: number
  enrolledAt: string
  description?: string | null
  category?: { name: string; slug: string }
}

/** Instructor/Admin's created course (for management view) */
export type CreatedCourse = {
  globalId: string
  title: string
  slug: string
  status: string
  thumbnail: string | null
  totalEnrollments: number
  averageRating: number
  totalReviews: number
}

/** Notification item (JSON-serialized dates) */
export type Notification = {
  globalId: string
  title: string
  message: string
  type: string
  link: string | null
  read: boolean
  readAt: string | null
  createdAt: string
}

/** User profile */
export type UserProfile = {
  globalId: string
  username: string
  email: string
  firstName: string
  lastName: string
  avatar: string | null
  role: string
  status: string
}
