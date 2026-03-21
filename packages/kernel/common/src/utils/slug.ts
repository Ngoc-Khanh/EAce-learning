import { randomUUID } from 'crypto'
import slugify from 'slugify'

export function generateSlug(text: string): string {
  const slug = slugify(text, {
    lower: true,
    strict: true,
    locale: 'vi',
  })
  const suffix = randomUUID().slice(0, 8)
  return `${slug}-${suffix}`
}
