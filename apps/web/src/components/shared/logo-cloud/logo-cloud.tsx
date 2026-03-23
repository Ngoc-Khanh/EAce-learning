import {
  Airbnb,
  Cursor,
  Firebase,
  Mocha,
  Roblox,
  Shopify,
  TravelPerk,
  Turso,
  Vercel,
  Webflow,
} from './logos'

export function LogoCloud() {
  return (
    <div className="grid grid-cols-2 gap-1 rounded-lg border border-dashed bg-primary/5 p-1 md:grid-cols-4 lg:grid-cols-5">
      {logos.map((Logo, index) => (
        <div
          key={index}
          className="flex h-24 items-center justify-center rounded-md border border-dashed bg-background px-6"
        >
          <Logo className="aspect-video h-18 text-foreground/70 grayscale-100" />
        </div>
      ))}
      <div className="col-span-2 hidden items-center justify-center md:flex lg:hidden">
        …and countless others who trust us every day
      </div>
    </div>
  )
}

const logos = [
  Roblox,
  Vercel,
  TravelPerk,
  Cursor,
  Mocha,
  Firebase,
  Turso,
  Shopify,
  Airbnb,
  Webflow,
]
