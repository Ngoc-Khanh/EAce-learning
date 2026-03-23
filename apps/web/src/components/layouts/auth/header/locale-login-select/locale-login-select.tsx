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

type LocaleLoginSelectProps = {
  items: Array<{ value: string; name: string }>
  value?: string
  onChange?: (value: string) => void
}

const flagEmoji: Record<string, string> = {
  vi: '🇻🇳',
  en: '🇺🇸',
}

export function LocaleLoginSelect({
  items,
  value,
  onChange,
}: LocaleLoginSelectProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="h-8 gap-1.5 rounded-lg px-2.5 text-sm font-medium"
        >
          <Languages className="size-4" />
          {items.find((i) => i.value === value)?.name}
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
