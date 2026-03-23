import { cn } from '@workspace/ui/lib/utils'
import {
  BookOpen,
  Clock,
  CreditCard,
  GraduationCap,
  HelpCircle,
  type LucideIcon,
  MonitorPlay,
  ShieldCheck,
  Users,
} from 'lucide-react'

type FrequentlyAskedQuestion = {
  question: string
  answer: string
  icon: LucideIcon
}

const faqs: FrequentlyAskedQuestion[] = [
  {
    question: 'Làm thế nào để đăng ký khóa học?',
    answer:
      'Bạn chỉ cần tạo tài khoản, duyệt danh mục khóa học và nhấn "Đăng ký" trên khóa học bạn muốn tham gia.',
    icon: BookOpen,
  },
  {
    question: 'Thời gian truy cập khóa học là bao lâu?',
    answer:
      'Sau khi đăng ký, bạn có thể truy cập khóa học không giới hạn thời gian và học theo tốc độ của riêng mình.',
    icon: Clock,
  },
  {
    question: 'Có cần kinh nghiệm trước khi học không?',
    answer:
      'Mỗi khóa học được chia theo cấp độ (cơ bản, trung cấp, nâng cao). Bạn có thể chọn khóa phù hợp với trình độ hiện tại.',
    icon: HelpCircle,
  },
  {
    question: 'Làm sao để nhận chứng chỉ?',
    answer:
      'Hoàn thành tất cả bài học và đạt điểm yêu cầu trong các bài kiểm tra, hệ thống sẽ tự động cấp chứng chỉ có mã xác thực.',
    icon: GraduationCap,
  },
  {
    question: 'Phương thức thanh toán nào được hỗ trợ?',
    answer:
      'Chúng tôi hỗ trợ thanh toán qua thẻ tín dụng, chuyển khoản ngân hàng, ví điện tử (MoMo, ZaloPay) và PayPal.',
    icon: CreditCard,
  },
  {
    question: 'Tôi có thể học trên thiết bị nào?',
    answer:
      'EAce Learning hoạt động trên mọi thiết bị có trình duyệt web — máy tính, tablet và điện thoại di động.',
    icon: MonitorPlay,
  },
  {
    question: 'Dữ liệu cá nhân có được bảo mật không?',
    answer:
      'Hoàn toàn. Chúng tôi sử dụng mã hóa tiêu chuẩn ngành để bảo vệ thông tin cá nhân và dữ liệu thanh toán của bạn.',
    icon: ShieldCheck,
  },
  {
    question: 'Tôi có thể trở thành giảng viên không?',
    answer:
      'Có! Bạn có thể đăng ký làm giảng viên, tạo khóa học và chia sẻ kiến thức với cộng đồng học viên trên nền tảng.',
    icon: Users,
  },
]

export function FAQ() {
  return (
    <div id="faq" className="bg-muted">
      <div className="mx-auto max-w-(--breakpoint-xl) px-6 py-24 text-center">
        <h2 className="mx-auto mt-5 max-w-4xl text-4xl leading-[1.1] font-semibold tracking-tighter text-balance sm:text-5xl">
          Câu Hỏi Thường Gặp
        </h2>
        <p className="mt-5 text-lg text-muted-foreground">
          Tìm câu trả lời cho những thắc mắc phổ biến về nền tảng học tập của
          chúng tôi.
        </p>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={cn(
                'relative -ms-px -mt-px overflow-hidden border bg-card p-6 text-start',
                'first:rounded-t-lg last:rounded-b-lg md:first:rounded-tr-none md:last:rounded-bl-none md:nth-[2]:rounded-tr-lg md:nth-last-[2]:rounded-bl-lg'
              )}
            >
              <div
                className="absolute inset-0 z-0 -ms-px -mt-0.5"
                style={{
                  backgroundImage: `
        linear-gradient(to right, oklch(from var(--card-foreground) l c h / 0.07) 1px, transparent 1px),
        linear-gradient(to bottom, oklch(from var(--card-foreground) l c h / 0.07) 1px, transparent 1px)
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
            radial-gradient(ellipse 80% 80% at 100% 0%, #000 50%, transparent 90%)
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
            radial-gradient(ellipse 80% 80% at 100% 0%, #000 50%, transparent 90%)
      `,
                  maskComposite: 'intersect',
                  WebkitMaskComposite: 'source-in',
                }}
              />

              <div className="isolate">
                <div className="flex items-center gap-2 text-lg font-medium">
                  <faq.icon className="mr-2.5 size-5 shrink-0 text-primary" />
                  {faq.question}
                </div>
                <div className="mt-2 pl-10 text-start text-base text-foreground/80">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
