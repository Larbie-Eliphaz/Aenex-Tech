import { useMemo, useState } from "react";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Section from "@/components/ui/Section/Section";
import CtaBand from "@/components/ui/CtaBand/CtaBand";
import CategoryFilter from "@/features/portfolio/CategoryFilter/CategoryFilter";
import PostCard from "@/features/blog/PostCard/PostCard";
import { getPosts } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import Seo from '@/components/Seo/Seo'
import "./Blog.css";

export default function Blog() {
  const { data: posts, loading, error } = useAsync(getPosts);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => ["All", ...new Set((posts ?? []).map((p) => p.category))],
    [posts],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (posts ?? []).filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      const matchesQuery =
        !q ||
        `${p.title} ${p.excerpt} ${p.tags.join(" ")}`.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [posts, category, query]);

  return (
    <>
      <Seo
        title="Blog"
        description="Project write-ups, lessons and practical tips on design, development and deployment from the Aenex Tech team."
      />
      <PageHeader
        eyebrow="The Aenex blog"
        title="Updates, projects and lessons"
        subtitle="What we have built, what we have learned and how we do it."
      />

      <Section>
        {loading && <p className="blog__status">Loading posts…</p>}

        {error && (
          <p className="blog__status blog__status--error" role="alert">
            Something went wrong loading the posts. Please try again later.
          </p>
        )}

        {posts && (
          <>
            <div className="blog__tools">
              <label className="blog__search">
                <span className="blog__sr">Search posts</span>
                <input
                  type="search"
                  placeholder="Search posts…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
              <CategoryFilter
                categories={categories}
                active={category}
                onChange={setCategory}
              />
            </div>

            {visible.length > 0 ? (
              <div className="blog__grid">
                {visible.map((p) => (
                  <PostCard key={p._id} {...p} />
                ))}
              </div>
            ) : (
              <p className="blog__status">No posts match your search.</p>
            )}
          </>
        )}
      </Section>

      <CtaBand
        title="Have a project in mind?"
        text="Tell us about it and we might feature it here next."
        label="Start a project"
      />
    </>
  );
}
