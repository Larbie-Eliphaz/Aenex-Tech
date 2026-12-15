import { Link } from 'react-router'
import Badge from '@/components/ui/Badge/Badge'
import { formatDate } from '@/lib/utils'
import './PostCard.css'

export default function PostCard({ title, slug, excerpt, category, author, createdAt, accent = 'indigo' }) {
  return (
    <article className="post-card">
      <Link to={`/blog/${slug}`} className="post-card__cover-link" aria-hidden="true" tabIndex={-1}>
        <div className={`post-card__cover post-card__cover--${accent}`}>
          <span className="post-card__initial">{title.charAt(0)}</span>
        </div>
      </Link>

      <div className="post-card__body">
        <Badge>{category}</Badge>
        <h3 className="post-card__title">
          <Link to={`/blog/${slug}`}>{title}</Link>
        </h3>
        <p className="post-card__text">{excerpt}</p>
        <p className="post-card__meta">
          {author} · <time dateTime={createdAt}>{formatDate(createdAt)}</time>
        </p>
      </div>
    </article>
  )
}