import PageHeader from '@/components/ui/PageHeader/PageHeader'
import Section from '@/components/ui/Section/Section'
import CtaBand from '@/components/ui/CtaBand/CtaBand'
import ServiceDetail from '@/features/services/ServiceDetail/ServiceDetail'
import ProcessSteps from '@/features/services/ProcessSteps/ProcessSteps'
import { services } from '@/data/services'
import { processSteps } from '@/data/process'

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Our services"
        title="Everything you need to launch and grow online"
        subtitle="Design, development, deployment and ongoing care, all under one roof."
      />

      <Section>
        {services.map((service, i) => (
          <ServiceDetail key={service.id} {...service} reverse={i % 2 === 1} />
        ))}
      </Section>

      <Section
        title="How we work"
        subtitle="A simple, transparent process from first call to launch day."
        alt
      >
        <ProcessSteps steps={processSteps} />
      </Section>

      <CtaBand
        title="Not sure which service you need?"
        text="Tell us about your project and we'll recommend the right approach."
        label="Talk to us"
      />
    </>
  )
}