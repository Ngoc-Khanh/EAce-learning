'use client'

import { api } from '@/src/lib/services/api'
import { cn } from '@workspace/ui/lib/utils'
import { ImagePlus, Loader2, Trash2 } from 'lucide-react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { useCallback, useRef, useState } from 'react'
import { toast } from 'sonner'

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

interface ThumbnailUploadProps {
  value: string
  token: string
  onChange: (url: string) => void
  className?: string
}

export function ThumbnailUpload({
  value,
  token,
  onChange,
  className,
}: ThumbnailUploadProps) {
  const t = useTranslations('courses')
  const inputRef = useRef<HTMLInputElement>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)

  const displayUrl = preview || value || null

  const handleFileChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (!file) return

      if (!ACCEPTED_TYPES.includes(file.type)) {
        toast.error(t('invalidImageType', { defaultValue: 'Only JPEG, PNG, WebP and GIF are accepted' }))
        return
      }

      // Show preview immediately
      const previewUrl = URL.createObjectURL(file)
      setPreview(previewUrl)
      setIsUploading(true)

      try {
        const formData = new FormData()
        formData.append('file', file)

        const res = await api.upload<{ url: string }>(
          '/eace-learning/upload',
          formData,
          { token },
        )

        if (res.success && res.data) {
          URL.revokeObjectURL(previewUrl)
          setPreview(null)
          onChange(res.data.url)
          toast.success(t('thumbnailUploaded', { defaultValue: 'Thumbnail uploaded' }))
        } else {
          URL.revokeObjectURL(previewUrl)
          setPreview(null)
          toast.error(res.message?.[0] ?? t('uploadError', { defaultValue: 'Upload failed' }))
        }
      } catch {
        URL.revokeObjectURL(previewUrl)
        setPreview(null)
        toast.error(t('uploadError', { defaultValue: 'Upload failed' }))
      } finally {
        setIsUploading(false)
        // Reset input so re-selecting the same file triggers onChange
        if (inputRef.current) inputRef.current.value = ''
      }
    },
    [token, onChange, t],
  )

  const handleRemove = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      if (preview) {
        URL.revokeObjectURL(preview)
        setPreview(null)
      }
      onChange('')
    },
    [preview, onChange],
  )

  return (
    <div className={cn('space-y-1.5', className)}>
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_TYPES.join(',')}
        onChange={handleFileChange}
        className="hidden"
      />

      {displayUrl ? (
        <div
          className="group relative aspect-video cursor-pointer overflow-hidden rounded-lg border border-border bg-secondary"
          onClick={() => !isUploading && inputRef.current?.click()}
        >
          <Image
            src={displayUrl}
            alt="Thumbnail"
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover"
          />
          {/* Overlay */}
          <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/0 opacity-0 transition-all group-hover:bg-black/40 group-hover:opacity-100">
            <span className="rounded-md bg-white/90 px-2.5 py-1 text-xs font-medium text-black">
              {t('changeThumbnail', { defaultValue: 'Change' })}
            </span>
            <button
              type="button"
              onClick={handleRemove}
              className="rounded-md bg-red-500/90 p-1.5 text-white transition-colors hover:bg-red-600"
            >
              <Trash2 className="size-3.5" />
            </button>
          </div>
          {/* Upload spinner */}
          {isUploading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <Loader2 className="size-6 animate-spin text-white" />
            </div>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={isUploading}
          className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-secondary/50 transition-colors hover:border-border-hover hover:bg-secondary"
        >
          {isUploading ? (
            <Loader2 className="size-6 animate-spin text-text-tertiary" />
          ) : (
            <>
              <ImagePlus className="size-6 text-text-quaternary" />
              <span className="text-xs text-text-tertiary">
                {t('uploadThumbnail', { defaultValue: 'Upload thumbnail' })}
              </span>
            </>
          )}
        </button>
      )}
    </div>
  )
}
