import type { IGetCourseContentResponseDto } from '@/src/types/models'
import { Play, FileText, HelpCircle, BookOpen } from 'lucide-react'

export type Section = IGetCourseContentResponseDto['sections'][number]
export type Lesson = Section['lessons'][number] & {
  content?: string
  videoUrl?: string
}

export interface Category {
  globalId: string
  name: string
  slug: string
}

export interface CourseInfo {
  globalId: string
  title: string
  slug: string
  description: string | null
  thumbnail: string | null
  status: string
  level: string
  price: number
  category: { globalId?: string; name: string; slug: string }
}

export const lessonTypeIcon: Record<string, typeof Play> = {
  VIDEO: Play,
  TEXT: FileText,
  QUIZ: HelpCircle,
}

export const lessonTypeColor: Record<string, string> = {
  VIDEO: 'text-blue-400',
  TEXT: 'text-emerald-400',
  QUIZ: 'text-amber-400',
}
