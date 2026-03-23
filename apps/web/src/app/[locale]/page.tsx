import { getServerAuth } from '@/src/lib/auth/session'
import { MY_COURSES_ROUTE } from '@/src/lib/consts/routes'
import { redirect } from '@/src/lib/i18n/routing'
import { getLocale } from 'next-intl/server'
import { SoftAurora } from '@/src/components/custom/soft-aurora'
import {
  BackgroundPattern,
  FAQ,
  FeaturesComparison,
  Footer,
  Hero,
  Navbar,
  Testimonials,
  WhyChooseUs,
} from '@/src/components/pages/home'
import { Industries } from '@/src/components/pages/home/industries'

export default async function Home() {
  const auth = await getServerAuth()
  if (auth) {
    const locale = await getLocale()
    redirect({ href: MY_COURSES_ROUTE, locale })
  }

  return (
    <div>
      <div className="relative bg-primary/4">
        <Navbar />
        <Hero />
        <BackgroundPattern />
        <SoftAurora
          speed={0.6}
          scale={1.5}
          brightness={1}
          color1="#f7f7f7"
          color2="#e100ff"
          noiseFrequency={2.5}
          noiseAmplitude={1}
          bandHeight={0.5}
          bandSpread={1}
          octaveDecay={0.1}
          layerOffset={0}
          colorSpeed={1}
          enableMouseInteraction
          mouseInfluence={0.25}
        />
      </div>

      <WhyChooseUs />
      <Industries />
      <FeaturesComparison />
      <FAQ />
      <Testimonials />
      <Footer />
    </div>
  )
}
