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

export default function Home() {
  return (
    <div>
      <div className="relative bg-primary/4">
        <Navbar />
        <Hero />
        <BackgroundPattern />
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
