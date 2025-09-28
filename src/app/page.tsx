import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import CenteredHeroGallery from '@/components/ui/CenteredHeroGallery'
import { ceramicImages } from '@/data/ceramics'
import { siteConfig } from '@/data/contact'

export default function Home() {
  return (
    <div className="bg-stone-50">
      <Navigation />
      <CenteredHeroGallery 
        title={siteConfig.name}
        images={ceramicImages}
        subtitle="Handmade ceramics"
      />
      <div className="relative z-50">
        <Footer />
      </div>
    </div>
  )
}
