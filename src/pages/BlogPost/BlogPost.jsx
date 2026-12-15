import { Link, useParams } from "react-router";
import { ArrowLeft } from "lucide-react";
import Badge from "@/components/ui/Badge/Badge";
import Button from "@/components/ui/Button/Button";
import CtaBand from "@/components/ui/CtaBand/CtaBand";
import { getPostBySlug } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { formatDate } from "@/lib/utils";
import "./BlogPost.css";

export default function BlogPost() {
  const { slug } = useParams();
  const {
    data: post,
    loading,
    error,
  } = useAsync(() => getPostBySlug(slug), [slug]);

  if (loading) {
    return (
      <>
        <Seo title="Loading post" noindex />
        <p className="container post__status">Loading post…</p>
      </>
    );
  }

  if (error) {
    return (
      
      <p className="container post__status" role="alert">
        Something went wrong loading this post.
      </p>
    );
  }

  if (!post) {
    return (
      <section className="container post__status">
      <Seo title="Post not found" noindex />
        <h1>Post not found</h1>
        <p>This post doesn't exist or may have been removed.</p>
        <Button href="/blog">Back to the blog</Button>
      </section>
    );
  }

  return (
    <>
      <Seo title={post.title} description={post.excerpt} path={`/blog/${post.slug}`} />
      <article className="post">
        <div className="container post__inner">
          <Link to="/blog" className="post__back">
            <ArrowLeft size={18} aria-hidden="true" /> All posts
          </Link>

          <header className="post__header">
            <Badge>{post.category}</Badge>
            <h1 className="post__title">{post.title}</h1>
            <p className="post__meta">
              {post.author} ·{" "}
              <time dateTime={post.createdAt}>
                {formatDate(post.createdAt)}
              </time>
            </p>
          </header>

          <div className="post__content">
            {post.content.split("\n\n").map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <ul className="post__tags">
            {post.tags.map((tag) => (
              <li key={tag}>#{tag}</li>
            ))}
          </ul>
        </div>
      </article>

      <CtaBand />
    </>
  );
}
