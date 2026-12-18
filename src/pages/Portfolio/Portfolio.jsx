import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Section from "@/components/ui/Section/Section";
import CtaBand from "@/components/ui/CtaBand/CtaBand";
import CategoryFilter from "@/features/portfolio/CategoryFilter/CategoryFilter";
import ProjectCard from "@/features/portfolio/ProjectCard/ProjectCard";
import { projects } from "@/data/projects";
import Seo from '@/components/Seo/Seo'
import { Outlet } from 'react-router'
import "./Portfolio.css";

const categories = ["All", ...new Set(projects.map((p) => p.category))];

export default function Portfolio() {
  const [active, setActive] = useState("All");

  const visible =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <Seo
        title="Portfolio"
        description="Websites, web apps, mobile apps and creative projects built and shipped by Aenex Tech."
      />
      <PageHeader
        eyebrow="Our work"
        title="Projects we've built and shipped"
        subtitle="A selection of websites, apps and creative work for our clients."
      />

      <Section>
        <CategoryFilter
          categories={categories}
          active={active}
          onChange={setActive}
        />

        <div className="portfolio__grid">
          {visible.map((p) => (
            <ProjectCard key={p.id} {...p} />
          ))}
        </div>

        <p className="portfolio__count" aria-live="polite">
          Showing {visible.length}{" "}
          {visible.length === 1 ? "project" : "projects"}
        </p>
      </Section>

      <CtaBand
        title="Want to see your project here?"
        text="Let's talk about what you want to build."
        label="Start a project"
      />
      <Outlet />
    </>
  );
}
