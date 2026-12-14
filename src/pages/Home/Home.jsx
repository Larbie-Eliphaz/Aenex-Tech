import Button from '@/components/ui/Button/Button'
import Section from '@/components/ui/Section/Section'
import ServiceCard from '@/features/services/ServiceCard/ServiceCard'
import ProjectCard from '@/features/portfolio/ProjectCard/ProjectCard'
import { services } from '@/data/services'
import { projects } from '@/data/projects'
import './Home.css'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="home-hero">
        <div className="container home-hero__inner">
          <p className="home-hero__eyebrow">Aenex Tech</p>
          <h1 className="home-hero__title">
            Where <span className="home-hero__highlight">bold ideas</span> meet smart tech
          </h1>
          <p className="home-hero__text">
            We design and build websites, web and mobile apps, and multimedia content,
            then deploy and maintain them so you can focus on growing.
          </p>
          <div className="home-hero__actions">
            <Button href="/contact" variant="accent" size="lg">Start a project</Button>
            <Button href="/portfolio" variant="outline" size="lg">See our work</Button>
          </div>
        </div>
      </section>

      {/* Services preview */}
      <Section
        title="What we do"
        subtitle="From the first sketch to a live, maintained product, we cover the full journey."
      >
        <div className="home__grid">
          {services.map((s) => (
            <ServiceCard key={s.id} title={s.title} description={s.description} icon={s.icon} />
          ))}
        </div>
        <div className="home__more">
          <Button href="/services" variant="outline">Explore all services</Button>
        </div>
      </Section>

      {/* Featured work */}
      <Section
        title="Featured work"
        subtitle="A few things we've built and shipped."
        alt
      >
        <div className="home__grid">
          {projects.map((p) => (
            <ProjectCard key={p.id} {...p} />
          ))}
        </div>
        <div className="home__more">
          <Button href="/portfolio" variant="outline">View full portfolio</Button>
        </div>
      </Section>

      {/* Call to action */}
      <section className="home-cta">
        <div className="container home-cta__inner">
          <h2 className="home-cta__title">Have an idea? Let's build it.</h2>
          <p className="home-cta__text">Tell us what you're working on and we'll get back to you.</p>
          <Button href="/contact" variant="accent" size="lg">Get in touch</Button>
        </div>
      </section>
    </>
  )
}