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
import { Textarea } from '@workspace/ui/components/textarea'
import { cn } from '@workspace/ui/lib/utils'
import {
  BookOpen,
  FileText,
  GripVertical,
  HelpCircle,
  Loader2,
  Pencil,
  Play,
  Trash2,
} from 'lucide-react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { type Lesson, lessonTypeColor, lessonTypeIcon } from './types'

interface SortableLessonItemProps {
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
  onEditDataChange: (d: { title: string; content: string; videoUrl: string; duration: number; isFree: boolean; type: string }) => void
  onDelete: () => void
  formatDuration: (s: number) => string
}

export function SortableLessonItem({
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
}: SortableLessonItemProps) {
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
