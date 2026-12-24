import { ServicesHero } from '../components/services/ServicesHero'
import { ValuePillarsLedger } from '../components/services/ValuePillarsLedger'
import { ServicesExplorer } from '../components/services/ServicesExplorer'
import { DeliveryProcessSection } from '../components/services/DeliveryProcessSection'
import { ServicesFaqSection } from '../components/services/ServicesFaqSection'
import { StudioCtaBand } from '../components/StudioCtaBand'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useEnquiry } from '../context/EnquiryContext'
import { servicesBottomCta } from '../data/servicesData'
import { siteInfo } from '../data/siteInfo'

export function ServicesPage() {
  useDocumentTitle(
    'Our Services — Web Development, Mobile Apps & UI/UX Design | Fluxurious Tech',
    'Full-stack development services: UI/UX design, React frontend, Node.js backend, mobile apps, cloud deployment & AI chatbots. From design to deployment in 4 weeks.'
  )
  const { openEnquiry } = useEnquiry()

  return (
    <>
      <ServicesHero />
      <ValuePillarsLedger />
      <ServicesExplorer />
      <DeliveryProcessSection />
      <ServicesFaqSection />
      <StudioCtaBand
        eyebrow={servicesBottomCta.eyebrow}
        headline={servicesBottomCta.headline}
        description={servicesBottomCta.description}
        primaryAction={{
          label: servicesBottomCta.whatsappLabel,
          href: siteInfo.contact.whatsappServicesHref,
          external: true,
        }}
        secondaryAction={{
          label: servicesBottomCta.contactLabel,
          onClick: () => openEnquiry('Discovery Call Request'),
        }}
      />
    </>
  )
}
