'use client'

import { Button } from '@workspace/ui/components/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@workspace/ui/components/dropdown-menu'
import { Languages } from 'lucide-react'

type LocaleSelectProps = {
  items: Array<{ value: string; name: string }>
  value?: string
  onChange?: (value: string) => void
}

const flagEmoji: Record<string, string> = {
  vi: '🇻🇳',
  en: '🇺🇸',
}

export function LocaleSelect({ items, value, onChange }: LocaleSelectProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Languages className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-44">
        <DropdownMenuLabel>Language</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={value} onValueChange={onChange}>
          {items.map((item) => (
            <DropdownMenuRadioItem key={item.value} value={item.value}>
              <span className="mr-1">{flagEmoji[item.value]}</span>
              {item.name}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
