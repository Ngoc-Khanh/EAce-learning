'use client'

import { useAppContext } from '@/src/components/layouts/apps/providers/app-context'
import { QuizBuilderDialog } from './_components/quiz-builder-dialog'
import { ThumbnailUpload } from '@/src/components/shared/thumbnail-upload'
import { MY_COURSES_ROUTE } from '@/src/lib/consts/routes'
import { Link, useRouter } from '@/src/lib/i18n'
import { api } from '@/src/lib/services/api'
import type { IGetCourseContentResponseDto } from '@/src/types/models'
import { CourseLevels, CourseStatuses, LessonTypes } from '@/src/types/models'
import {
  closestCenter,
  DndContext,
  type DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@workspace/ui/components/alert-dialog'
import { Button } from '@workspace/ui/components/button'
import { Input } from '@workspace/ui/components/input'
import { Label } from '@workspace/ui/components/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@workspace/ui/components/select'
import { Separator } from '@workspace/ui/components/separator'
import { Textarea } from '@workspace/ui/components/textarea'
import { cn } from '@workspace/ui/lib/utils'
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  FileText,
  Globe,
  GripVertical,
  HelpCircle,
  Layers,
  Loader2,
  Pencil,
  Play,
  Plus,
  Settings,
  Trash2,
  X,
} from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'

type Section = IGetCourseContentResponseDto['sections'][number]
type Lesson = Section['lessons'][number] & {
  content?: string
  videoUrl?: string
}

interface Category {
  globalId: string
  name: string
  slug: string
}

interface CourseInfo {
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

const lessonTypeIcon: Record<string, typeof Play> = {
  VIDEO: Play,
  TEXT: FileText,
  QUIZ: HelpCircle,
}

const lessonTypeColor: Record<string, string> = {
  VIDEO: 'text-blue-400',
  TEXT: 'text-emerald-400',
  QUIZ: 'text-amber-400',
}

// ── Sortable Lesson Item ──────────────────────────────
function SortableLessonItem({
  lesson,
  isEditing,
  editData,
  saving,
  t,
  tc,
  onEdit,
  onCancelEdit,
  onSave,
  onEditDataChange,
  onDelete,
  formatDuration,
}: {
  lesson: Lesson
  isEditing: boolean
  editData: {
    title: string
    content: string
    videoUrl: string
    duration: number
    isFree: boolean
    type: string
  }
  saving: boolean
  t: ReturnType<typeof import('next-intl').useTranslations>
  tc: ReturnType<typeof import('next-intl').useTranslations>
  onEdit: () => void
  onCancelEdit: () => void
  onSave: () => void
  onEditDataChange: (d: Record<string, unknown>) => void
  onDelete: () => void
  formatDuration: (s: number) => string
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: lesson.globalId })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  const typeKey = lesson.type
  const Icon = lessonTypeIcon[typeKey] ?? BookOpen
  const color = lessonTypeColor[typeKey] ?? 'text-muted-foreground'

  if (isEditing) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="rounded-lg border border-dashed border-border bg-card p-3"
      >
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label className="text-[11px] text-text-tertiary">
                {t('lessonTitle')}
              </Label>
              <Input
                value={editData.title}
                onChange={(e) =>
                  onEditDataChange({ ...editData, title: e.target.value })
                }
                className="h-8 text-sm"
                autoFocus
              />
            </div>
            <div className="space-y-1">
              <Label className="text-[11px] text-text-tertiary">
                {t('lessonType')}
              </Label>
              <Select
                value={editData.type}
                onValueChange={(v) =>
                  onEditDataChange({ ...editData, type: v })
                }
              >
                <SelectTrigger className="h-8 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={LessonTypes.VIDEO}>
                    <span className="flex items-center gap-1.5">
                      <Play className="size-3 text-blue-400" />
                      {t('video')}
                    </span>
                  </SelectItem>
                  <SelectItem value={LessonTypes.TEXT}>
                    <span className="flex items-center gap-1.5">
                      <FileText className="size-3 text-emerald-400" />
                      {t('text')}
                    </span>
                  </SelectItem>
                  <SelectItem value={LessonTypes.QUIZ}>
                    <span className="flex items-center gap-1.5">
                      <HelpCircle className="size-3 text-amber-400" />
                      {t('quiz')}
                    </span>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          {editData.type === LessonTypes.VIDEO && (
            <div className="space-y-1">
              <Label className="text-[11px] text-text-tertiary">
                {t('lessonVideoUrl')}
              </Label>
              <Input
                value={editData.videoUrl}
                onChange={(e) =>
                  onEditDataChange({ ...editData, videoUrl: e.target.value })
                }
                className="h-8 text-sm"
              />
            </div>
          )}
          {editData.type === LessonTypes.TEXT && (
            <div className="space-y-1">
              <Label className="text-[11px] text-text-tertiary">
                {t('lessonContent')}
              </Label>
              <Textarea
                value={editData.content}
                onChange={(e) =>
                  onEditDataChange({ ...editData, content: e.target.value })
                }
                rows={3}
                className="resize-none text-sm"
              />
            </div>
          )}
          {editData.type === LessonTypes.QUIZ && (
            <div className="rounded-md border border-amber-500/20 bg-amber-500/5 px-3 py-2 text-xs text-amber-500">
              {t('quizTypeHint')}
            </div>
          )}
          <div className="flex items-end gap-3">
            {editData.type === LessonTypes.VIDEO && (
              <div className="w-28 space-y-1">
                <Label className="text-[11px] text-text-tertiary">
                  {t('lessonDuration')}
                </Label>
                <Input
                  type="number"
                  min={0}
                  value={editData.duration}
                  onChange={(e) =>
                    onEditDataChange({
                      ...editData,
                      duration: Number(e.target.value),
                    })
                  }
                  className="h-8 text-sm"
                />
              </div>
            )}
            <div className="flex items-center gap-2 pb-1">
              <input
                type="checkbox"
                checked={editData.isFree}
                onChange={(e) =>
                  onEditDataChange({ ...editData, isFree: e.target.checked })
                }
                id="editIsFree"
                className="size-4 rounded border-border"
              />
              <Label
                htmlFor="editIsFree"
                className="text-[11px] text-text-tertiary"
              >
                {t('lessonIsFree')}
              </Label>
            </div>
            <div className="ml-auto flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="h-8"
                onClick={onCancelEdit}
              >
                {tc('cancel')}
              </Button>
              <Button
                size="sm"
                className="h-8"
                disabled={saving}
                onClick={onSave}
              >
                {saving ? (
                  <Loader2 className="mr-1 size-3.5 animate-spin" />
                ) : null}
                {t('saveChanges')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="group flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-accent"
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        className="cursor-grab touch-none text-text-quaternary opacity-0 transition-opacity group-hover:opacity-100 active:cursor-grabbing"
      >
        <GripVertical className="size-3" />
      </button>
      <Icon className={cn('size-4 shrink-0', color)} />
      <span className="flex-1 text-[13px] text-muted-foreground">
        {lesson.title}
      </span>
      {lesson.isFree && (
        <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-medium text-emerald-400">
          {t('lessonIsFree')}
        </span>
      )}
      <span className="text-[11px] text-text-quaternary tabular-nums">
        {formatDuration(lesson.duration)}
      </span>
      <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
        <button
          type="button"
          className="rounded p-1 text-text-quaternary hover:bg-secondary hover:text-foreground"
          onClick={onEdit}
          title={t('editLesson')}
        >
          <Pencil className="size-3" />
        </button>
        <button
          type="button"
          className="rounded p-1 text-text-quaternary hover:bg-red-500/10 hover:text-red-500"
          onClick={onDelete}
          title={t('deleteLesson')}
        >
          <Trash2 className="size-3" />
        </button>
      </div>
    </div>
  )
}

// ── Sortable Section ──────────────────────────────────
function SortableSection({
  section,
  expanded,
  isEditing,
  editSectionTitle,
  savingSection,
  addingLessonFor,
  savingLesson,
  editingLessonId,
  editLessonData,
  savingEditLesson,
  sensors,
  t,
  tc,
  onToggle,
  onEditSection,
  onCancelEditSection,
  onSaveSection,
  onEditSectionTitleChange,
  onDeleteSection,
  onAddLesson,
  onCancelAddLesson,
  onSubmitAddLesson,
  onEditLesson,
  onCancelEditLesson,
  onSaveLesson,
  onEditLessonDataChange,
  onDeleteLesson,
  onReorderLessons,
  onOpenQuizBuilder,
  formatDuration,
}: {
  section: Section
  expanded: boolean
  isEditing: boolean
  editSectionTitle: string
  savingSection: boolean
  addingLessonFor: string | null
  savingLesson: boolean
  editingLessonId: string | null
  editLessonData: any
  savingEditLesson: boolean
  sensors: any
  t: ReturnType<typeof import('next-intl').useTranslations>
  tc: ReturnType<typeof import('next-intl').useTranslations>
  onToggle: () => void
  onEditSection: () => void
  onCancelEditSection: () => void
  onSaveSection: () => void
  onEditSectionTitleChange: (v: string) => void
  onDeleteSection: () => void
  onAddLesson: () => void
  onCancelAddLesson: () => void
  onSubmitAddLesson: (e: React.FormEvent<HTMLFormElement>) => void
  onEditLesson: (lesson: Lesson) => void
  onCancelEditLesson: () => void
  onSaveLesson: (globalId: string) => void
  onEditLessonDataChange: (d: any) => void
  onDeleteLesson: (lesson: Lesson) => void
  onReorderLessons: (e: DragEndEvent) => void
  onOpenQuizBuilder: (sectionGlobalId: string) => void
  formatDuration: (s: number) => string
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: section.globalId })

  const [addLessonType, setAddLessonType] = useState<string>(LessonTypes.VIDEO)

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div ref={setNodeRef} style={style}>
      {/* Section header */}
      <div className="group flex items-center gap-2 rounded-lg px-3 py-2.5 transition-colors hover:bg-accent">
        <button
          type="button"
          {...attributes}
          {...listeners}
          className="cursor-grab touch-none text-text-quaternary opacity-0 transition-opacity group-hover:opacity-100 active:cursor-grabbing"
        >
          <GripVertical className="size-3.5" />
        </button>
        <button
          type="button"
          onClick={onToggle}
          className="flex flex-1 items-center gap-2"
        >
          {expanded ? (
            <ChevronDown className="size-4 text-text-tertiary" />
          ) : (
            <ChevronRight className="size-4 text-text-tertiary" />
          )}
          {isEditing ? (
            <div
              className="flex flex-1 items-center gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              <Input
                value={editSectionTitle}
                onChange={(e) => onEditSectionTitleChange(e.target.value)}
                className="h-7 flex-1 text-[13px]"
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    onSaveSection()
                  }
                  if (e.key === 'Escape') onCancelEditSection()
                }}
              />
              <Button
                size="sm"
                variant="ghost"
                className="h-7 px-2"
                disabled={savingSection}
                onClick={onSaveSection}
              >
                {savingSection ? (
                  <Loader2 className="size-3 animate-spin" />
                ) : (
                  <Check className="size-3" />
                )}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="h-7 px-2"
                onClick={onCancelEditSection}
              >
                <X className="size-3" />
              </Button>
            </div>
          ) : (
            <span className="flex-1 text-left text-[13px] font-semibold text-foreground">
              {section.title}
            </span>
          )}
        </button>
        {!isEditing && (
          <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
            <span className="mr-1 text-[11px] text-text-tertiary">
              {section.lessons.length} {tc('lessons')}
            </span>
            <button
              type="button"
              className="rounded p-1 text-text-quaternary hover:bg-secondary hover:text-foreground"
              onClick={onEditSection}
              title={t('editSection')}
            >
              <Pencil className="size-3" />
            </button>
            <button
              type="button"
              className="rounded p-1 text-text-quaternary hover:bg-red-500/10 hover:text-red-500"
              onClick={onDeleteSection}
              title={t('deleteSection')}
            >
              <Trash2 className="size-3" />
            </button>
            <button
              type="button"
              className="rounded p-1 text-text-quaternary hover:bg-secondary hover:text-foreground"
              onClick={onAddLesson}
            >
              <Plus className="size-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Lessons */}
      {expanded && (
        <div className="ml-10.25 border-l border-border pl-3">
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={onReorderLessons}
          >
            <SortableContext
              items={section.lessons.map((l) => l.globalId)}
              strategy={verticalListSortingStrategy}
            >
              {section.lessons.map((lesson) => (
                <SortableLessonItem
                  key={lesson.globalId}
                  lesson={lesson}
                  isEditing={editingLessonId === lesson.globalId}
                  editData={editLessonData}
                  saving={savingEditLesson}
                  t={t}
                  tc={tc}
                  onEdit={() => onEditLesson(lesson)}
                  onCancelEdit={onCancelEditLesson}
                  onSave={() => onSaveLesson(lesson.globalId)}
                  onEditDataChange={onEditLessonDataChange}
                  onDelete={() => onDeleteLesson(lesson)}
                  formatDuration={formatDuration}
                />
              ))}
            </SortableContext>
          </DndContext>

          {/* Add lesson button */}
          {addingLessonFor !== section.globalId && (
            <button
              type="button"
              onClick={onAddLesson}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-[13px] text-text-quaternary transition-colors hover:bg-accent hover:text-muted-foreground"
            >
              <Plus className="size-3.5" />
              {t('addLesson')}
            </button>
          )}

          {/* Add lesson form */}
          {addingLessonFor === section.globalId && (
            <>
              <Separator className="my-2" />
              <form
                onSubmit={onSubmitAddLesson}
                className="space-y-3 rounded-lg border border-dashed border-border bg-card p-3"
              >
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label className="text-[11px] text-text-tertiary">
                      {t('lessonTitle')}
                    </Label>
                    <Input
                      name="title"
                      required
                      className="h-8 text-sm"
                      autoFocus
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[11px] text-text-tertiary">
                      {t('lessonType')}
                    </Label>
                    <Select
                      name="type"
                      value={addLessonType}
                      onValueChange={setAddLessonType}
                    >
                      <SelectTrigger className="h-8 text-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={LessonTypes.VIDEO}>
                          <span className="flex items-center gap-1.5">
                            <Play className="size-3 text-blue-400" />
                            {t('video')}
                          </span>
                        </SelectItem>
                        <SelectItem value={LessonTypes.TEXT}>
                          <span className="flex items-center gap-1.5">
                            <FileText className="size-3 text-emerald-400" />
                            {t('text')}
                          </span>
                        </SelectItem>
                        <SelectItem value={LessonTypes.QUIZ}>
                          <span className="flex items-center gap-1.5">
                            <HelpCircle className="size-3 text-amber-400" />
                            {t('quiz')}
                          </span>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                {addLessonType === LessonTypes.VIDEO && (
                  <div className="space-y-1">
                    <Label className="text-[11px] text-text-tertiary">
                      {t('lessonVideoUrl')}
                    </Label>
                    <Input name="videoUrl" className="h-8 text-sm" />
                  </div>
                )}
                {addLessonType === LessonTypes.TEXT && (
                  <div className="space-y-1">
                    <Label className="text-[11px] text-text-tertiary">
                      {t('lessonContent')}
                    </Label>
                    <Textarea
                      name="content"
                      rows={3}
                      className="resize-none text-sm"
                    />
                  </div>
                )}
                {addLessonType === LessonTypes.QUIZ && (
                  <div className="space-y-2">
                    <div className="rounded-md border border-amber-500/20 bg-amber-500/5 px-3 py-2 text-xs text-amber-500">
                      {t('quizTypeHint')}
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => onOpenQuizBuilder(section.globalId)}
                    >
                      <HelpCircle className="mr-1.5 size-3.5" />
                      {t('openQuizBuilder', { defaultValue: 'Open Quiz Builder' })}
                    </Button>
                  </div>
                )}
                <div className="flex items-end gap-3">
                  {addLessonType === LessonTypes.VIDEO && (
                    <div className="w-28 space-y-1">
                      <Label className="text-[11px] text-text-tertiary">
                        {t('lessonDuration')}
                      </Label>
                      <Input
                        name="duration"
                        type="number"
                        min={0}
                        className="h-8 text-sm"
                      />
                    </div>
                  )}
                  <div className="flex items-center gap-2 pb-1">
                    <input
                      type="checkbox"
                      name="isFree"
                      id="isFree"
                      className="size-4 rounded border-border"
                    />
                    <Label
                      htmlFor="isFree"
                      className="text-[11px] text-text-tertiary"
                    >
                      {t('lessonIsFree')}
                    </Label>
                  </div>
                  <div className="ml-auto flex gap-2">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-8"
                      onClick={onCancelAddLesson}
                    >
                      {tc('cancel')}
                    </Button>
                    <Button
                      type="submit"
                      size="sm"
                      className="h-8"
                      disabled={savingLesson}
                    >
                      {savingLesson ? (
                        <Loader2 className="mr-1 size-3.5 animate-spin" />
                      ) : (
                        <Plus className="mr-1 size-3.5" />
                      )}
                      {t('addLesson')}
                    </Button>
                  </div>
                </div>
              </form>
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default function ManageCoursePage() {
  const t = useTranslations('dashboard')
  const tc = useTranslations('courses')
  const { userInfo } = useAppContext()
  const { slug } = useParams<{ slug: string }>()
  const router = useRouter()
  const token = userInfo.accessToken

  const [course, setCourse] = useState<CourseInfo | null>(null)
  const [sections, setSections] = useState<Section[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [expandedSections, setExpandedSections] = useState<string[]>([])

  // Add section
  const [showAddSection, setShowAddSection] = useState(false)
  const [sectionTitle, setSectionTitle] = useState('')
  const [addingSection, setAddingSection] = useState(false)

  // Add lesson (per section)
  const [addingLessonFor, setAddingLessonFor] = useState<string | null>(null)
  const [savingLesson, setSavingLesson] = useState(false)

  // Publishing
  const [publishing, setPublishing] = useState(false)

  // Quiz builder
  const [quizBuilderSection, setQuizBuilderSection] = useState<string | null>(null)

  // Edit course info
  const [showEditCourse, setShowEditCourse] = useState(false)
  const [editCourse, setEditCourse] = useState({
    title: '',
    description: '',
    thumbnail: '',
    price: 0,
    level: '' as string,
    categoryGlobalId: '',
  })
  const [savingCourse, setSavingCourse] = useState(false)

  // Edit section inline
  const [editingSectionId, setEditingSectionId] = useState<string | null>(null)
  const [editSectionTitle, setEditSectionTitle] = useState('')
  const [savingSection, setSavingSection] = useState(false)

  // Edit lesson inline
  const [editingLessonId, setEditingLessonId] = useState<string | null>(null)
  const [editLessonData, setEditLessonData] = useState({
    title: '',
    content: '',
    videoUrl: '',
    duration: 0,
    isFree: false,
    type: 'video',
  })
  const [savingEditLesson, setSavingEditLesson] = useState(false)

  // Delete dialogs
  const [deleteSection, setDeleteSection] = useState<Section | null>(null)
  const [deleteLesson, setDeleteLesson] = useState<Lesson | null>(null)
  const [deletingSection, setDeletingSection] = useState(false)
  const [deletingLesson, setDeletingLesson] = useState(false)
  const [showDeleteCourse, setShowDeleteCourse] = useState(false)
  const [deletingCourse, setDeletingCourse] = useState(false)

  // DnD sensors
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  // ── Reorder sections ──
  const handleReorderSections = async (event: DragEndEvent) => {
    const { active, over } = event
    if (!over || active.id === over.id || !course) return

    const oldIndex = sections.findIndex((s) => s.globalId === active.id)
    const newIndex = sections.findIndex((s) => s.globalId === over.id)
    if (oldIndex === -1 || newIndex === -1) return

    const reordered = arrayMove(sections, oldIndex, newIndex)
    setSections(reordered)

    await api.put(
      '/eace-learning/sections/reorder',
      {
        courseGlobalId: course.globalId,
        sectionGlobalIds: reordered.map((s) => s.globalId),
      },
      { token }
    )
  }

  // ── Reorder lessons within a section ──
  const handleReorderLessons = async (
    event: DragEndEvent,
    sectionGlobalId: string
  ) => {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const section = sections.find((s) => s.globalId === sectionGlobalId)
    if (!section) return

    const oldIndex = section.lessons.findIndex((l) => l.globalId === active.id)
    const newIndex = section.lessons.findIndex((l) => l.globalId === over.id)
    if (oldIndex === -1 || newIndex === -1) return

    const reordered = arrayMove(section.lessons, oldIndex, newIndex)
    setSections((prev) =>
      prev.map((s) =>
        s.globalId === sectionGlobalId ? { ...s, lessons: reordered } : s
      )
    )

    await api.put(
      '/eace-learning/lessons/reorder',
      {
        sectionGlobalId,
        lessonGlobalIds: reordered.map((l) => l.globalId),
      },
      { token }
    )
  }

  const fetchContent = async () => {
    if (!slug) return
    setIsLoading(true)
    try {
      const [courseRes, contentRes, catRes] = await Promise.all([
        api.get<{ course: CourseInfo }>(`/eace-learning/courses/${slug}`),
        api.get<IGetCourseContentResponseDto>(
          `/eace-learning/courses/${slug}/content`
        ),
        api.get<{ categories: Category[] }>('/eace-learning/categories'),
      ])
      if (courseRes.success && courseRes.data) setCourse(courseRes.data.course)
      if (contentRes.success && contentRes.data) {
        setSections(contentRes.data.sections)
        setExpandedSections(contentRes.data.sections.map((s) => s.globalId))
      }
      if (catRes.success && catRes.data)
        setCategories(catRes.data.categories ?? [])
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchContent()
  }, [slug])

  // Sync edit form when course loads or changes
  useEffect(() => {
    if (course) {
      setEditCourse({
        title: course.title,
        description: course.description ?? '',
        thumbnail: course.thumbnail ?? '',
        price: course.price,
        level: course.level,
        categoryGlobalId: course.category.globalId ?? '',
      })
    }
  }, [course])

  const toggleSection = (id: string) => {
    setExpandedSections((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    )
  }

  // ── Status change ──
  const handleStatusChange = async (newStatus: CourseStatuses) => {
    if (!course) return
    setPublishing(true)
    try {
      const res = await api.patch(
        `/eace-learning/courses/${course.slug}/status`,
        { status: newStatus },
        { token }
      )
      if (res.success) {
        const messages: Record<string, string> = {
          [CourseStatuses.PUBLISHED]: t('coursePublished'),
          [CourseStatuses.DRAFT]: t('courseUnpublished'),
          [CourseStatuses.ARCHIVED]: t('courseArchived'),
        }
        toast.success(messages[newStatus] ?? 'Status updated')
        setCourse((prev) => (prev ? { ...prev, status: newStatus } : prev))
      } else {
        toast.error(res.message?.[0] || 'Error')
      }
    } finally {
      setPublishing(false)
    }
  }

  // ── Save course info ──
  const handleSaveCourse = async () => {
    if (!course) return
    setSavingCourse(true)
    try {
      const body: Record<string, unknown> = {}
      if (editCourse.title !== course.title) body.title = editCourse.title
      if ((editCourse.description || null) !== (course.description || null))
        body.description = editCourse.description || null
      if ((editCourse.thumbnail || null) !== (course.thumbnail || null))
        body.thumbnail = editCourse.thumbnail || null
      if (editCourse.price !== course.price) body.price = editCourse.price
      if (editCourse.level !== course.level) body.level = editCourse.level
      if (
        editCourse.categoryGlobalId &&
        editCourse.categoryGlobalId !== course.category.globalId
      )
        body.categoryGlobalId = editCourse.categoryGlobalId

      if (Object.keys(body).length === 0) {
        setShowEditCourse(false)
        return
      }

      const res = await api.patch<{ slug: string }>(
        `/eace-learning/courses/${course.slug}`,
        body,
        { token }
      )
      if (res.success) {
        toast.success(t('courseUpdated'))
        setShowEditCourse(false)
        // If slug changed, redirect
        if (res.data?.slug && res.data.slug !== course.slug) {
          router.replace(`/apps/my-courses/${res.data.slug}/manage`)
        } else {
          fetchContent()
        }
      } else {
        toast.error(res.message?.[0] || 'Error')
      }
    } finally {
      setSavingCourse(false)
    }
  }

  // ── Delete course ──
  const handleDeleteCourse = async () => {
    if (!course) return
    setDeletingCourse(true)
    try {
      const res = await api.delete(`/eace-learning/courses/${course.slug}`, {
        token,
      })
      if (res.success) {
        toast.success(t('courseDeleted'))
        router.replace(MY_COURSES_ROUTE)
      } else {
        toast.error(res.message?.[0] || 'Error')
      }
    } finally {
      setDeletingCourse(false)
      setShowDeleteCourse(false)
    }
  }

  // ── Add section ──
  const handleAddSection = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!sectionTitle.trim() || !course) return
    setAddingSection(true)
    try {
      const res = await api.post(
        '/eace-learning/sections',
        {
          title: sectionTitle,
          order: sections.length + 1,
          courseGlobalId: course.globalId,
        },
        { token }
      )
      if (res.success) {
        toast.success(t('sectionAdded'))
        setSectionTitle('')
        setShowAddSection(false)
        fetchContent()
      } else {
        toast.error(res.message?.[0] || 'Error')
      }
    } finally {
      setAddingSection(false)
    }
  }

  // ── Update section title ──
  const handleUpdateSection = async (globalId: string) => {
    if (!editSectionTitle.trim()) return
    setSavingSection(true)
    try {
      const res = await api.patch(
        `/eace-learning/sections/${globalId}`,
        { title: editSectionTitle },
        { token }
      )
      if (res.success) {
        toast.success(t('sectionUpdated'))
        setEditingSectionId(null)
        fetchContent()
      } else {
        toast.error(res.message?.[0] || 'Error')
      }
    } finally {
      setSavingSection(false)
    }
  }

  // ── Delete section ──
  const handleDeleteSection = async () => {
    if (!deleteSection) return
    setDeletingSection(true)
    try {
      const res = await api.delete(
        `/eace-learning/sections/${deleteSection.globalId}`,
        { token }
      )
      if (res.success) {
        toast.success(t('sectionDeleted'))
        setDeleteSection(null)
        fetchContent()
      } else {
        toast.error(res.message?.[0] || 'Error')
      }
    } finally {
      setDeletingSection(false)
    }
  }

  // ── Add lesson ──
  const handleAddLesson = async (
    e: React.FormEvent<HTMLFormElement>,
    sectionGlobalId: string
  ) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const title = fd.get('title') as string
    const type = fd.get('type') as string
    if (!title.trim() || !type) return

    setSavingLesson(true)
    try {
      const section = sections.find((s) => s.globalId === sectionGlobalId)
      const res = await api.post(
        '/eace-learning/lessons',
        {
          title,
          type,
          content: (fd.get('content') as string) || null,
          videoUrl: (fd.get('videoUrl') as string) || null,
          duration: Number(fd.get('duration')) || undefined,
          order: section ? section.lessons.length + 1 : 1,
          isFree: fd.get('isFree') === 'on',
          sectionGlobalId,
        },
        { token }
      )
      if (res.success) {
        toast.success(t('lessonAdded'))
        setAddingLessonFor(null)
        fetchContent()
      } else {
        toast.error(res.message?.[0] || 'Error')
      }
    } finally {
      setSavingLesson(false)
    }
  }

  // ── Update lesson ──
  const handleUpdateLesson = async (globalId: string) => {
    setSavingEditLesson(true)
    try {
      const res = await api.patch(
        `/eace-learning/lessons/${globalId}`,
        {
          title: editLessonData.title || undefined,
          content: editLessonData.content || null,
          videoUrl: editLessonData.videoUrl || null,
          duration: editLessonData.duration || undefined,
          isFree: editLessonData.isFree,
          type: editLessonData.type || undefined,
        },
        { token }
      )
      if (res.success) {
        toast.success(t('lessonUpdated'))
        setEditingLessonId(null)
        fetchContent()
      } else {
        toast.error(res.message?.[0] || 'Error')
      }
    } finally {
      setSavingEditLesson(false)
    }
  }

  // ── Delete lesson ──
  const handleDeleteLesson = async () => {
    if (!deleteLesson) return
    setDeletingLesson(true)
    try {
      const res = await api.delete(
        `/eace-learning/lessons/${deleteLesson.globalId}`,
        { token }
      )
      if (res.success) {
        toast.success(t('lessonDeleted'))
        setDeleteLesson(null)
        fetchContent()
      } else {
        toast.error(res.message?.[0] || 'Error')
      }
    } finally {
      setDeletingLesson(false)
    }
  }

  const formatDuration = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  const totalLessons = sections.reduce((s, sec) => s + sec.lessons.length, 0)
  const totalDuration = sections.reduce(
    (s, sec) => s + sec.lessons.reduce((ls, l) => ls + l.duration, 0),
    0
  )

  if (isLoading) {
    return (
      <div className="flex h-0 grow items-center justify-center bg-background">
        <Loader2 className="size-5 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!course) {
    return (
      <div className="flex h-0 grow items-center justify-center bg-background">
        <p className="text-sm text-text-tertiary">{tc('courseNotFound')}</p>
      </div>
    )
  }

  return (
    <div className="flex h-0 shrink-0 grow flex-col overflow-y-auto bg-background">
      {/* ── Header ────────────────────────────────────────── */}
      <div className="border-b border-border px-12 py-6">
        <Link
          href={MY_COURSES_ROUTE}
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-medium text-text-tertiary transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          {tc('myCourses')}
        </Link>

        <div className="flex items-start justify-between gap-6">
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex items-center gap-2">
              <span className="text-xs font-medium text-text-tertiary">
                {course.category.name}
              </span>
              <span
                className={cn(
                  'inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] leading-3 font-semibold',
                  course.status === CourseStatuses.PUBLISHED
                    ? 'bg-emerald-500/10 text-emerald-400'
                    : course.status === CourseStatuses.ARCHIVED
                      ? 'bg-zinc-500/10 text-zinc-400'
                      : 'bg-amber-500/10 text-amber-400'
                )}
              >
                <span
                  className={cn(
                    'size-1.5 rounded-full',
                    course.status === CourseStatuses.PUBLISHED
                      ? 'bg-emerald-400'
                      : course.status === CourseStatuses.ARCHIVED
                        ? 'bg-zinc-400'
                        : 'bg-amber-400'
                  )}
                />
                {tc(`status.${course.status.toLowerCase()}`)}
              </span>
            </div>
            <h1 className="mb-2 text-xl font-bold text-foreground">
              {course.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs text-text-tertiary">
              <span className="flex items-center gap-1">
                <Layers className="size-3.5" />
                {sections.length} {t('sections')}
              </span>
              <span className="flex items-center gap-1">
                <BookOpen className="size-3.5" />
                {totalLessons} {tc('lessons')}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="size-3.5" />
                {formatDuration(totalDuration)}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowEditCourse(!showEditCourse)}
            >
              <Settings className="mr-1.5 size-3.5" />
              {t('editCourseInfo')}
            </Button>

            {course.status === CourseStatuses.DRAFT && (
              <>
                <Button
                  size="sm"
                  onClick={() => handleStatusChange(CourseStatuses.PUBLISHED)}
                  disabled={publishing}
                >
                  {publishing ? (
                    <Loader2 className="mr-1.5 size-3.5 animate-spin" />
                  ) : (
                    <Globe className="mr-1.5 size-3.5" />
                  )}
                  {t('publish')}
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => setShowDeleteCourse(true)}
                >
                  <Trash2 className="mr-1.5 size-3.5" />
                  {t('deleteCourse')}
                </Button>
              </>
            )}
            {course.status === CourseStatuses.PUBLISHED && (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleStatusChange(CourseStatuses.ARCHIVED)}
                  disabled={publishing}
                >
                  {tc('status.archived')}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleStatusChange(CourseStatuses.DRAFT)}
                  disabled={publishing}
                >
                  {t('unpublish')}
                </Button>
              </>
            )}
            {course.status === CourseStatuses.ARCHIVED && (
              <>
                <Button
                  size="sm"
                  onClick={() => handleStatusChange(CourseStatuses.PUBLISHED)}
                  disabled={publishing}
                >
                  {publishing ? (
                    <Loader2 className="mr-1.5 size-3.5 animate-spin" />
                  ) : (
                    <Globe className="mr-1.5 size-3.5" />
                  )}
                  {t('publish')}
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => setShowDeleteCourse(true)}
                >
                  <Trash2 className="mr-1.5 size-3.5" />
                  {t('deleteCourse')}
                </Button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* ── Edit course info (collapsible) ───────────────── */}
      {showEditCourse && (
        <div className="border-b border-border bg-card px-12 py-6">
          <div className="mx-auto max-w-2xl space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 space-y-1">
                <Label className="text-[11px] text-text-tertiary">
                  {t('courseTitle')}
                </Label>
                <Input
                  value={editCourse.title}
                  onChange={(e) =>
                    setEditCourse((p) => ({ ...p, title: e.target.value }))
                  }
                  className="h-9 text-sm"
                />
              </div>
              <div className="col-span-2 space-y-1">
                <Label className="text-[11px] text-text-tertiary">
                  {t('courseDescription')}
                </Label>
                <Textarea
                  value={editCourse.description}
                  onChange={(e) =>
                    setEditCourse((p) => ({
                      ...p,
                      description: e.target.value,
                    }))
                  }
                  rows={3}
                  className="resize-none text-sm"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-[11px] text-text-tertiary">
                  {t('courseThumbnail')}
                </Label>
                <ThumbnailUpload
                  value={editCourse.thumbnail}
                  token={userInfo.accessToken}
                  onChange={(url) =>
                    setEditCourse((p) => ({ ...p, thumbnail: url }))
                  }
                />
              </div>
              <div className="space-y-1">
                <Label className="text-[11px] text-text-tertiary">
                  {t('coursePrice')}
                </Label>
                <Input
                  type="number"
                  min={0}
                  value={editCourse.price}
                  onChange={(e) =>
                    setEditCourse((p) => ({
                      ...p,
                      price: Number(e.target.value),
                    }))
                  }
                  className="h-9 text-sm"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-[11px] text-text-tertiary">
                  {t('courseLevel')}
                </Label>
                <Select
                  value={editCourse.level}
                  onValueChange={(v) =>
                    setEditCourse((p) => ({ ...p, level: v }))
                  }
                >
                  <SelectTrigger className="h-9 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={CourseLevels.BEGINNER}>
                      {tc('beginner')}
                    </SelectItem>
                    <SelectItem value={CourseLevels.INTERMEDIATE}>
                      {tc('intermediate')}
                    </SelectItem>
                    <SelectItem value={CourseLevels.ADVANCED}>
                      {tc('advanced')}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <Label className="text-[11px] text-text-tertiary">
                  {t('courseCategory')}
                </Label>
                <Select
                  value={editCourse.categoryGlobalId}
                  onValueChange={(v) =>
                    setEditCourse((p) => ({ ...p, categoryGlobalId: v }))
                  }
                >
                  <SelectTrigger className="h-9 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.globalId} value={cat.globalId}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowEditCourse(false)}
              >
                {t('cancel')}
              </Button>
              <Button
                size="sm"
                onClick={handleSaveCourse}
                disabled={savingCourse}
              >
                {savingCourse ? (
                  <Loader2 className="mr-1.5 size-3.5 animate-spin" />
                ) : null}
                {t('saveChanges')}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ── Content ───────────────────────────────────────── */}
      <div className="px-12 py-6">
        {/* Section header + add button */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">
            {t('manageCourse')}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 gap-1 text-xs text-muted-foreground"
            onClick={() => setShowAddSection(true)}
          >
            <Plus className="size-3.5" />
            {t('addSection')}
          </Button>
        </div>

        {/* Add section form (inline) */}
        {showAddSection && (
          <form
            onSubmit={handleAddSection}
            className="mb-4 flex items-center gap-2 rounded-lg border border-dashed border-border bg-card p-3"
          >
            <Input
              placeholder={t('sectionTitle')}
              value={sectionTitle}
              onChange={(e) => setSectionTitle(e.target.value)}
              className="h-8 flex-1 text-sm"
              autoFocus
              required
            />
            <Button
              type="submit"
              size="sm"
              className="h-8"
              disabled={addingSection}
            >
              {addingSection ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                t('addSection')
              )}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 px-2"
              onClick={() => {
                setShowAddSection(false)
                setSectionTitle('')
              }}
            >
              <X className="size-3.5" />
            </Button>
          </form>
        )}

        {/* Empty state */}
        {sections.length === 0 && !showAddSection && (
          <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border py-16">
            <Layers className="size-8 text-text-quaternary" />
            <p className="text-sm text-text-tertiary">{t('noSections')}</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAddSection(true)}
            >
              <Plus className="mr-1 size-3.5" />
              {t('addSection')}
            </Button>
          </div>
        )}

        {/* Sections */}
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleReorderSections}
        >
          <SortableContext
            items={sections.map((s) => s.globalId)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-1">
              {sections.map((section) => (
                <SortableSection
                  key={section.globalId}
                  section={section}
                  expanded={expandedSections.includes(section.globalId)}
                  isEditing={editingSectionId === section.globalId}
                  editSectionTitle={editSectionTitle}
                  savingSection={savingSection}
                  addingLessonFor={addingLessonFor}
                  savingLesson={savingLesson}
                  editingLessonId={editingLessonId}
                  editLessonData={editLessonData}
                  savingEditLesson={savingEditLesson}
                  sensors={sensors}
                  t={t}
                  tc={tc}
                  onToggle={() => toggleSection(section.globalId)}
                  onEditSection={() => {
                    setEditingSectionId(section.globalId)
                    setEditSectionTitle(section.title)
                  }}
                  onCancelEditSection={() => setEditingSectionId(null)}
                  onSaveSection={() => handleUpdateSection(section.globalId)}
                  onEditSectionTitleChange={setEditSectionTitle}
                  onDeleteSection={() => setDeleteSection(section)}
                  onAddLesson={() => setAddingLessonFor(section.globalId)}
                  onCancelAddLesson={() => setAddingLessonFor(null)}
                  onSubmitAddLesson={(e) =>
                    handleAddLesson(e, section.globalId)
                  }
                  onEditLesson={(lesson) => {
                    setEditingLessonId(lesson.globalId)
                    setEditLessonData({
                      title: lesson.title,
                      content: lesson.content ?? '',
                      videoUrl: lesson.videoUrl ?? '',
                      duration: lesson.duration,
                      isFree: lesson.isFree,
                      type: lesson.type,
                    })
                  }}
                  onCancelEditLesson={() => setEditingLessonId(null)}
                  onSaveLesson={(globalId) => handleUpdateLesson(globalId)}
                  onEditLessonDataChange={setEditLessonData}
                  onDeleteLesson={setDeleteLesson}
                  onReorderLessons={(e) =>
                    handleReorderLessons(e, section.globalId)
                  }
                  onOpenQuizBuilder={setQuizBuilderSection}
                  formatDuration={formatDuration}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>

      {/* ── Delete Section Dialog ─────────────────────────── */}
      <AlertDialog
        open={!!deleteSection}
        onOpenChange={(open) => !open && setDeleteSection(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('deleteSection')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('deleteSectionDesc', { name: deleteSection?.title ?? '' })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deletingSection}>
              {t('cancel')}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteSection}
              disabled={deletingSection}
              className="text-destructive-foreground bg-destructive hover:bg-destructive/90"
            >
              {deletingSection ? (
                <Loader2 className="mr-1.5 size-3.5 animate-spin" />
              ) : null}
              {t('delete')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* ── Delete Lesson Dialog ──────────────────────────── */}
      <AlertDialog
        open={!!deleteLesson}
        onOpenChange={(open) => !open && setDeleteLesson(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('deleteLesson')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('deleteLessonDesc', { name: deleteLesson?.title ?? '' })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deletingLesson}>
              {t('cancel')}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteLesson}
              disabled={deletingLesson}
              className="text-destructive-foreground bg-destructive hover:bg-destructive/90"
            >
              {deletingLesson ? (
                <Loader2 className="mr-1.5 size-3.5 animate-spin" />
              ) : null}
              {t('delete')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* ── Delete Course Dialog ──────────────────────────── */}
      <AlertDialog open={showDeleteCourse} onOpenChange={setShowDeleteCourse}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('deleteCourse')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('deleteCourseDesc', { name: course?.title ?? '' })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deletingCourse}>
              {t('cancel')}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteCourse}
              disabled={deletingCourse}
              className="text-destructive-foreground bg-destructive hover:bg-destructive/90"
            >
              {deletingCourse ? (
                <Loader2 className="mr-1.5 size-3.5 animate-spin" />
              ) : null}
              {t('delete')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Quiz Builder Dialog */}
      <QuizBuilderDialog
        open={!!quizBuilderSection}
        onOpenChange={(open) => !open && setQuizBuilderSection(null)}
        sectionGlobalId={quizBuilderSection ?? ''}
        token={token}
        onCreated={() => fetchContent()}
      />
    </div>
  )
}
