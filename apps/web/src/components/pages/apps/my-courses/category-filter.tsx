'use client'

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

type Category = {
  globalId: string
  name: string
  slug: string
}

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
            'flex h-8 items-center gap-1.5 rounded-lg border border-transparent bg-[#2A2A2E] px-2.5 text-[13px] font-medium text-[#9B9BA0] outline-none transition-colors hover:border-[#3A3A3E]',
            value.length > 0 && 'border-[#3A3A3E] text-[#E0E0E3]',
          )}
        >
          <Tag className="size-3.5" />
          {value.length === 0 ? (
            <span>Tất cả danh mục</span>
          ) : value.length === 1 ? (
            <span className="max-w-24 truncate">{selectedNames[0]}</span>
          ) : (
            <>
              <span className="max-w-16 truncate">{selectedNames[0]}</span>
              <span className="rounded bg-white/10 px-1 py-0.5 text-[10px] leading-3">
                +{value.length - 1}
              </span>
            </>
          )}
          {value.length > 0 ? (
            <X
              className="size-3.5 text-[#6B6B76] hover:text-[#9B9BA0]"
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
        <DropdownMenuLabel>Danh mục</DropdownMenuLabel>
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
            Không có danh mục
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default CategoryFilter
