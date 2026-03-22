'use client'

import { useAppContext } from '@/src/components/layouts/apps/providers/app-context'
import { cn } from '@workspace/ui/lib/utils'
import { BookOpen, Clock, FileCheck, LayoutGrid, Search } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useCallback, useEffect, useState } from 'react'
import { api } from 'src/lib/services/api'
import CategoryFilter from './category-filter'
import CourseCard, { type Course } from './course-card'
import Empty from './empty'
import Footer from './footer'
import NewCourseCard from './new-course-card'

const tabDefs = [
  {
    value: 'all',
    key: 'tabs.all' as const,
    icon: <LayoutGrid className="mr-1 size-3.5" />,
  },
  {
    value: 'in-progress',
    key: 'tabs.inProgress' as const,
    icon: <BookOpen className="mr-1 size-3.5" />,
  },
  {
    value: 'not-started',
    key: 'tabs.notStarted' as const,
    icon: <Clock className="mr-1 size-3.5" />,
  },
  {
    value: 'completed',
    key: 'tabs.completed' as const,
    icon: <FileCheck className="mr-1 size-3.5" />,
  },
]

interface MyCoursesResponse {
  courses: Course[]
}

interface Category {
  globalId: string
  name: string
  slug: string
}

interface CategoriesResponse {
  categories: Category[]
}

const GRID_CLASS =
  'relative grid grow grid-cols-1 content-start gap-4 px-12 pt-2 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-5'

const MyCoursesList = () => {
  const t = useTranslations('courses')
  const { userInfo } = useAppContext()
  const [activeTab, setActiveTab] = useState('all')
  const [courses, setCourses] = useState<Course[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchKeywords, setSearchKeywords] = useState('')
  const [categories, setCategories] = useState<Category[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])

  useEffect(() => {
    api.get<CategoriesResponse>('/eace-learning/categories').then((res) => {
      if (res.success && res.data) setCategories(res.data.categories)
    })
  }, [])

  const fetchCourses = useCallback(async () => {
    setIsLoading(true)
    try {
      const res = await api.get<MyCoursesResponse>(
        '/eace-learning/enrollments/my-courses',
        { token: userInfo.accessToken }
      )
      if (res.success && res.data) {
        setCourses(res.data.courses)
      }
    } finally {
      setIsLoading(false)
    }
  }, [userInfo.accessToken])

  useEffect(() => {
    fetchCourses()
  }, [fetchCourses])

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      !searchKeywords ||
      course.title.toLowerCase().includes(searchKeywords.toLowerCase())

    const matchesTab =
      activeTab === 'all' ||
      (activeTab === 'in-progress' &&
        course.progress > 0 &&
        course.progress < 100) ||
      (activeTab === 'not-started' && course.progress === 0) ||
      (activeTab === 'completed' && course.progress === 100)

    const matchesCategory =
      selectedCategories.length === 0 ||
      (course.category && selectedCategories.includes(course.category.slug))

    return matchesSearch && matchesTab && matchesCategory
  })

  const hasData = filteredCourses.length > 0
  const canCreate = ['ADMIN', 'INSTRUCTOR'].includes(userInfo.role)

  return (
    <div className="relative flex h-0 shrink-0 grow flex-col overflow-y-auto bg-background">
      <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-y-2 bg-background px-12 pt-4 pb-2 leading-14">
        <div className="flex">
          {tabDefs.map((tab) => (
            <div
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={cn(
                'mr-1 flex h-8 cursor-pointer items-center rounded-lg border-[0.5px] border-transparent px-3 py-1.75 text-[13px] leading-4.5 font-medium text-muted-foreground hover:bg-accent',
                activeTab === tab.value &&
                  'border-border bg-accent text-foreground shadow-xs'
              )}
            >
              {tab.icon}
              {t(tab.key)}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <CategoryFilter
            categories={categories}
            value={selectedCategories}
            onChange={setSelectedCategories}
          />
          <div className="relative w-50">
            <Search className="absolute top-1/2 left-2 size-4 -translate-y-1/2 text-text-tertiary" />
            <input
              className="w-full rounded-lg border border-transparent bg-input py-1.75 pr-3 pl-7 text-sm text-foreground outline-none placeholder:text-text-tertiary hover:border-border-hover focus:border-primary focus:shadow-xs"
              placeholder={t('searchPlaceholder')}
              value={searchKeywords}
              onChange={(e) => setSearchKeywords(e.target.value)}
            />
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className={cn(GRID_CLASS, 'overflow-hidden')}>
          {canCreate && <NewCourseCard />}
          <Empty />
        </div>
      ) : hasData ? (
        <div className={GRID_CLASS}>
          {canCreate && <NewCourseCard />}
          {filteredCourses.map((course) => (
            <CourseCard key={course.globalId} course={course} />
          ))}
        </div>
      ) : (
        <div className={cn(GRID_CLASS, 'overflow-hidden')}>
          {canCreate && <NewCourseCard />}
          <Empty />
        </div>
      )}

      <Footer />
    </div>
  )
}

export default MyCoursesList
