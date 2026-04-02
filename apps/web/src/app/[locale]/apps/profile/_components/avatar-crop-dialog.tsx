'use client'

import { api } from '@/src/lib/services/api'
import { Button } from '@workspace/ui/components/button'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@workspace/ui/components/dialog'
import { Slider } from '@workspace/ui/components/slider'
import { Loader2, ZoomIn } from 'lucide-react'
import { useTranslations } from 'next-intl'
import * as React from 'react'
import Cropper from 'react-easy-crop'
import type { Area } from 'react-easy-crop'
import { toast } from 'sonner'

interface AvatarCropDialogProps {
  open: boolean
  imageSrc: string | null
  token: string
  onClose: () => void
  onCropped: (previewUrl: string) => void
  onUploaded: (avatarUrl: string) => void
  onUploadFailed: () => void
}

async function getCroppedBlob(
  imageSrc: string,
  crop: Area
): Promise<Blob> {
  const image = new Image()
  image.crossOrigin = 'anonymous'
  await new Promise<void>((resolve, reject) => {
    image.onload = () => resolve()
    image.onerror = reject
    image.src = imageSrc
  })

  const canvas = document.createElement('canvas')
  canvas.width = crop.width
  canvas.height = crop.height
  const ctx = canvas.getContext('2d')!

  ctx.drawImage(
    image,
    crop.x,
    crop.y,
    crop.width,
    crop.height,
    0,
    0,
    crop.width,
    crop.height
  )

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('Canvas toBlob failed'))),
      'image/jpeg',
      0.9
    )
  })
}

export function AvatarCropDialog({
  open,
  imageSrc,
  token,
  onClose,
  onCropped,
  onUploaded,
  onUploadFailed,
}: AvatarCropDialogProps) {
  const t = useTranslations('auth.profile')
  const [crop, setCrop] = React.useState({ x: 0, y: 0 })
  const [zoom, setZoom] = React.useState(1)
  const [croppedAreaPixels, setCroppedAreaPixels] = React.useState<Area | null>(null)
  const [isCropping, setIsCropping] = React.useState(false)

  const onCropComplete = React.useCallback((_: Area, croppedPixels: Area) => {
    setCroppedAreaPixels(croppedPixels)
  }, [])

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen && !isCropping) {
      onClose()
    }
  }

  async function handleSave() {
    if (!imageSrc || !croppedAreaPixels) return
    setIsCropping(true)

    try {
      const blob = await getCroppedBlob(imageSrc, croppedAreaPixels)
      const previewUrl = URL.createObjectURL(blob)

      // Optimistic: show preview immediately & close dialog
      onCropped(previewUrl)
      onClose()

      // Upload in background
      const formData = new FormData()
      formData.append('file', blob, 'avatar.jpg')

      const res = await api.upload<{ url: string }>(
        '/eace-learning/users/me/avatar',
        formData,
        { token }
      )

      if (res.success && res.data) {
        URL.revokeObjectURL(previewUrl)
        onUploaded(res.data.url)
        toast.success(t('avatarUpdated'))
      } else {
        URL.revokeObjectURL(previewUrl)
        onUploadFailed()
        toast.error(res.message?.[0] ?? t('error'))
      }
    } catch {
      onUploadFailed()
      toast.error(t('error'))
    } finally {
      setIsCropping(false)
    }
  }

  // Reset state when opening
  React.useEffect(() => {
    if (open) {
      setCrop({ x: 0, y: 0 })
      setZoom(1)
      setCroppedAreaPixels(null)
    }
  }, [open])

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t('cropAvatar')}</DialogTitle>
        </DialogHeader>

        <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-muted">
          {imageSrc && (
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              aspect={1}
              cropShape="round"
              showGrid={false}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onCropComplete}
            />
          )}
        </div>

        <div className="flex items-center gap-3 px-1">
          <ZoomIn className="size-4 shrink-0 text-muted-foreground" />
          <Slider
            min={1}
            max={3}
            step={0.1}
            value={[zoom]}
            onValueChange={([v]) => v !== undefined && setZoom(v)}
            className="flex-1"
          />
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isCropping}
          >
            {t('cancel')}
          </Button>
          <Button onClick={handleSave} disabled={isCropping}>
            {isCropping ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                {t('save')}
              </>
            ) : (
              t('save')
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
