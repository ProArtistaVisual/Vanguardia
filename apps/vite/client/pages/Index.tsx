import { HeroReveal } from "../components/HeroReveal"
import { Features } from "../components/Features"
import { Pricing } from "../components/Pricing"
import { Faq } from "../components/Faq"
import { Footer } from "../components/Footer"
import { PosterWall } from "../components/PosterWall"
import { Referentes } from "../components/Referentes"
import { Citas } from "../components/Citas"
import { Manifiesto } from "../components/Manifiesto"
import { ManifestoBand, StampBand } from "../components/Marquee"

export default function Index() {
  return (
    <main id="top" className="min-h-screen bg-background" data-oid="8c9082af1a" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <HeroReveal />
      <ManifestoBand />
      <Referentes />
      <Features />
      <Manifiesto />
      <PosterWall />
      <Citas />
      <Pricing />
      <StampBand />
      <Faq />
      <Footer />
    </main>
  )
}
