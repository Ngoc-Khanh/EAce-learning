'use client'

import { api } from '@/src/lib/services/api'
import type { IAdminDashboardResponseDto } from '@/src/types/models'
import { cn } from '@workspace/ui/lib/utils'
import { ClipboardList, FolderTree, ShieldCheck, Users } from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { AdminUsersContent } from '../../admin/users/_components/admin-users-content'
import { ActivityLog } from './activity-log'
import { AdminCategoriesContent } from './admin-categories-content'

type Tab = 'users' | 'categories' | 'activity'

export function AdminPanel() {
  const t = useTranslations('dashboard')
  const [activeTab, setActiveTab] = useState<Tab>('users')
  const { data: session } = useSession()
  const token = session?.user?.accessToken

  const [adminData, setAdminData] =
    useState<IAdminDashboardResponseDto | null>(null)

  useEffect(() => {
    if (!token || activeTab !== 'activity') return
    if (adminData) return
    api
      .get<IAdminDashboardResponseDto>('/eace-learning/dashboard/admin', {
        token,
      })
      .then((res) => {
        if (res.success && res.data) setAdminData(res.data)
      })
  }, [token, activeTab, adminData])

  const tabs = [
    { key: 'users' as const, label: t('userManagement'), icon: Users },
    {
      key: 'categories' as const,
      label: t('categoryManagement'),
      icon: FolderTree,
    },
    {
      key: 'activity' as const,
      label: t('activityLog'),
      icon: ClipboardList,
    },
  ]

  return (
    <div className="px-6 py-6 lg:px-12">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
            <ShieldCheck className="size-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">
              {t('admin', { defaultValue: 'Admin' })}
            </h1>
            <p className="mt-0.5 text-xs text-text-tertiary">
              {t('adminDesc', {
                defaultValue:
                  'Manage users, categories and system settings',
              })}
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex gap-1 rounded-xl border border-border bg-secondary/50 p-1">
        {tabs.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => setActiveTab(key)}
            className={cn(
              'flex h-9 flex-1 items-center justify-center gap-2 rounded-lg text-sm font-medium transition-all sm:flex-none sm:px-5',
              activeTab === key
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <Icon className="size-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === 'users' && <AdminUsersContent embedded />}
      {activeTab === 'categories' && <AdminCategoriesContent />}
      {activeTab === 'activity' && adminData && (
        <ActivityLog data={adminData} />
      )}
    </div>
  )
}
