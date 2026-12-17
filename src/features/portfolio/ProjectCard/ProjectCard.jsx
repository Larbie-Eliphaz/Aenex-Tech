import { Link } from "react-router";
import Badge from "@/components/ui/Badge/Badge";
import "./ProjectCard.css";

export default function ProjectCard({
  slug,
  title,
  category,
  summary,
  tags,
  image,
  imageAlt,
  accent = "indigo",
  showLink = true,
}) {
  return (
    <article className="project-card">
      <div className={`project-card__cover project-card__cover--${accent}`}>
        {image ? (
          <img className="project-card__image" src={image} alt={imageAlt || ''} loading="lazy" />
        ) : (
          <span className="project-card__initial" aria-hidden="true">
            {title.charAt(0)}
          </span>
        )}
      </div>
      <div className="project-card__body">
        <Badge>{category}</Badge>
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__text">{summary}</p>
        <ul className="project-card__tags">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        {showLink && (
          <Link to={`/portfolio/${slug}`} className="project-card__link">
            View project →
          </Link>
        )}
      </div>
    </article>
  );
}
