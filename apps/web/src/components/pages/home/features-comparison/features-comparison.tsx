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
    homeGuardian: boolean | string
    basicSystem: boolean | string
    otherSystem: boolean | string
  }
}

const features: Feature[] = [
  {
    title: 'Grade Protection	',
    value: {
      homeGuardian: true,
      basicSystem: true,
      otherSystem: false,
    },
  },
  {
    title: 'Rapid SOS',
    value: {
      homeGuardian: true,
      basicSystem: false,
      otherSystem: false,
    },
  },
  {
    title: 'Low Upfront Cost',
    value: {
      homeGuardian: true,
      basicSystem: true,
      otherSystem: false,
    },
  },
  {
    title: 'Low Monthly Cost',
    value: {
      homeGuardian: true,
      basicSystem: false,
      otherSystem: true,
    },
  },
  {
    title: 'No Contracts',
    value: {
      homeGuardian: true,
      basicSystem: false,
      otherSystem: true,
    },
  },
  {
    title: 'Easy and Fair Cancellation',
    value: {
      homeGuardian: true,
      basicSystem: false,
      otherSystem: true,
    },
  },
  {
    title: 'Lifetime Equipment Warranty',
    value: {
      homeGuardian: true,
      basicSystem: false,
      otherSystem: false,
    },
  },
  {
    title: 'Lifetime Rate Lock Guarantee',
    value: {
      homeGuardian: true,
      basicSystem: false,
      otherSystem: false,
    },
  },
  {
    title: 'Free Upgrades',
    value: {
      homeGuardian: true,
      basicSystem: false,
      otherSystem: false,
    },
  },
  {
    title: 'Average Install Time',
    value: {
      homeGuardian: '30 minutes',
      basicSystem: '~ 2 hours',
      otherSystem: '~ 3 hours',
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
        Our Features
      </strong>
      <h2 className="mx-auto mt-5 max-w-4xl text-4xl leading-[1.1] font-semibold tracking-tighter text-balance sm:text-5xl">
        Experience the Difference with HomeGuardian
      </h2>
      <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
        We excel in delivering innovative and high-quality solutions that meet
        the unique needs of our clients.
      </p>

      <div className="mt-16 rounded-lg border border-dashed bg-muted p-2">
        <Table className="overflow-hidden rounded-md bg-background">
          <TableHeader>
            <TableRow className="border-dashed text-xl [&>th]:border [&>th]:border-dashed [&>th]:bg-muted/30 [&>th]:py-5 [&>th]:text-center">
              <TableHead className="w-32 bg-[repeating-linear-gradient(315deg,var(--muted)_0,var(--muted)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed"></TableHead>
              <TableHead>HomeGuardian</TableHead>
              <TableHead>Basic System</TableHead>
              <TableHead>Other System</TableHead>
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
                <ValueCell value={feature.value.homeGuardian} />
                <ValueCell value={feature.value.basicSystem} />
                <ValueCell value={feature.value.otherSystem} />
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
