'use client'

import type { Category } from '@/src/types/models'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@workspace/ui/components/dropdown-menu'
import { cn } from '@workspace/ui/lib/utils'
import { ChevronDown, Tag, X } from 'lucide-react'
import { useTranslations } from 'next-intl'

type CategoryFilterProps = {
  value: string[]
  onChange: (value: string[]) => void
  categories: Category[]
}

const CategoryFilter = ({
  value,
  onChange,
  categories,
}: CategoryFilterProps) => {
  const t = useTranslations('courses')

  const toggle = (slug: string, checked: boolean) => {
    onChange(checked ? [...value, slug] : value.filter((v) => v !== slug))
  }

  const selectedNames = categories
    .filter((c) => value.includes(c.slug))
    .map((c) => c.name)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={cn(
            'flex h-8 items-center gap-1.5 rounded-lg border border-transparent bg-input px-2.5 text-[13px] font-medium text-muted-foreground transition-colors outline-none hover:border-border-hover',
            value.length > 0 && 'border-border-hover text-foreground'
          )}
        >
          <Tag className="size-3.5" />
          {value.length === 0 ? (
            <span>{t('allCategories')}</span>
          ) : value.length === 1 ? (
            <span className="max-w-24 truncate">{selectedNames[0]}</span>
          ) : (
            <>
              <span className="max-w-16 truncate">{selectedNames[0]}</span>
              <span className="rounded bg-secondary px-1 py-0.5 text-[10px] leading-3">
                +{value.length - 1}
              </span>
            </>
          )}
          {value.length > 0 ? (
            <X
              className="size-3.5 text-text-tertiary hover:text-muted-foreground"
              onClick={(e) => {
                e.stopPropagation()
                onChange([])
              }}
            />
          ) : (
            <ChevronDown className="size-3.5" />
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-44" align="end">
        <DropdownMenuLabel>{t('category')}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {categories.map((cat) => (
          <DropdownMenuCheckboxItem
            key={cat.globalId}
            checked={value.includes(cat.slug)}
            onCheckedChange={(checked) => toggle(cat.slug, !!checked)}
            onSelect={(e) => e.preventDefault()}
          >
            {cat.name}
          </DropdownMenuCheckboxItem>
        ))}
        {categories.length === 0 && (
          <div className="px-2 py-3 text-center text-[13px] text-muted-foreground">
            {t('noCategories', { defaultValue: 'No categories' })}
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default CategoryFilter
