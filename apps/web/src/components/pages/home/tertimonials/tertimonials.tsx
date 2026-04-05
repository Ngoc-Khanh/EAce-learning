'use client'

import { useTranslations } from 'next-intl'

const testimonials = [
  {
    name: 'Nguyễn Minh Anh',
    role: 'Sinh viên CNTT',
    avatar: 'https://mockmind-api.uifaces.co/content/human/97.jpg',
    testimonial:
      'EAce Learning giúp mình học lập trình web một cách có hệ thống. Các bài kiểm tra sau mỗi chương rất hữu ích để đánh giá kiến thức.',
  },
  {
    name: 'Trần Đức Huy',
    role: 'Giảng viên Đại học',
    avatar: 'https://mockmind-api.uifaces.co/content/human/80.jpg',
    testimonial:
      'Nền tảng rất chuyên nghiệp. Mình có thể dễ dàng tạo khóa học, quản lý bài giảng và theo dõi tiến độ của từng học viên. Dashboard thống kê rất trực quan và chi tiết.',
  },
  {
    name: 'Lê Thị Hồng Nhung',
    role: 'Nhân viên Marketing',
    avatar: 'https://mockmind-api.uifaces.co/content/human/113.jpg',
    testimonial:
      'Mình đã hoàn thành khóa Digital Marketing và nhận được chứng chỉ có mã xác thực. Nội dung khóa học rất thực tế và áp dụng được ngay vào công việc.',
  },
  {
    name: 'Phạm Văn Tùng',
    role: 'Lập trình viên Frontend',
    avatar: 'https://mockmind-api.uifaces.co/content/human/90.jpg',
    testimonial:
      'Giao diện đẹp, tốc độ nhanh, nội dung chất lượng. Rất recommend!',
  },
  {
    name: 'Hoàng Thị Mai',
    role: 'Sinh viên Ngoại ngữ',
    avatar: 'https://mockmind-api.uifaces.co/content/human/116.jpg',
    testimonial:
      'Học tiếng Anh trên EAce Learning rất tiện lợi, có thể học mọi lúc mọi nơi trên điện thoại.',
  },
  {
    name: 'Võ Thanh Bình',
    role: 'Quản lý dự án',
    avatar: 'https://mockmind-api.uifaces.co/content/human/112.jpg',
    testimonial:
      'Mình đã thử nhiều nền tảng học trực tuyến và EAce Learning là một trong những nền tảng tốt nhất. Tính năng theo dõi tiến độ và hệ thống thông báo realtime rất hữu ích.',
  },
]

export function Testimonials() {
  const t = useTranslations('home.testimonials')

  return (
    <div className="mx-auto max-w-(--breakpoint-xl) px-6 py-12 sm:py-24">
      <h2 className="text-center text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {t('sectionLabel')}
      </h2>
      <p className="mt-2 text-center text-lg tracking-normal text-balance text-muted-foreground sm:mt-4 sm:text-2xl">
        {t('description')}
      </p>

      <div className="mx-auto mt-16 max-w-5xl columns-1 gap-6 sm:columns-2 lg:columns-3">
        {testimonials.map(({ name, avatar, role, testimonial }, index) => (
          <div
            key={index}
            className="mb-6 break-inside-avoid rounded-lg border bg-muted p-1.5"
          >
            <div className="relative flex flex-col rounded-md border bg-linear-to-bl from-muted/50 via-background to-background px-5 pt-10 pb-3 dark:border-muted-foreground/30 dark:bg-background">
              {/* Quote */}
              <span className="absolute top-5 left-3 font-mono text-7xl text-muted-foreground">
                &#8220;
              </span>

              <p className="grow py-6 text-lg font-medium">{testimonial}</p>
              <div className="mt-2 flex items-center gap-3 py-3.5 sm:mt-4">
                <img
                  src={avatar}
                  alt=""
                  className="h-12 w-12 rounded-full ring-2 ring-border ring-offset-2 ring-offset-background"
                />
                <div className="flex flex-col">
                  <p className="font-semibold">{name}</p>
                  <p className="text-sm">{role}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
