'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@workspace/ui/components/table'
import { CheckIcon, XIcon } from 'lucide-react'
import { useTranslations } from 'next-intl'

interface Feature {
  key: string
  value: {
    eaceLearning: boolean | string
    basicPlatform: boolean | string
    otherPlatform: boolean | string
  }
}

const featureData: Feature[] = [
  { key: 'videoLessons', value: { eaceLearning: true, basicPlatform: true, otherPlatform: true } },
  { key: 'progressTracking', value: { eaceLearning: true, basicPlatform: false, otherPlatform: true } },
  { key: 'autoGrading', value: { eaceLearning: true, basicPlatform: false, otherPlatform: false } },
  { key: 'certificates', value: { eaceLearning: true, basicPlatform: false, otherPlatform: false } },
  { key: 'realtimeNotif', value: { eaceLearning: true, basicPlatform: false, otherPlatform: true } },
  { key: 'dashboard', value: { eaceLearning: true, basicPlatform: false, otherPlatform: false } },
  { key: 'multilingual', value: { eaceLearning: true, basicPlatform: false, otherPlatform: true } },
  { key: 'courseManagement', value: { eaceLearning: true, basicPlatform: true, otherPlatform: true } },
  { key: 'advancedSearch', value: { eaceLearning: true, basicPlatform: false, otherPlatform: true } },
  { key: 'reviews', value: { eaceLearning: true, basicPlatform: false, otherPlatform: false } },
]

export function FeaturesComparison() {
  const t = useTranslations('home.features')

  return (
    <div
      id="features"
      className="mx-auto max-w-(--breakpoint-xl) px-6 py-24 text-center"
    >
      <strong className="font-semibold text-muted-foreground">
        {t('sectionLabel')}
      </strong>
      <h2 className="mx-auto mt-5 max-w-4xl text-4xl leading-[1.1] font-semibold tracking-tighter text-balance sm:text-5xl">
        {t('title')}
      </h2>
      <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
        {t('description')}
      </p>

      <div className="mt-16 rounded-lg border border-dashed bg-muted p-2">
        <Table className="overflow-hidden rounded-md bg-background">
          <TableHeader>
            <TableRow className="border-dashed text-xl [&>th]:border [&>th]:border-dashed [&>th]:bg-muted/30 [&>th]:py-5 [&>th]:text-center">
              <TableHead className="w-32 bg-[repeating-linear-gradient(315deg,var(--muted)_0,var(--muted)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed"></TableHead>
              <TableHead>{t('eace')}</TableHead>
              <TableHead>{t('basic')}</TableHead>
              <TableHead>{t('other')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {featureData.map((feature) => (
              <TableRow
                key={feature.key}
                className="border-dashed text-lg [&>td]:border [&>td]:border-dashed [&>td]:py-5"
              >
                <TableCell className="bg-muted/30 px-10 text-start font-medium">
                  {t(feature.key as 'videoLessons')}
                </TableCell>
                <ValueCell value={feature.value.eaceLearning} />
                <ValueCell value={feature.value.basicPlatform} />
                <ValueCell value={feature.value.otherPlatform} />
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

const ValueCell = ({ value }: { value: boolean | string }) => {
  if (typeof value === 'string') {
    return <TableCell>{value}</TableCell>
  }

  return (
    <TableCell className="text-center">
      {value ? (
        <CheckIcon className="mx-auto text-green-600" />
      ) : (
        <XIcon className="mx-auto text-red-600" />
      )}
    </TableCell>
  )
}
