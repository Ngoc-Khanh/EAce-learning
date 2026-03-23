import { LogoCloud } from '@/src/components/shared/logo-cloud'
import { Button } from '@workspace/ui/components/button'
import {
  ArrowUpRightIcon,
  BookOpenIcon,
  GraduationCapIcon,
  TrendingUpIcon,
} from 'lucide-react'

const plusPoints = [
  {
    icon: BookOpenIcon,
    title: 'Nội Dung Chất Lượng',
    description:
      'Khóa học được thiết kế bài bản với video, tài liệu và bài kiểm tra đánh giá.',
  },
  {
    icon: TrendingUpIcon,
    title: 'Theo Dõi Tiến Độ',
    description:
      'Nắm bắt tiến trình học tập chi tiết với bảng điều khiển trực quan.',
  },
  {
    icon: GraduationCapIcon,
    title: 'Chứng Chỉ Hoàn Thành',
    description:
      'Nhận chứng chỉ có mã xác thực khi hoàn thành khóa học.',
  },
]

export function WhyChooseUs() {
  return (
    <div
      id="why-choose-us"
      className="mx-auto max-w-(--breakpoint-xl) px-6 py-24 text-center"
    >
      <strong className="font-semibold text-muted-foreground">
        Tại Sao Chọn Chúng Tôi
      </strong>
      <h2 className="mx-auto mt-5 max-w-4xl text-4xl leading-[1.1] font-semibold tracking-tighter text-balance sm:text-5xl">
        Trải Nghiệm Học Tập Toàn Diện và Hiệu Quả
      </h2>
      <p className="mt-5 text-lg text-muted-foreground">
        Nền tảng được xây dựng với công nghệ hiện đại, tối ưu cho người học.
      </p>

      <div className="mt-12 flex flex-wrap justify-center gap-4">
        {plusPoints.map((plusPoint) => (
          <div
            key={plusPoint.title}
            className="relative flex w-full flex-col items-center gap-2 overflow-hidden rounded-lg border bg-linear-to-b from-primary/3 px-6 py-10 sm:max-w-xs"
          >
            <BackgroundPattern />

            <plusPoint.icon className="size-14 stroke-[1.5px] text-primary" />
            <h3 className="mt-6 text-xl font-semibold">{plusPoint.title}</h3>
            <p className="text-balance text-muted-foreground">
              {plusPoint.description}
            </p>
            <Button size="lg" className="mt-6 rounded-full px-8">
              Tìm Hiểu Thêm <ArrowUpRightIcon className="size-4" />
            </Button>
          </div>
        ))}
      </div>

      <div className="mt-32 space-y-12">
        <p className="text-3xl font-medium tracking-tight">
          Được tin tưởng bởi hàng nghìn học viên và giảng viên
        </p>
        <LogoCloud />
      </div>
    </div>
  )
}

function BackgroundPattern() {
  return (
    <div
      className="absolute inset-0 -top-px -left-px -z-1"
      style={{
        backgroundImage: `
        linear-gradient(to right, var(--border) 1px, transparent 1px),
        linear-gradient(to bottom, var(--border) 1px, transparent 1px)
      `,
        backgroundSize: '20px 20px',
        backgroundPosition: '0 0, 0 0',
        maskImage: `
        repeating-linear-gradient(
              to right,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
            repeating-linear-gradient(
              to bottom,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
            radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%)
      `,
        WebkitMaskImage: `
 repeating-linear-gradient(
              to right,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
            repeating-linear-gradient(
              to bottom,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
            radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%)
      `,
        maskComposite: 'intersect',
        WebkitMaskComposite: 'source-in',
      }}
    />
  )
}
