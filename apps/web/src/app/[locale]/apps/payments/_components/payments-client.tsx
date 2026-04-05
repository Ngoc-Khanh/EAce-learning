'use client'

import { useAppContext } from '@/src/components/layouts/apps/providers/app-context'
import { COURSE_DETAIL_ROUTE } from '@/src/lib/consts/routes'
import { Link } from '@/src/lib/i18n'
import { api } from '@/src/lib/services/api'
import { Skeleton } from '@workspace/ui/components/skeleton'
import { Badge } from '@workspace/ui/components/badge'
import {
  BookOpen,
  Calendar,
  CreditCard,
  Receipt,
} from 'lucide-react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'

interface Payment {
  globalId: string
  amount: number
  method: string
  status: string
  transactionId: string
  paidAt: string | null
  createdAt: string
  course: {
    globalId: string
    title: string
    slug: string
    thumbnail: string | null
  }
}

const methodLabels: Record<string, string> = {
  CREDIT_CARD: 'Credit Card',
  BANK_TRANSFER: 'Bank Transfer',
  E_WALLET: 'E-Wallet',
}

const methodIcons: Record<string, string> = {
  CREDIT_CARD: '💳',
  BANK_TRANSFER: '🏦',
  E_WALLET: '📱',
}

const statusColors: Record<string, string> = {
  COMPLETED: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  PENDING: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  FAILED: 'bg-red-500/10 text-red-500 border-red-500/20',
  REFUNDED: 'bg-zinc-500/10 text-zinc-500 border-zinc-500/20',
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(price)
}

export function PaymentsClient() {
  const t = useTranslations('courses')
  const { userInfo } = useAppContext()
  const [payments, setPayments] = useState<Payment[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    api
      .get<{ payments: Payment[] }>('/eace-learning/payments/me', {
        token: userInfo.accessToken,
      })
      .then((res) => {
        if (res.success && res.data) setPayments(res.data.payments)
      })
      .finally(() => setIsLoading(false))
  }, [userInfo.accessToken])

  if (isLoading) {
    return (
      <div className="space-y-3 p-8">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-20 w-full rounded-xl" />
        ))}
      </div>
    )
  }

  return (
    <div className="flex h-0 shrink-0 grow flex-col overflow-y-auto bg-background">
      <div className="border-b border-border px-8 py-6">
        <h1 className="flex items-center gap-2 text-xl font-bold text-foreground">
          <Receipt className="size-5" />
          {t('paymentHistory', { defaultValue: 'Payment History' })}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {t('paymentHistoryDesc', {
            defaultValue: 'View all your course payment transactions.',
          })}
        </p>
      </div>

      <div className="p-8">
        {payments.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed py-16">
            <CreditCard className="size-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              {t('noPayments', {
                defaultValue: 'No payment transactions yet.',
              })}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {payments.map((payment) => (
              <div
                key={payment.globalId}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:bg-accent/50"
              >
                {/* Course thumbnail */}
                <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-secondary">
                  {payment.course.thumbnail ? (
                    <Image
                      src={payment.course.thumbnail}
                      alt={payment.course.title}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  ) : (
                    <BookOpen className="size-5 text-muted-foreground" />
                  )}
                </div>

                {/* Details */}
                <div className="min-w-0 flex-1">
                  <Link
                    href={COURSE_DETAIL_ROUTE(payment.course.slug)}
                    className="text-sm font-semibold text-foreground hover:underline"
                  >
                    {payment.course.title}
                  </Link>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="size-3" />
                      {new Date(payment.createdAt).toLocaleDateString('vi-VN')}
                    </span>
                    <span className="flex items-center gap-1">
                      {methodIcons[payment.method] ?? '💳'}{' '}
                      {methodLabels[payment.method] ?? payment.method}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground/60">
                      {payment.transactionId}
                    </span>
                  </div>
                </div>

                {/* Amount + status */}
                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <span className="text-sm font-bold text-primary">
                    {formatPrice(payment.amount)}
                  </span>
                  <Badge
                    variant="outline"
                    className={
                      statusColors[payment.status] ?? statusColors.PENDING
                    }
                  >
                    {payment.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
