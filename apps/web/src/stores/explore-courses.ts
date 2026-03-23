import { api } from '@/src/lib/services/api'
import type { Category, ExploreCourse } from '@/src/types/models'
import { create } from 'zustand'

interface CoursesData {
  courses: ExploreCourse[]
  total: number
  page: number
  limit: number
}

interface ExploreCoursesState {
  courses: ExploreCourse[]
  categories: Category[]
  total: number
  page: number
  totalPages: number
  isLoading: boolean
  error: string | null

  // Filters
  search: string
  categorySlug: string
  level: string
  priceRange: 'all' | 'free' | 'paid'

  // Actions
  setSearch: (search: string) => void
  setCategorySlug: (slug: string) => void
  setLevel: (level: string) => void
  setPriceRange: (range: 'all' | 'free' | 'paid') => void
  setPage: (page: number) => void
  fetchCourses: () => Promise<void>
  fetchCategories: () => Promise<void>
}

export const useExploreCoursesStore = create<ExploreCoursesState>(
  (set, get) => ({
    courses: [],
    categories: [],
    total: 0,
    page: 1,
    totalPages: 0,
    isLoading: true,
    error: null,

    search: '',
    categorySlug: '',
    level: '',
    priceRange: 'all',

    setSearch: (search) => set({ search, page: 1 }),
    setCategorySlug: (slug) => set({ categorySlug: slug, page: 1 }),
    setLevel: (level) => set({ level, page: 1 }),
    setPriceRange: (range) => set({ priceRange: range, page: 1 }),
    setPage: (page) => set({ page }),

    fetchCourses: async () => {
      const { page, search, categorySlug, level } = get()
      set({ isLoading: true, error: null })
      try {
        const params = new URLSearchParams()
        params.set('page', page.toString())
        params.set('limit', '12')
        if (search) params.set('search', search)
        if (categorySlug) params.set('categorySlug', categorySlug)
        if (level) params.set('level', level)

        const res = await api.get<CoursesData>(
          `/eace-learning/courses?${params}`
        )
        if (res.success && res.data) {
          set({
            courses: res.data.courses,
            total: res.data.total,
            totalPages: Math.ceil(res.data.total / 12),
          })
        } else {
          set({ error: res.message?.[0] ?? 'Failed to load courses' })
        }
      } catch {
        set({ error: 'Failed to load courses' })
      } finally {
        set({ isLoading: false })
      }
    },

    fetchCategories: async () => {
      if (get().categories.length > 0) return
      const res = await api.get<{ categories: Category[] }>(
        '/eace-learning/categories'
      )
      if (res.success && res.data) {
        set({ categories: res.data.categories })
      }
    },
  })
)
