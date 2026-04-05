'use client'

import { LessonTypes } from '@/src/types/models'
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
import {
  Check,
  ChevronDown,
  ChevronRight,
  FileText,
  GripVertical,
  HelpCircle,
  Loader2,
  Pencil,
  Play,
  Plus,
  Trash2,
  X,
} from 'lucide-react'
import {
  closestCenter,
  DndContext,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useState } from 'react'
import { type Lesson, type Section } from './types'
import { SortableLessonItem } from './sortable-lesson-item'

interface SortableSectionProps {
  section: Section
  expanded: boolean
  isEditing: boolean
  editSectionTitle: string
  savingSection: boolean
  addingLessonFor: string | null
  savingLesson: boolean
  editingLessonId: string | null
  editLessonData: {
    title: string
    content: string
    videoUrl: string
    duration: number
    isFree: boolean
    type: string
  }
  savingEditLesson: boolean
  sensors: ReturnType<typeof import('@dnd-kit/core').useSensors>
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
  onEditLessonDataChange: (d: { title: string; content: string; videoUrl: string; duration: number; isFree: boolean; type: string }) => void
  onDeleteLesson: (lesson: Lesson) => void
  onReorderLessons: (e: DragEndEvent) => void
  onOpenQuizBuilder: (sectionGlobalId: string) => void
  formatDuration: (s: number) => string
}

export function SortableSection({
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
}: SortableSectionProps) {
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
