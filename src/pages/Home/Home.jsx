import { useEffect, useRef } from "react";
import Button from "@/components/ui/Button/Button";
import Section from "@/components/ui/Section/Section";
import ServiceCard from "@/features/services/ServiceCard/ServiceCard";
import ProjectCard from "@/features/portfolio/ProjectCard/ProjectCard";
import CtaBand from "@/components/ui/CtaBand/CtaBand";
import Seo from '@/components/Seo/Seo'
import TypewriterText from '@/components/ui/TypewriterText/TypewriterText'
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import "./Home.css";

const testimonials = [
  { quote: "Aenex turned a rough idea into a polished product our whole team can use.", name: "Ama Mensah", role: "Operations Lead" },
  { quote: "The process was clear, responsive and focused on what mattered to users.", name: "Kojo Asare", role: "Founder" },
  { quote: "They brought strong visual thinking and reliable engineering to every stage.", name: "Naa Quaye", role: "Marketing Director" },
  { quote: "Our new platform is faster, clearer and much easier for customers to navigate.", name: "David Owusu", role: "Product Manager" },
  { quote: "We felt supported beyond launch. Updates were thoughtful and dependable.", name: "Zara Bello", role: "Creative Director" },
  { quote: "A genuinely collaborative team that understood both the business and the brief.", name: "Maya Thompson", role: "Startup Advisor" },
];

export default function Home() {
  const mockupSectionRef = useRef(null);
  const mockupRefs = useRef([]);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return undefined;

    let frame;
    const updateMockups = () => {
      const section = mockupSectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      const distances = [-210, 170, -260];
      mockupRefs.current.forEach((mockup, index) => {
        if (!mockup) return;
        mockup.style.transform = `translate3d(${(progress - 0.5) * distances[index]}px, 0, 0)`;
      });
    };
    const onScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateMockups);
    };

    updateMockups();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <Seo />
      {/* Hero */}
      <section className="home-hero">
        <div className="container home-hero__inner">
          <p className="home-hero__eyebrow">
            <TypewriterText text="Aenex Tech" speed={38} startDelay={80} />
          </p>
          <h1 className="home-hero__title">
            <TypewriterText
              text="Where bold ideas meet smart tech"
              startDelay={500}
            />
          </h1>
          <p className="home-hero__text">
            <TypewriterText
              text="We design and build websites, web and mobile apps, and multimedia content, then deploy and maintain them so you can focus on growing."
              speed={18}
              startDelay={1550}
            />
          </p>
          <div className="home-hero__actions">
            <Button href="/contact" variant="accent" size="lg">
              Start a project
            </Button>
            <Button href="/portfolio" variant="outline" size="lg">
              See our work
            </Button>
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
            <ServiceCard
              key={s.id}
              title={s.title}
              description={s.description}
              icon={s.icon}
            />
          ))}
        </div>
        <div className="home__more">
          <Button href="/services" variant="outline">
            Explore all services
          </Button>
        </div>
      </Section>

      <section className="home-platforms" ref={mockupSectionRef}>
        <div className="container">
          <header className="home-platforms__header">
            <p>Built for real-world use</p>
            <h2>One team, every digital touchpoint</h2>
          </header>
          <div className="home-platforms__stage">
            <article className="platform-mockup platform-mockup--left" ref={(node) => { mockupRefs.current[0] = node; }}>
              <div className="platform-mockup__chrome"><i /><i /><i /></div>
              <div className="platform-mockup__body platform-mockup__body--dashboard">
                <aside><b /><b /><b /><b /></aside>
                <div><span /><strong>Overview</strong><div className="platform-mockup__cards"><i /><i /><i /></div></div>
              </div>
            </article>
            <article className="platform-mockup platform-mockup--center" ref={(node) => { mockupRefs.current[1] = node; }}>
              <div className="platform-mockup__phone">
                <div className="platform-mockup__phone-speaker" />
                <span className="platform-mockup__phone-pill" />
                <strong>Good morning</strong>
                <div className="platform-mockup__phone-chart" />
                <div className="platform-mockup__phone-actions"><i /><i /><i /></div>
              </div>
            </article>
            <article className="platform-mockup platform-mockup--right" ref={(node) => { mockupRefs.current[2] = node; }}>
              <div className="platform-mockup__chrome"><i /><i /><i /></div>
              <div className="platform-mockup__body platform-mockup__body--store">
                <nav><b /><b /><b /></nav>
                <strong>Featured work</strong>
                <div className="platform-mockup__products"><i /><i /><i /></div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="home-testimonials">
        <div className="home-testimonials__heading">
          <p>Client perspectives</p>
          <h2>What it feels like to work together</h2>
        </div>
        <div className="testimonial-lanes">
          {[0, 1, 2].map((lane) => (
            <div className={`testimonial-lane testimonial-lane--${lane + 1}`} key={lane}>
              <div className="testimonial-lane__track">
                {[...testimonials, ...testimonials].map((testimonial, index) => (
                  <blockquote className="testimonial-card" key={`${testimonial.name}-${index}`}>
                    <p>“{testimonial.quote}”</p>
                    <footer><strong>{testimonial.name}</strong><span>{testimonial.role}</span></footer>
                  </blockquote>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured work */}
      <Section
        title="Featured work"
        subtitle="A few things we've built and shipped."
        alt
      >
        <div className="home__grid">
          {projects.slice(0, 3).map((p) => (
            <ProjectCard key={p.id} {...p} />
          ))}
        </div>
        <div className="home__more">
          <Button href="/portfolio" variant="outline">
            View full portfolio
          </Button>
        </div>
      </Section>

      {/* Call to action */}
      <CtaBand />
    </>
  );
}
