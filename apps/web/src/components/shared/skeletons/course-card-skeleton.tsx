import { Skeleton } from '@workspace/ui/components/skeleton'

export function CourseCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      {/* Header */}
      <div className="flex items-center gap-3 px-3.5 pt-3.5 pb-2">
        <Skeleton className="size-10 shrink-0 rounded-xl" />
        <div className="w-0 grow space-y-1.5">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      {/* Description */}
      <div className="space-y-1.5 px-3.5 py-1">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-5/6" />
        <Skeleton className="h-3 w-2/3" />
      </div>
      {/* Footer */}
      <div className="mt-auto flex items-center gap-2 border-t border-border px-3.5 py-2.5">
        <Skeleton className="h-4 w-16 rounded-md" />
        <Skeleton className="h-3 w-20" />
        <Skeleton className="ml-auto h-4 w-12" />
      </div>
    </div>
  )
}

export function CourseGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <CourseCardSkeleton key={i} />
      ))}
    </div>
  )
}
