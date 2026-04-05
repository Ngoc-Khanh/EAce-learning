'use client'

import { api } from '@/src/lib/services/api'
import { Button } from '@workspace/ui/components/button'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@workspace/ui/components/dialog'
import { Input } from '@workspace/ui/components/input'
import { Label } from '@workspace/ui/components/label'
import { Checkbox } from '@workspace/ui/components/checkbox'
import { Loader2, Plus, Trash2 } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { toast } from 'sonner'

interface Answer {
  content: string
  isCorrect: boolean
}

interface Question {
  content: string
  type: 'SINGLE_CHOICE' | 'MULTIPLE_CHOICE'
  answers: Answer[]
}

interface QuizBuilderDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  sectionGlobalId: string
  token: string
  onCreated: () => void
}

export function QuizBuilderDialog({
  open,
  onOpenChange,
  sectionGlobalId,
  token,
  onCreated,
}: QuizBuilderDialogProps) {
  const t = useTranslations('courses')

  const [title, setTitle] = useState('')
  const [passingScore, setPassingScore] = useState(70)
  const [timeLimit, setTimeLimit] = useState<number | ''>('')
  const [questions, setQuestions] = useState<Question[]>([
    {
      content: '',
      type: 'SINGLE_CHOICE',
      answers: [
        { content: '', isCorrect: true },
        { content: '', isCorrect: false },
      ],
    },
  ])
  const [saving, setSaving] = useState(false)

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        content: '',
        type: 'SINGLE_CHOICE',
        answers: [
          { content: '', isCorrect: true },
          { content: '', isCorrect: false },
        ],
      },
    ])
  }

  const removeQuestion = (qi: number) => {
    if (questions.length <= 1) return
    setQuestions(questions.filter((_, i) => i !== qi))
  }

  const updateQuestion = (qi: number, field: keyof Question, value: string) => {
    const updated = [...questions]
    updated[qi] = { ...updated[qi], [field]: value } as Question
    setQuestions(updated)
  }

  const addAnswer = (qi: number) => {
    const updated = questions.map((q, i) =>
      i === qi ? { ...q, answers: [...q.answers, { content: '', isCorrect: false }] } : q
    )
    setQuestions(updated)
  }

  const removeAnswer = (qi: number, ai: number) => {
    const q = questions[qi]
    if (!q || q.answers.length <= 2) return
    const updated = questions.map((item, i) =>
      i === qi ? { ...item, answers: item.answers.filter((_, j) => j !== ai) } : item
    )
    setQuestions(updated)
  }

  const updateAnswer = (qi: number, ai: number, field: keyof Answer, value: unknown) => {
    const updated = questions.map((q, i) =>
      i === qi
        ? {
            ...q,
            answers: q.answers.map((a, j) =>
              j === ai ? { ...a, [field]: value } : a
            ),
          }
        : q
    )
    setQuestions(updated)
  }

  const handleSubmit = async () => {
    if (!title.trim()) {
      toast.error(t('quizTitleRequired', { defaultValue: 'Quiz title is required' }))
      return
    }
    if (questions.some((q) => !q.content.trim())) {
      toast.error(t('questionContentRequired', { defaultValue: 'All questions must have content' }))
      return
    }
    if (questions.some((q) => q.answers.some((a) => !a.content.trim()))) {
      toast.error(t('answerContentRequired', { defaultValue: 'All answers must have content' }))
      return
    }
    if (questions.some((q) => !q.answers.some((a) => a.isCorrect))) {
      toast.error(t('needCorrectAnswer', { defaultValue: 'Each question must have at least one correct answer' }))
      return
    }

    setSaving(true)
    try {
      const res = await api.post(
        '/eace-learning/quizzes',
        {
          sectionGlobalId,
          title,
          passingScore,
          timeLimit: timeLimit || null,
          questions,
        },
        { token }
      )
      if (res.success) {
        toast.success(t('quizCreated', { defaultValue: 'Quiz created successfully' }))
        onCreated()
        onOpenChange(false)
        // Reset form
        setTitle('')
        setPassingScore(70)
        setTimeLimit('')
        setQuestions([
          {
            content: '',
            type: 'SINGLE_CHOICE',
            answers: [
              { content: '', isCorrect: true },
              { content: '', isCorrect: false },
            ],
          },
        ])
      } else {
        toast.error(res.message?.[0] || 'Failed to create quiz')
      }
    } catch {
      toast.error('Failed to create quiz')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{t('createQuiz', { defaultValue: 'Create Quiz' })}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          {/* Quiz info */}
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2 space-y-1">
              <Label className="text-xs">{t('quizTitle', { defaultValue: 'Quiz Title' })}</Label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t('quizTitlePlaceholder', { defaultValue: 'e.g. Chapter 1 Review' })}
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">{t('passingScore', { defaultValue: 'Passing Score (%)' })}</Label>
              <Input
                type="number"
                min={0}
                max={100}
                value={passingScore}
                onChange={(e) => setPassingScore(+e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">{t('timeLimitMin', { defaultValue: 'Time Limit (minutes)' })}</Label>
              <Input
                type="number"
                min={0}
                value={timeLimit}
                onChange={(e) => setTimeLimit(e.target.value ? +e.target.value : '')}
                placeholder={t('noLimit', { defaultValue: 'No limit' })}
              />
            </div>
          </div>

          {/* Questions */}
          <div className="space-y-4">
            {questions.map((q, qi) => (
              <div key={qi} className="rounded-lg border p-3 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-muted-foreground">
                    {t('questionN', { defaultValue: 'Question {n}', n: qi + 1 })}
                  </span>
                  {questions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeQuestion(qi)}
                      className="text-destructive hover:text-destructive/80"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  )}
                </div>
                <Input
                  value={q.content}
                  onChange={(e) => updateQuestion(qi, 'content', e.target.value)}
                  placeholder={t('questionPlaceholder', { defaultValue: 'Enter question...' })}
                  className="text-sm"
                />

                {/* Answers */}
                <div className="space-y-2 pl-2">
                  {q.answers.map((a, ai) => (
                    <div key={ai} className="flex items-center gap-2">
                      <Checkbox
                        checked={a.isCorrect}
                        onCheckedChange={(checked) =>
                          updateAnswer(qi, ai, 'isCorrect', !!checked)
                        }
                      />
                      <Input
                        value={a.content}
                        onChange={(e) =>
                          updateAnswer(qi, ai, 'content', e.target.value)
                        }
                        placeholder={t('answerPlaceholder', { defaultValue: 'Answer option...' })}
                        className="h-8 text-sm"
                      />
                      {q.answers.length > 2 && (
                        <button
                          type="button"
                          onClick={() => removeAnswer(qi, ai)}
                          className="shrink-0 text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="size-3" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => addAnswer(qi)}
                    className="flex items-center gap-1 text-xs text-primary hover:underline"
                  >
                    <Plus className="size-3" />
                    {t('addAnswer', { defaultValue: 'Add answer' })}
                  </button>
                </div>
              </div>
            ))}

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addQuestion}
              className="w-full"
            >
              <Plus className="mr-1 size-3.5" />
              {t('addQuestion', { defaultValue: 'Add Question' })}
            </Button>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {t('cancel', { defaultValue: 'Cancel' })}
          </Button>
          <Button onClick={handleSubmit} disabled={saving}>
            {saving && <Loader2 className="mr-2 size-4 animate-spin" />}
            {t('createQuiz', { defaultValue: 'Create Quiz' })}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
