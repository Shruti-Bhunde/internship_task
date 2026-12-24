import { ProjectsHero } from '../components/projects/ProjectsHero'
import { ProjectsExplorer } from '../components/projects/ProjectsExplorer'
import { StudioCtaBand } from '../components/StudioCtaBand'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useEnquiry } from '../context/EnquiryContext'
import { projectsHero } from '../data/projectsData'
import { siteInfo } from '../data/siteInfo'

export function ProjectsPage() {
  useDocumentTitle(
    'Our Projects — Web & Mobile App Portfolio | Fluxurious Tech',
    'Explore our portfolio of custom websites, mobile apps, and backend systems. Real case studies showcasing modern design and engineering excellence.'
  )
  const { openEnquiry } = useEnquiry()

  return (
    <>
      <ProjectsHero />
      <ProjectsExplorer />
      <StudioCtaBand
        eyebrow="HAVE A PROJECT IN MIND?"
        headline="Speak directly with our technical team"
        description={siteInfo.tagline}
        primaryAction={{
          label: 'Chat on WhatsApp',
          href: siteInfo.contact.whatsappHref,
          external: true,
        }}
        secondaryAction={{
          label: projectsHero.primaryCta.label,
          onClick: () => openEnquiry('General Project Enquiry'),
        }}
      />
    </>
  )
}
