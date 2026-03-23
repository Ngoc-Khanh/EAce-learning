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

  // Filters (multi-select)
  search: string
  categorySlugs: string[]
  levels: string[]
  priceMin: number
  priceMax: number
  minRating: number | null

  // Actions
  setSearch: (search: string) => void
  toggleCategory: (slug: string) => void
  toggleLevel: (level: string) => void
  setPriceRange: (min: number, max: number) => void
  setMinRating: (rating: number | null) => void
  setPage: (page: number) => void
  fetchCourses: () => Promise<void>
  fetchCategories: () => Promise<void>
  resetFilters: () => void
}

const PRICE_MIN = 0
const PRICE_MAX = 10_000_000

export { PRICE_MIN, PRICE_MAX }

export const useExploreCoursesStore = create<ExploreCoursesState>(
  (set, get) => ({
    courses: [],
    categories: [],
    total: 0,
    page: 1,
    totalPages: 0,
    isLoading: true,

    search: '',
    categorySlugs: [],
    levels: [],
    priceMin: PRICE_MIN,
    priceMax: PRICE_MAX,
    minRating: null,

    setSearch: (search) => set({ search, page: 1 }),
    toggleCategory: (slug) =>
      set((s) => ({
        categorySlugs: s.categorySlugs.includes(slug)
          ? s.categorySlugs.filter((c) => c !== slug)
          : [...s.categorySlugs, slug],
        page: 1,
      })),
    toggleLevel: (level) =>
      set((s) => ({
        levels: s.levels.includes(level)
          ? s.levels.filter((l) => l !== level)
          : [...s.levels, level],
        page: 1,
      })),
    setPriceRange: (min, max) =>
      set({ priceMin: min, priceMax: max, page: 1 }),
    setMinRating: (rating) => set({ minRating: rating, page: 1 }),
    setPage: (page) => set({ page }),
    resetFilters: () =>
      set({
        search: '',
        categorySlugs: [],
        levels: [],
        priceMin: PRICE_MIN,
        priceMax: PRICE_MAX,
        minRating: null,
        page: 1,
      }),

    fetchCourses: async () => {
      const { page, search, categorySlugs, levels } = get()
      set({ isLoading: true })
      try {
        const params = new URLSearchParams()
        params.set('page', page.toString())
        params.set('limit', '12')
        if (search) params.set('search', search)
        // API only supports single categorySlug - send first selected
        if (categorySlugs.length === 1) params.set('categorySlug', categorySlugs[0]!)
        // API only supports single level - send first selected
        if (levels.length === 1) params.set('level', levels[0]!)

        const res = await api.get<CoursesData>(
          `/eace-learning/courses?${params}`,
        )
        if (res.success && res.data) {
          set({
            courses: res.data.courses,
            total: res.data.total,
            totalPages: Math.ceil(res.data.total / 12),
          })
        }
      } finally {
        set({ isLoading: false })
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
  }),
)
