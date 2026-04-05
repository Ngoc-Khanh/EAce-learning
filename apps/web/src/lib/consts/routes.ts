export const ROOT_ROUTE = '/'

export const HOME_ROUTE = (locale: string) => `/${locale}`

// Auth routes
export const LOGIN_ROUTE = '/login'
export const REGISTER_ROUTE = '/register'
export const FORGOT_PASSWORD_ROUTE = '/forgot-password'

// App routes
export const APPS_ROUTE = '/apps'

// Protected routes
export const PROFILE_ROUTE = '/apps/profile'
export const SETTINGS_ROUTE = '/apps/settings'
export const MY_COURSES_ROUTE = '/apps/my-courses'
export const DASHBOARD_ROUTE = '/apps/dashboard'

// My course detail (enrolled course)
export const MY_COURSE_DETAIL_ROUTE = (slug: string) =>
  `/apps/my-courses/${slug}`

// Instructor manage course (under my-courses)
export const MY_COURSES_MANAGE_ROUTE = (slug: string) =>
  `/apps/my-courses/${slug}/manage`

/** @deprecated Use MY_COURSES_MANAGE_ROUTE instead */
export const DASHBOARD_MANAGE_COURSE_ROUTE = MY_COURSES_MANAGE_ROUTE

// Admin routes
export const ADMIN_ROUTE = '/apps/admin'
export const ADMIN_USERS_ROUTE = '/apps/admin/users'

// Public routes
export const COURSES_ROUTE = '/apps/courses'
export const COURSE_DETAIL_ROUTE = (slug: string) => `/apps/courses/${slug}`
export const LESSON_ROUTE = (slug: string, lessonId: string) =>
  `/apps/courses/${slug}/learn/${lessonId}`

// Payment routes
export const PAYMENTS_ROUTE = '/apps/payments'

// Notification & Certificate routes
export const NOTIFICATIONS_ROUTE = '/apps/notifications'
export const CERTIFICATES_ROUTE = '/apps/certificates'
export const VERIFY_CERTIFICATE_ROUTE = '/apps/certificates/verify'
