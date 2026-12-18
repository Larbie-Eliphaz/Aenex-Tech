import PageHeader from '@/components/ui/PageHeader/PageHeader'
import Section from '@/components/ui/Section/Section'
import CtaBand from '@/components/ui/CtaBand/CtaBand'
import Card from '@/components/ui/Card/Card'
import Seo from '@/components/Seo/Seo'
import ValueCard from '@/features/about/ValueCard/ValueCard'
import TeamCard from '@/features/about/TeamCard/TeamCard'
import ProcessSteps from '@/features/services/ProcessSteps/ProcessSteps'
import { values } from '@/data/values'
import { team } from '@/data/team'
import { processSteps } from '@/data/process'
import { Outlet } from 'react-router'
import './About.css'

export default function About() {
  return (
    <>
      <Seo
        title="About us"
        description="Aenex Tech is a four-person team bringing web engineering, mobile apps, infographics and multimedia production under one roof."
      />

      <PageHeader
        eyebrow="About Aenex Tech"
        title="Where bold ideas meet smart tech"
        subtitle="One team for web, mobile, infographics and multimedia, so your ideas ship as one cohesive experience."
      />

      {/* Story */}
      <Section>
        <div className="about__story">
          <h2 className="about__heading">Our story</h2>
          <p className="about__text">
            Aenex Tech started with a simple realization: great ideas often stall when digital
            execution is fragmented across disconnected vendors. Founded by a tight-knit team of
            four builders, designers, and visual storytellers, we bring web engineering, mobile app
            development, infographics, and multimedia production under one roof.
          </p>
          <p className="about__text">
            Today, Aenex Tech partners with growing businesses and ambitious organizations to turn
            complex concepts into cohesive, high-impact digital experiences from day one.
          </p>
        </div>

        <div className="about__purpose">
          <Card className="about__card">
            <h2 className="about__card-title">Our mission</h2>
            <p className="about__text">
              To empower organizations with unified digital solutions, blending seamless web and
              mobile engineering with compelling visual storytelling to simplify complexity and
              drive measurable growth.
            </p>
          </Card>
          <Card className="about__card">
            <h2 className="about__card-title">Our vision</h2>
            <p className="about__text">
              To become the leading creative technology partner for ambitious brands, recognized
              for setting the standard where intuitive software meets unforgettable visual
              communication.
            </p>
          </Card>
        </div>
      </Section>

      {/* Values */}
      <Section
        title="Core values"
        subtitle="The principles behind every project we take on."
        alt
      >
        <div className="about__grid">
          {values.map((v) => (
            <ValueCard key={v.title} {...v} />
          ))}
        </div>
      </Section>

      {/* Process (reused) */}
      <Section
        title="How we work"
        subtitle="A simple, transparent process from first call to launch day."
      >
        <ProcessSteps steps={processSteps} />
      </Section>

      {/* Team */}
      <Section title="Meet the team" subtitle="The four people behind the work." alt>
        <div className="about__grid about__grid--team">
          {team.map((member) => (
            <TeamCard key={member.id} {...member} />
          ))}
        </div>
      </Section>

      <CtaBand
        title="Want to work with us?"
        text="We would love to hear about your project."
        label="Start a conversation"
      />
      <Outlet />
    </>
  )
}