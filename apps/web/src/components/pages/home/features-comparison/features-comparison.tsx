import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@workspace/ui/components/table'
import { CheckIcon, XIcon } from 'lucide-react'

interface Feature {
  title: string
  value: {
    eaceLearning: boolean | string
    basicPlatform: boolean | string
    otherPlatform: boolean | string
  }
}

const features: Feature[] = [
  {
    title: 'Video bài giảng chất lượng cao',
    value: {
      eaceLearning: true,
      basicPlatform: true,
      otherPlatform: true,
    },
  },
  {
    title: 'Theo dõi tiến độ học tập',
    value: {
      eaceLearning: true,
      basicPlatform: false,
      otherPlatform: true,
    },
  },
  {
    title: 'Bài kiểm tra & chấm điểm tự động',
    value: {
      eaceLearning: true,
      basicPlatform: false,
      otherPlatform: false,
    },
  },
  {
    title: 'Chứng chỉ hoàn thành có mã xác thực',
    value: {
      eaceLearning: true,
      basicPlatform: false,
      otherPlatform: false,
    },
  },
  {
    title: 'Thông báo realtime',
    value: {
      eaceLearning: true,
      basicPlatform: false,
      otherPlatform: true,
    },
  },
  {
    title: 'Dashboard thống kê chi tiết',
    value: {
      eaceLearning: true,
      basicPlatform: false,
      otherPlatform: false,
    },
  },
  {
    title: 'Hỗ trợ đa ngôn ngữ (Việt/Anh)',
    value: {
      eaceLearning: true,
      basicPlatform: false,
      otherPlatform: true,
    },
  },
  {
    title: 'Quản lý khóa học cho giảng viên',
    value: {
      eaceLearning: true,
      basicPlatform: true,
      otherPlatform: true,
    },
  },
  {
    title: 'Tìm kiếm & lọc nâng cao',
    value: {
      eaceLearning: true,
      basicPlatform: false,
      otherPlatform: true,
    },
  },
  {
    title: 'Đánh giá & nhận xét khóa học',
    value: {
      eaceLearning: true,
      basicPlatform: false,
      otherPlatform: false,
    },
  },
]

export function FeaturesComparison() {
  return (
    <div
      id="features"
      className="mx-auto max-w-(--breakpoint-xl) px-6 py-24 text-center"
    >
      <strong className="font-semibold text-muted-foreground">
        Tính Năng Nổi Bật
      </strong>
      <h2 className="mx-auto mt-5 max-w-4xl text-4xl leading-[1.1] font-semibold tracking-tighter text-balance sm:text-5xl">
        So Sánh EAce Learning Với Các Nền Tảng Khác
      </h2>
      <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
        Chúng tôi cung cấp trải nghiệm học tập toàn diện với nhiều tính năng
        vượt trội.
      </p>

      <div className="mt-16 rounded-lg border border-dashed bg-muted p-2">
        <Table className="overflow-hidden rounded-md bg-background">
          <TableHeader>
            <TableRow className="border-dashed text-xl [&>th]:border [&>th]:border-dashed [&>th]:bg-muted/30 [&>th]:py-5 [&>th]:text-center">
              <TableHead className="w-32 bg-[repeating-linear-gradient(315deg,var(--muted)_0,var(--muted)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed"></TableHead>
              <TableHead>EAce Learning</TableHead>
              <TableHead>Nền tảng cơ bản</TableHead>
              <TableHead>Nền tảng khác</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {features.map((feature) => (
              <TableRow
                key={feature.title}
                className="border-dashed text-lg [&>td]:border [&>td]:border-dashed [&>td]:py-5"
              >
                <TableCell className="bg-muted/30 px-10 text-start font-medium">
                  {feature.title}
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
