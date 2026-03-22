export const ROOT_ROUTE = '/'

export const HOME_ROUTE = (locale: string) => `/${locale}`

// Auth routes
export const LOGIN_ROUTE = '/login'
export const REGISTER_ROUTE = '/auth/register'
export const FORGOT_PASSWORD_ROUTE = '/auth/forgot-password'

// App routes
export const APPS_ROUTE = '/apps'

// Protected routes
export const PROFILE_ROUTE = '/profile'
export const MY_COURSES_ROUTE = '/my-courses'
export const DASHBOARD_ROUTE = '/dashboard'
export const DASHBOARD_CREATE_COURSE_ROUTE = '/dashboard/courses/create'
export const DASHBOARD_MANAGE_COURSE_ROUTE = (slug: string) =>
  `/dashboard/courses/${slug}/manage`
export const DASHBOARD_CREATE_CATEGORY_ROUTE = '/dashboard/categories/create'

// Public routes
export const COURSES_ROUTE = '/courses'
export const COURSE_DETAIL_ROUTE = (slug: string) => `/courses/${slug}`
export const LESSON_ROUTE = (slug: string, lessonId: string) =>
  `/courses/${slug}/learn/${lessonId}`

// Notification & Certificate routes
export const NOTIFICATIONS_ROUTE = '/notifications'
export const CERTIFICATES_ROUTE = '/certificates'
export const VERIFY_CERTIFICATE_ROUTE = '/certificates/verify'
