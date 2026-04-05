'use client'

import { useAppContext } from '@/src/components/layouts/apps/providers/app-context'
import { useTabParam } from '@/src/lib/hooks/use-tab-param'
import { useMyCoursesStore } from '@/src/stores/my-courses'
import { CourseStatuses, UserRole } from '@/src/types/models'
import { cn } from '@workspace/ui/lib/utils'
import {
  BookOpen,
  Clock,
  FileCheck,
  FilePen,
  Globe,
  LayoutGrid,
  Search,
} from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useEffect } from 'react'
import CategoryFilter from './category-filter'
import { CourseCardSkeleton } from '@/src/components/shared/skeletons/course-card-skeleton'
import CourseCard from './course-card'
import Empty from './empty'
import Footer from './footer'
import ManagedCourseCard from './managed-course-card'
import NewCourseCard from './new-course-card'

const studentTabs = [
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

const instructorTabs = [
  {
    value: 'all',
    key: 'tabs.all' as const,
    icon: <LayoutGrid className="mr-1 size-3.5" />,
  },
  {
    value: CourseStatuses.DRAFT,
    key: 'status.draft' as const,
    icon: <FilePen className="mr-1 size-3.5" />,
  },
  {
    value: CourseStatuses.PUBLISHED,
    key: 'status.published' as const,
    icon: <Globe className="mr-1 size-3.5" />,
  },
]

const GRID_CLASS =
  'relative grid grow grid-cols-1 content-start gap-4 px-12 pt-2 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-5'

const MyCoursesList = () => {
  const t = useTranslations('courses')
  const { userInfo } = useAppContext()

  const {
    courses,
    createdCourses,
    categories,
    isLoading,
    searchKeywords,
    selectedCategories,
    setSearchKeywords,
    setSelectedCategories,
    fetchCourses,
    fetchCreatedCourses,
    fetchCategories,
  } = useMyCoursesStore()

  const canCreate = [UserRole.ADMIN, UserRole.INSTRUCTOR].includes(
    userInfo.role as UserRole
  )

  const tabs = canCreate ? instructorTabs : studentTabs
  const [rawTab, setActiveTab] = useTabParam<string>('all')
  const activeTab = tabs.some((tab) => tab.value === rawTab) ? rawTab : 'all'

  useEffect(() => {
    fetchCategories()
  }, [fetchCategories])

  useEffect(() => {
    fetchCourses(userInfo.accessToken)
    if (canCreate) fetchCreatedCourses(userInfo.accessToken)
  }, [fetchCourses, fetchCreatedCourses, userInfo.accessToken, canCreate])

  const filteredCreatedCourses = canCreate
    ? createdCourses.filter((course) => {
        const matchesSearch =
          !searchKeywords ||
          course.title.toLowerCase().includes(searchKeywords.toLowerCase())

        const matchesTab = activeTab === 'all' || course.status === activeTab

        return matchesSearch && matchesTab
      })
    : []

  // For instructor: enrolled courses only show in "all" tab
  // For student: filter by progress tabs
  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      !searchKeywords ||
      course.title.toLowerCase().includes(searchKeywords.toLowerCase())

    let matchesTab: boolean
    if (canCreate) {
      // Instructor/Admin: enrolled courses show only in "all"
      matchesTab = activeTab === 'all'
    } else {
      // Student: filter by progress
      matchesTab =
        activeTab === 'all' ||
        (activeTab === 'in-progress' &&
          course.progress > 0 &&
          course.progress < 100) ||
        (activeTab === 'not-started' && course.progress === 0) ||
        (activeTab === 'completed' && course.progress === 100)
    }

    const matchesCategory =
      selectedCategories.length === 0 ||
      (course.category && selectedCategories.includes(course.category.slug))

    return matchesSearch && matchesTab && matchesCategory
  })

  const hasData =
    filteredCourses.length > 0 || filteredCreatedCourses.length > 0

  const handleRefresh = () => {
    fetchCourses(userInfo.accessToken)
    if (canCreate) {
      fetchCreatedCourses(userInfo.accessToken)
    }
  }

  return (
    <div className="relative flex h-0 shrink-0 grow flex-col overflow-y-auto bg-background">
      <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-y-2 bg-background px-12 pt-4 pb-2 leading-14">
        <div className="flex">
          {tabs.map((tab) => (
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
          {canCreate && <NewCourseCard onSuccess={handleRefresh} />}
          {Array.from({ length: 6 }).map((_, i) => (
            <CourseCardSkeleton key={i} />
          ))}
        </div>
      ) : hasData ? (
        <div className={GRID_CLASS}>
          {canCreate && <NewCourseCard onSuccess={handleRefresh} />}
          {filteredCreatedCourses.map((course) => (
            <ManagedCourseCard
              key={`created-${course.globalId}`}
              course={course}
            />
          ))}
          {filteredCourses.map((course) => (
            <CourseCard key={course.globalId} course={course} />
          ))}
        </div>
      ) : (
        <div className={cn(GRID_CLASS, 'overflow-hidden')}>
          {canCreate && <NewCourseCard onSuccess={handleRefresh} />}
          <Empty />
        </div>
      )}

      <Footer />
    </div>
  )
}

export default MyCoursesList
