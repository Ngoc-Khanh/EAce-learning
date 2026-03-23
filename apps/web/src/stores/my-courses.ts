import { api } from '@/src/lib/services/api'
import type { Category, CreatedCourse, MyCourse } from '@/src/types/models'
import type { IInstructorDashboardResponseDto } from '@/src/types/models'
import { create } from 'zustand'

interface MyCoursesState {
  // Data
  courses: MyCourse[]
  createdCourses: CreatedCourse[]
  categories: Category[]
  isLoading: boolean
  error: string | null

  // Filters (persisted across navigation)
  activeTab: string
  searchKeywords: string
  selectedCategories: string[]

  // Actions
  setActiveTab: (tab: string) => void
  setSearchKeywords: (keywords: string) => void
  setSelectedCategories: (categories: string[]) => void
  fetchCourses: (token: string) => Promise<void>
  fetchCreatedCourses: (token: string) => Promise<void>
  fetchCategories: () => Promise<void>
}

export const useMyCoursesStore = create<MyCoursesState>((set, get) => ({
  courses: [],
  createdCourses: [],
  categories: [],
  isLoading: true,
  error: null,

  activeTab: 'all',
  searchKeywords: '',
  selectedCategories: [],

  setActiveTab: (tab) => set({ activeTab: tab }),
  setSearchKeywords: (keywords) => set({ searchKeywords: keywords }),
  setSelectedCategories: (categories) =>
    set({ selectedCategories: categories }),

  fetchCourses: async (token) => {
    set({ isLoading: true, error: null })
    try {
      const res = await api.get<{ courses: MyCourse[] }>(
        '/eace-learning/enrollments/my-courses',
        { token },
      )
      if (res.success && res.data) {
        set({ courses: res.data.courses })
      } else {
        set({ error: res.message?.[0] ?? 'Failed to load courses' })
      }
    } catch {
      set({ error: 'Failed to load courses' })
    } finally {
      set({ isLoading: false })
    }
  },

  fetchCreatedCourses: async (token) => {
    try {
      const res = await api.get<IInstructorDashboardResponseDto>(
        '/eace-learning/dashboard/instructor',
        { token },
      )
      if (res.success && res.data) {
        set({ createdCourses: res.data.courses })
      }
    } catch {
      // Silently fail for created courses (instructor-only)
    }
  },

  fetchCategories: async () => {
    if (get().categories.length > 0) return
    const res = await api.get<{ categories: Category[] }>(
      '/eace-learning/categories',
    )
    if (res.success && res.data) {
      set({ categories: res.data.categories })
    }
  },
}))
