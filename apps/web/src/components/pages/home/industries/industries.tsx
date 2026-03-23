import { Button } from '@workspace/ui/components/button'
import {
  ArrowUpRightIcon,
  BriefcaseIcon,
  CodeIcon,
  LanguagesIcon,
  PaletteIcon,
} from 'lucide-react'
import { CtaBanner } from './cta-banner'

const industries = [
  {
    icon: CodeIcon,
    title: 'Công Nghệ Thông Tin',
    description:
      'Lập trình web, mobile, AI/ML và các công nghệ mới nhất trong ngành CNTT.',
  },
  {
    icon: BriefcaseIcon,
    title: 'Kinh Doanh & Quản Lý',
    description:
      'Marketing, quản trị doanh nghiệp, tài chính và kỹ năng lãnh đạo.',
  },
  {
    icon: PaletteIcon,
    title: 'Thiết Kế & Sáng Tạo',
    description:
      'UI/UX Design, đồ họa, video editing và các kỹ năng sáng tạo.',
  },
  {
    icon: LanguagesIcon,
    title: 'Ngoại Ngữ',
    description:
      'Tiếng Anh, tiếng Nhật, tiếng Hàn và nhiều ngôn ngữ khác với giảng viên bản ngữ.',
  },
]

export function Industries() {
  return (
    <div id="industries" className="bg-primary/4">
      <div className="mx-auto max-w-(--breakpoint-xl) px-6 py-24 text-center">
        <strong className="font-semibold text-muted-foreground">
          Danh Mục Khóa Học
        </strong>
        <h2 className="mx-auto mt-5 max-w-4xl text-4xl leading-[1.1] font-semibold tracking-tighter text-balance sm:text-5xl">
          Đa Dạng Lĩnh Vực Để Bạn Khám Phá
        </h2>
        <p className="mt-5 text-lg text-muted-foreground">
          Chọn lĩnh vực bạn quan tâm và bắt đầu hành trình học tập ngay hôm nay.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {industries.map((industry) => (
            <div
              key={industry.title}
              className="rounded-lg border bg-muted p-1"
            >
              <div className="relative h-full overflow-hidden rounded-md border bg-card px-6 py-10">
                <div className="relative z-1 flex flex-col items-center">
                  <industry.icon
                    className="size-12 text-primary"
                    strokeWidth={1.75}
                  />
                  <h3 className="mt-8 text-xl font-semibold tracking-tight">
                    {industry.title}
                  </h3>
                  <p className="mt-3">{industry.description}</p>

                  <Button size="lg" className="mt-6 rounded-full px-8">
                    Learn More <ArrowUpRightIcon className="size-4" />
                  </Button>
                </div>

                <PatternDashedTop />
              </div>
            </div>
          ))}
        </div>

        <CtaBanner className="mt-24" />
      </div>
    </div>
  )
}
const PatternDashedTop = () => {
  return (
    <div
      className="absolute inset-0 -top-px -left-px z-0"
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
            radial-gradient(ellipse 70% 50% at 50% 0%, #000 60%, transparent 100%)
      `,
        maskComposite: 'intersect',
        WebkitMaskComposite: 'source-in',
      }}
    />
  )
}
