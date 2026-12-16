import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Section from "@/components/ui/Section/Section";
import CtaBand from "@/components/ui/CtaBand/CtaBand";
import ValueCard from "@/features/about/ValueCard/ValueCard";
import TeamCard from "@/features/about/TeamCard/TeamCard";
import ProcessSteps from "@/features/services/ProcessSteps/ProcessSteps";
import { values } from "@/data/values";
import { team } from "@/data/team";
import { processSteps } from "@/data/process";
import Seo from '@/components/Seo/Seo'
import "./About.css";

export default function About() {
  return (
    <>
      <Seo
        title="About us"
        description="Meet Aenex Tech, a startup combining creative design and solid engineering to turn bold ideas into reliable digital products."
      />
      <PageHeader
        eyebrow="About Aenex Tech"
        title="Where bold ideas meet smart tech"
        subtitle="We are a startup technology company helping businesses and creators build their presence online."
      />

      {/* Mission and story */}
      <Section>
        <div className="about__story">
          <div>
            <h2 className="about__heading">Our mission</h2>
            <p className="about__text">
              To turn bold ideas into reliable digital products. We combine
              creative design with solid engineering so businesses of any size
              can look professional and run smoothly online.
            </p>
          </div>
          <div>
            <h2 className="about__heading">Our story</h2>
            <p className="about__text">
              Aenex Tech started with a simple belief: good design and good code
              belong together. Today we offer infographics and multimedia,
              websites, web and mobile apps, maintenance and cloud deployment,
              so our clients have one team for the whole journey.
            </p>
            <p className="about__text">
              Replace this paragraph with your real founding story when you are
              ready.
            </p>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section
        title="What we stand for"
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
      <Section title="Meet the team" subtitle="The people behind the work." alt>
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
    </>
  );
}
