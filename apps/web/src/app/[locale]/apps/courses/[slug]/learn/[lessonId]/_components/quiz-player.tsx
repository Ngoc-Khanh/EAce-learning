'use client'

import { cn } from '@workspace/ui/lib/utils'
import {
  AlertCircle,
  CheckCircle2,
  Circle,
  Clock,
  HelpCircle,
  Loader2,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { api } from '@/src/lib/services/api'
import { toast } from 'sonner'
import { useTranslations } from 'next-intl'

interface Answer {
  globalId: string
  content: string
  order: number
}

interface Question {
  globalId: string
  content: string
  type: string
  order: number
  answers: Answer[]
}

interface Quiz {
  globalId: string
  title: string
  passingScore: number
  timeLimit: number | null
  questions: Question[]
}

interface QuestionResult {
  questionGlobalId: string
  content: string
  type: string
  correct: boolean
  selectedAnswerGlobalIds: string[]
  correctAnswerGlobalIds: string[]
}

interface AttemptResult {
  globalId: string
  score: number
  passed: boolean
  totalQuestions: number
  correctCount: number
  results: QuestionResult[]
}

type Phase = 'loading' | 'start' | 'playing' | 'submitting' | 'result'

export function QuizPlayer({
  quizGlobalId,
  token,
}: {
  quizGlobalId: string
  token?: string
}) {
  const t = useTranslations('quiz')
  const [phase, setPhase] = useState<Phase>('loading')
  const [quiz, setQuiz] = useState<Quiz | null>(null)
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<string, string[]>
  >({})
  const [result, setResult] = useState<AttemptResult | null>(null)
  const [timeLeft, setTimeLeft] = useState<number | null>(null)
  const [currentQ, setCurrentQ] = useState(0)

  // Fetch quiz
  useEffect(() => {
    const fetchQuiz = async () => {
      const res = await api.get<Quiz>(
        `/eace-learning/quizzes/${quizGlobalId}`
      )
      if (res.success && res.data) {
        setQuiz(res.data)
        setPhase('start')
      } else {
        toast.error(t('failedToLoad'))
      }
    }
    fetchQuiz()
  }, [quizGlobalId])

  // Timer
  useEffect(() => {
    if (phase !== 'playing' || timeLeft === null) return
    if (timeLeft <= 0) {
      handleSubmit()
      return
    }
    const timer = setTimeout(() => setTimeLeft((t) => (t ?? 1) - 1), 1000)
    return () => clearTimeout(timer)
  }, [phase, timeLeft])

  const handleStart = () => {
    setPhase('playing')
    setSelectedAnswers({})
    setCurrentQ(0)
    setResult(null)
    if (quiz?.timeLimit) setTimeLeft(quiz.timeLimit)
  }

  const toggleAnswer = (questionGlobalId: string, answerGlobalId: string, type: string) => {
    setSelectedAnswers((prev) => {
      const current = prev[questionGlobalId] ?? []
      if (type === 'SINGLE_CHOICE') {
        return { ...prev, [questionGlobalId]: [answerGlobalId] }
      }
      // MULTIPLE_CHOICE
      return {
        ...prev,
        [questionGlobalId]: current.includes(answerGlobalId)
          ? current.filter((id) => id !== answerGlobalId)
          : [...current, answerGlobalId],
      }
    })
  }

  const handleSubmit = useCallback(async () => {
    if (!quiz || !token) return
    setPhase('submitting')

    const answers = quiz.questions.map((q) => ({
      questionGlobalId: q.globalId,
      answerGlobalIds: selectedAnswers[q.globalId] ?? [],
    }))

    const res = await api.post<AttemptResult>(
      `/eace-learning/quizzes/${quiz.globalId}/attempts`,
      { answers },
      { token }
    )

    if (res.success && res.data) {
      setResult(res.data)
      setPhase('result')
      setTimeLeft(null)
    } else {
      toast.error(t('failedToSubmit'))
      setPhase('playing')
    }
  }, [quiz, token, selectedAnswers])

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  const answeredCount = useMemo(
    () =>
      quiz
        ? quiz.questions.filter((q) => (selectedAnswers[q.globalId] ?? []).length > 0)
            .length
        : 0,
    [quiz, selectedAnswers]
  )

  if (phase === 'loading' || !quiz) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  // ── Start screen ──
  if (phase === 'start') {
    return (
      <div className="mx-auto max-w-lg py-10 text-center">
        <div className="mb-4 flex justify-center">
          <div className="flex size-16 items-center justify-center rounded-2xl bg-amber-500/10">
            <HelpCircle className="size-8 text-amber-500" />
          </div>
        </div>
        <h2 className="text-lg font-bold text-foreground">{quiz.title}</h2>
        <div className="mt-3 flex justify-center gap-4 text-xs text-text-tertiary">
          <span>{t('questions', { count: quiz.questions.length })}</span>
          <span>{t('passingScore', { score: quiz.passingScore })}</span>
          {quiz.timeLimit && (
            <span className="flex items-center gap-1">
              <Clock className="size-3" />
              {formatTime(quiz.timeLimit)}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleStart}
          disabled={!token}
          className="mt-6 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
        >
          {token ? t('startQuiz') : t('loginToTakeQuiz')}
        </button>
      </div>
    )
  }

  // ── Result screen ──
  if (phase === 'result' && result) {
    return (
      <div className="mx-auto max-w-2xl py-6">
        {/* Score card */}
        <div
          className={cn(
            'mb-6 rounded-xl border p-6 text-center',
            result.passed
              ? 'border-emerald-500/30 bg-emerald-500/5'
              : 'border-red-500/30 bg-red-500/5'
          )}
        >
          <div className="mb-2 flex justify-center">
            {result.passed ? (
              <Trophy className="size-10 text-emerald-500" />
            ) : (
              <AlertCircle className="size-10 text-red-500" />
            )}
          </div>
          <div className="text-3xl font-bold text-foreground">
            {result.score}%
          </div>
          <div className="mt-1 text-sm text-text-tertiary">
            {t('correct', { correct: result.correctCount, total: result.totalQuestions })}
          </div>
          <div
            className={cn(
              'mt-2 text-sm font-medium',
              result.passed ? 'text-emerald-500' : 'text-red-500'
            )}
          >
            {result.passed ? t('passed') : t('notPassed')}
          </div>
        </div>

        {/* Question results */}
        <div className="space-y-4">
          {result.results.map((qr, i) => {
            const question = quiz.questions.find(
              (q) => q.globalId === qr.questionGlobalId
            )
            return (
              <div
                key={qr.questionGlobalId}
                className="rounded-lg border border-border bg-card p-4"
              >
                <div className="mb-2 flex items-start gap-2">
                  {qr.correct ? (
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                  ) : (
                    <XCircle className="mt-0.5 size-4 shrink-0 text-red-500" />
                  )}
                  <span className="text-sm font-medium text-foreground">
                    {i + 1}. {qr.content}
                  </span>
                </div>
                <div className="ml-6 space-y-1">
                  {question?.answers.map((a) => {
                    const isSelected = qr.selectedAnswerGlobalIds.includes(
                      a.globalId
                    )
                    const isCorrect = qr.correctAnswerGlobalIds.includes(
                      a.globalId
                    )
                    return (
                      <div
                        key={a.globalId}
                        className={cn(
                          'flex items-center gap-2 rounded-md px-2 py-1 text-xs',
                          isCorrect && 'bg-emerald-500/10 text-emerald-600',
                          isSelected &&
                            !isCorrect &&
                            'bg-red-500/10 text-red-600',
                          !isSelected && !isCorrect && 'text-text-tertiary'
                        )}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="size-3" />
                        ) : isSelected ? (
                          <XCircle className="size-3" />
                        ) : (
                          <Circle className="size-3" />
                        )}
                        {a.content}
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* Retry */}
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={handleStart}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-border-hover hover:text-foreground"
          >
            <RotateCcw className="size-4" />
            {t('tryAgain')}
          </button>
        </div>
      </div>
    )
  }

  // ── Playing screen ──
  const question = quiz.questions[currentQ]
  if (!question) return null
  const selected = selectedAnswers[question.globalId] ?? []

  return (
    <div className="mx-auto max-w-2xl py-6">
      {/* Header: timer + progress */}
      <div className="mb-6 flex items-center justify-between">
        <span className="text-xs font-medium text-text-tertiary">
          {t('questionProgress', { current: currentQ + 1, total: quiz.questions.length })}
        </span>
        <div className="flex items-center gap-3">
          <span className="text-xs text-text-quaternary">
            {t('answered', { answered: answeredCount, total: quiz.questions.length })}
          </span>
          {timeLeft !== null && (
            <span
              className={cn(
                'flex items-center gap-1 rounded-md px-2 py-1 text-xs font-mono font-medium',
                timeLeft <= 60
                  ? 'bg-red-500/10 text-red-500'
                  : 'bg-secondary text-text-tertiary'
              )}
            >
              <Clock className="size-3" />
              {formatTime(timeLeft)}
            </span>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-6 h-1 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{
            width: `${((currentQ + 1) / quiz.questions.length) * 100}%`,
          }}
        />
      </div>

      {/* Question */}
      <div className="mb-6">
        <div className="mb-1 text-[10px] font-medium uppercase tracking-wider text-text-quaternary">
          {question.type === 'SINGLE_CHOICE'
            ? t('singleChoice')
            : t('multipleChoice')}
        </div>
        <h3 className="text-base font-semibold text-foreground">
          {question.content}
        </h3>
      </div>

      {/* Answers */}
      <div className="space-y-2">
        {question.answers.map((answer) => {
          const isSelected = selected.includes(answer.globalId)
          return (
            <button
              key={answer.globalId}
              type="button"
              onClick={() =>
                toggleAnswer(question.globalId, answer.globalId, question.type)
              }
              className={cn(
                'flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-all',
                isSelected
                  ? 'border-primary bg-primary/5 text-foreground'
                  : 'border-border bg-card text-muted-foreground hover:border-border-hover hover:text-foreground'
              )}
            >
              <div
                className={cn(
                  'flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
                  isSelected
                    ? 'border-primary bg-primary'
                    : 'border-text-quaternary'
                )}
              >
                {isSelected && (
                  <div className="size-2 rounded-full bg-white" />
                )}
              </div>
              {answer.content}
            </button>
          )
        })}
      </div>

      {/* Navigation */}
      <div className="mt-6 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setCurrentQ((q) => Math.max(0, q - 1))}
          disabled={currentQ === 0}
          className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-border-hover hover:text-foreground disabled:opacity-30"
        >
          {t('previous')}
        </button>

        {currentQ < quiz.questions.length - 1 ? (
          <button
            type="button"
            onClick={() =>
              setCurrentQ((q) => Math.min(quiz.questions.length - 1, q + 1))
            }
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t('next')}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={phase === 'submitting'}
            className="rounded-lg bg-primary px-6 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
          >
            {phase === 'submitting' ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              t('submit')
            )}
          </button>
        )}
      </div>

      {/* Question dots */}
      <div className="mt-4 flex flex-wrap justify-center gap-1.5">
        {quiz.questions.map((q, i) => {
          const hasAnswer = (selectedAnswers[q.globalId] ?? []).length > 0
          return (
            <button
              key={q.globalId}
              type="button"
              onClick={() => setCurrentQ(i)}
              className={cn(
                'size-7 rounded-md text-[10px] font-medium transition-colors',
                i === currentQ
                  ? 'bg-primary text-primary-foreground'
                  : hasAnswer
                    ? 'bg-emerald-500/20 text-emerald-600'
                    : 'bg-secondary text-text-quaternary hover:bg-accent'
              )}
            >
              {i + 1}
            </button>
          )
        })}
      </div>
    </div>
  )
}
