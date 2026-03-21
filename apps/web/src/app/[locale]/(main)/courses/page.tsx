'use client'

import { Button } from '@workspace/ui/components/button'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@workspace/ui/components/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@workspace/ui/components/select'
import { Input } from '@workspace/ui/components/input'
import { BookOpen, Search } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { COURSE_DETAIL_ROUTE } from 'src/lib/consts/routes'
import { Link } from 'src/lib/i18n'
import { api } from 'src/lib/services/api'

interface Course {
  globalId: string
  title: string
  slug: string
  thumbnail: string | null
  price: number
  level: string
  status: string
  category: { name: string; slug: string }
  instructor: { firstName: string; lastName: string }
}

interface Category {
  globalId: string
  name: string
  slug: string
}

interface CoursesData {
  courses: Course[]
  total: number
  page: number
  limit: number
}

export default function CoursesPage() {
  const t = useTranslations('courses')
  const [data, setData] = useState<CoursesData | null>(null)
  const [categories, setCategories] = useState<Category[]>([])
  const [search, setSearch] = useState('')
  const [level, setLevel] = useState('')
  const [categorySlug, setCategorySlug] = useState('')
  const [page, setPage] = useState(1)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    api
      .get<{ categories: Category[] }>('/eace-learning/categories')
      .then((res) => {
        if (res.success && res.data) setCategories(res.data.categories)
      })
  }, [])

  const fetchCourses = async () => {
    setIsLoading(true)
    try {
      const params = new URLSearchParams()
      params.set('page', page.toString())
      params.set('limit', '12')
      if (search) params.set('search', search)
      if (level && level !== 'all') params.set('level', level)
      if (categorySlug && categorySlug !== 'all')
        params.set('categorySlug', categorySlug)

      const res = await api.get<CoursesData>(`/eace-learning/courses?${params}`)
      if (res.success && res.data) {
        setData(res.data)
      }
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchCourses()
  }, [page, level, categorySlug])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setPage(1)
    fetchCourses()
  }

  const totalPages = data ? Math.ceil(data.total / data.limit) : 0

  const formatPrice = (price: number) =>
    price > 0
      ? `${Math.round(price).toLocaleString('vi-VN')}đ`
      : t('free')

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold">{t('title')}</h1>

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row">
        <form onSubmit={handleSearch} className="flex flex-1 gap-2">
          <Input
            placeholder={t('search')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button type="submit">
            <Search className="mr-2 size-4" />
            {t('searchBtn')}
          </Button>
        </form>
        <Select
          value={categorySlug}
          onValueChange={(val) => {
            setCategorySlug(val)
            setPage(1)
          }}
        >
          <SelectTrigger className="w-48">
            <SelectValue placeholder={t('category')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('allCategories')}</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat.globalId} value={cat.slug}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={level}
          onValueChange={(val) => {
            setLevel(val)
            setPage(1)
          }}
        >
          <SelectTrigger className="w-48">
            <SelectValue placeholder={t('level')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('allLevels')}</SelectItem>
            <SelectItem value="beginner">{t('beginner')}</SelectItem>
            <SelectItem value="intermediate">{t('intermediate')}</SelectItem>
            <SelectItem value="advanced">{t('advanced')}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Course Grid */}
      {isLoading ? (
        <p className="text-muted-foreground">{t('loading')}</p>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {data?.courses.map((course) => (
              <Link
                key={course.globalId}
                href={COURSE_DETAIL_ROUTE(course.slug)}
              >
                <Card className="h-full transition-shadow hover:shadow-lg">
                  <div className="aspect-video w-full overflow-hidden rounded-t-lg bg-muted">
                    {course.thumbnail ? (
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="size-full object-cover"
                      />
                    ) : (
                      <div className="flex size-full items-center justify-center text-muted-foreground">
                        <BookOpen className="size-10" />
                      </div>
                    )}
                  </div>
                  <CardHeader className="pb-2">
                    <div className="text-xs text-muted-foreground">
                      {course.category.name}
                    </div>
                    <CardTitle className="line-clamp-2 text-lg">
                      {course.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pb-2">
                    <p className="text-sm text-muted-foreground">
                      {course.instructor.firstName} {course.instructor.lastName}
                    </p>
                  </CardContent>
                  <CardFooter className="flex items-center justify-between">
                    <span className="font-bold text-primary">
                      {formatPrice(course.price)}
                    </span>
                    <span className="rounded-full bg-muted px-2 py-1 text-xs capitalize">
                      {t(course.level as any)}
                    </span>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              <Button
                variant="outline"
                disabled={page <= 1}
                onClick={() => setPage(page - 1)}
              >
                {t('prev')}
              </Button>
              <span className="text-sm text-muted-foreground">
                {t('page', { page, total: totalPages })}
              </span>
              <Button
                variant="outline"
                disabled={page >= totalPages}
                onClick={() => setPage(page + 1)}
              >
                {t('next')}
              </Button>
            </div>
          )}

          {data?.courses.length === 0 && (
            <p className="py-12 text-center text-muted-foreground">
              {t('noResults')}
            </p>
          )}
        </>
      )}
    </div>
  )
}
