import { Button } from '@workspace/ui/components/button'

export function Hero() {
  return (
    <div className="mx-auto min-h-[calc(100svh-4rem)] max-w-(--breakpoint-xl) px-6 py-16 text-center">
      <strong className="font-semibold text-muted-foreground/90">
        Make Better Decisions, Faster
      </strong>
      <h1 className="mx-auto mt-5 max-w-3xl text-4xl leading-[1.1] font-semibold tracking-tighter text-balance sm:text-5xl md:text-6xl">
        Find Safety in Your Home with a Tech Smart Assistant
      </h1>
      <div className="mx-auto mt-8 max-w-3xl text-lg text-balance text-muted-foreground">
        <p>
          Our smart assistant uses AI to help you find safety in your home. Find
          peace of mind with a system that adapts to your needs.
        </p>
      </div>
      <div className="mt-12 flex justify-center gap-4">
        <Button size="lg" className="h-14 rounded-full px-10 text-lg">
          Make a Request
        </Button>
        <Button variant="outline" size="lg" className="h-14 rounded-full px-10 text-lg">
          Learn More
        </Button>
      </div>

      <div className="mt-20 aspect-video rounded-lg border bg-muted p-2">
        <div className="relative h-full w-full rounded border bg-background">
          <div
            className="absolute inset-0 z-0"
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
          radial-gradient(ellipse 60% 60% at 50% 50%, #000 30%, transparent 70%)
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
          radial-gradient(ellipse 60% 60% at 50% 50%, #000 30%, transparent 70%)
      `,
              maskComposite: 'intersect',
              WebkitMaskComposite: 'source-in',
            }}
          />
        </div>
      </div>
    </div>
  )
}
