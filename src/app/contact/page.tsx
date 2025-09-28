import PageLayout from '@/components/ui/PageLayout'
import HeroSection from '@/components/ui/HeroSection'
import ContactCard from '@/components/ui/ContactCard'
import { contactMethods } from '@/data/contact'

export default function Contact() {
  return (
    <PageLayout>
      <HeroSection title="Contact" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {contactMethods.map((method) => (
            <ContactCard 
              key={method.id}
              contactMethod={method}
            />
          ))}
        </div>
      </div>
    </PageLayout>
  )
}
