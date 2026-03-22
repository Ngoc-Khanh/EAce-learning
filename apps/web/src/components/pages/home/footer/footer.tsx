import { Logo } from '@/src/components/shared/logo'
import { Separator } from '@workspace/ui/components/separator'
import { GlobeIcon, MailIcon, MessageCircleIcon } from 'lucide-react'
import Link from 'next/link'

const sections = [
  {
    title: 'Khóa Học',
    links: [
      { title: 'Công nghệ thông tin', href: '/#' },
      { title: 'Kinh doanh', href: '/#' },
      { title: 'Thiết kế', href: '/#' },
      { title: 'Ngoại ngữ', href: '/#' },
      { title: 'Tất cả danh mục', href: '/#' },
    ],
  },
  {
    title: 'Nền Tảng',
    links: [
      { title: 'Tính năng', href: '/#features' },
      { title: 'Trở thành giảng viên', href: '/#' },
      { title: 'Câu hỏi thường gặp', href: '/#faq' },
      { title: 'Đánh giá', href: '/#testimonials' },
    ],
  },
  {
    title: 'Hỗ Trợ',
    links: [
      { title: 'Trung tâm trợ giúp', href: '/#' },
      { title: 'Liên hệ', href: '/#' },
      { title: 'Cộng đồng', href: '/#' },
    ],
  },
  {
    title: 'Pháp Lý',
    links: [
      { title: 'Chính sách bảo mật', href: '/#' },
      { title: 'Điều khoản sử dụng', href: '/#' },
      { title: 'Chính sách cookie', href: '/#' },
    ],
  },
]

export const Footer = () => {
  return (
    <footer className="border-t bg-muted px-6 py-2 dark:bg-card">
      <div className="mx-auto max-w-7xl">
        <div className="pt-8 pb-12">
          <div className="mt-10 grid grid-cols-2 gap-12 sm:grid-cols-4 lg:grid-cols-6">
            <div className="col-span-full lg:col-span-2">
              <Link href="/" className="inline-flex items-center gap-2">
                <Logo />
              </Link>
              <p className="mt-1.5 text-muted-foreground">
                Nền tảng học trực tuyến hàng đầu — học mọi lúc, mọi nơi.
              </p>
            </div>
            {sections.map(({ title, links }) => (
              <div key={title}>
                <h3 className="text-lg font-semibold">{title}</h3>
                <ul className="mt-3 flex flex-col gap-2">
                  {links.map(({ title, href }) => (
                    <li key={title}>
                      <Link
                        href={href}
                        className="text-muted-foreground hover:text-primary"
                      >
                        {title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <Separator />
        <div className="flex flex-col-reverse items-center justify-center gap-6 px-2 pt-6 pb-4 sm:flex-row sm:justify-between">
          <p className="text-sm font-medium text-muted-foreground">
            &copy; {new Date().getFullYear()} EAce Learning. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/">
              <GlobeIcon className="h-5 w-5 text-muted-foreground" />
            </Link>
            <Link href="/">
              <MessageCircleIcon className="h-5 w-5 text-muted-foreground" />
            </Link>
            <Link href="/">
              <MailIcon className="h-5 w-5 text-muted-foreground" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
