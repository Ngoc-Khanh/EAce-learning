import { type Course } from '@/src/components/pages/apps/my-courses/course-card'
import { api } from '@/src/lib/services/api'
import { create } from 'zustand'

interface Category {
  globalId: string
  name: string
  slug: string
}

interface MyCoursesResponse {
  courses: Course[]
}

interface CategoriesResponse {
  categories: Category[]
}

interface MyCoursesState {
  // Data
  courses: Course[]
  categories: Category[]
  isLoading: boolean

  // Filters (persisted across navigation)
  activeTab: string
  searchKeywords: string
  selectedCategories: string[]

  // Actions
  setActiveTab: (tab: string) => void
  setSearchKeywords: (keywords: string) => void
  setSelectedCategories: (categories: string[]) => void
  fetchCourses: (token: string) => Promise<void>
  fetchCategories: () => Promise<void>
}

export const useMyCoursesStore = create<MyCoursesState>((set, get) => ({
  courses: [],
  categories: [],
  isLoading: true,

  activeTab: 'all',
  searchKeywords: '',
  selectedCategories: [],

  setActiveTab: (tab) => set({ activeTab: tab }),
  setSearchKeywords: (keywords) => set({ searchKeywords: keywords }),
  setSelectedCategories: (categories) =>
    set({ selectedCategories: categories }),

  fetchCourses: async (token) => {
    set({ isLoading: true })
    try {
      const res = await api.get<MyCoursesResponse>(
        '/eace-learning/enrollments/my-courses',
        { token },
      )
      if (res.success && res.data) {
        set({ courses: res.data.courses })
      }
    } finally {
      set({ isLoading: false })
    }
  },

  fetchCategories: async () => {
    if (get().categories.length > 0) return
    const res = await api.get<CategoriesResponse>('/eace-learning/categories')
    if (res.success && res.data) {
      set({ categories: res.data.categories })
    }
  },
}))
