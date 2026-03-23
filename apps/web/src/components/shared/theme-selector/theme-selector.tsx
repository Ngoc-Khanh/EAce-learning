'use client'

import { Button } from '@workspace/ui/components/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@workspace/ui/components/popover'
import { Check, Computer, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

export type Theme = 'light' | 'dark' | 'system'

const themes: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Computer },
]

export const ThemeSelector = () => {
  const { theme, setTheme } = useTheme()

  const currentIcon = () => {
    switch (theme) {
      case 'light':
        return <Sun className="size-4" />
      case 'dark':
        return <Moon className="size-4" />
      default:
        return <Computer className="size-4" />
    }
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="size-8">
          {currentIcon()}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-36 p-1">
        {themes.map(({ value, label, icon: Icon }) => (
          <Button
            key={value}
            variant={theme === value ? 'secondary' : 'ghost'}
            size="sm"
            className="w-full justify-start gap-2"
            onClick={() => setTheme(value)}
          >
            <Icon className="size-4 text-muted-foreground" />
            <span className="flex-1 text-left">{label}</span>
            {theme === value && <Check className="size-4 text-primary" />}
          </Button>
        ))}
      </PopoverContent>
    </Popover>
  )
}
