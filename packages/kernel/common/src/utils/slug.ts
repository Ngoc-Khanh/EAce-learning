import { randomUUID } from 'crypto'
import slugify from 'slugify'

export function generateSlug(text: string): string {
  const normalized = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  const slug = slugify(normalized, {
    lower: true,
    strict: true,
    locale: 'vi',
  })
  const suffix = randomUUID().slice(0, 8)
  return `${slug}-${suffix}`
}
