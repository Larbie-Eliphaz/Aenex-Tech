import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import './TeamCard.css'

function getInitials(name) {
  return name
    .replace(/^(mr|mrs|ms|miss|dr)\.?\s+/i, '') // "Mr. Augustine Appiah" -> "AA"
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

// variant: 'cover' (full-width photo) or 'round' (circular photo)
export default function TeamCard({ id, name, role, bio, photo, variant = 'cover' }) {
  return (
    <article className={`team-card team-card--${variant}`}>
      <div className="team-card__cover">
        {photo ? (
          <img className="team-card__photo" src={photo} alt={name} loading="lazy" />
        ) : (
          <div className="team-card__placeholder" aria-hidden="true">
            {getInitials(name)}
          </div>
        )}
      </div>

      <div className="team-card__body">
        <h3 className="team-card__name">{name}</h3>
        <p className="team-card__role">{role}</p>
        <p className="team-card__bio">{bio}</p>

        <Link to={`/about/${id}`} className="team-card__more">
          Read more
          <ArrowRight size={16} aria-hidden="true" />
          <span className="team-card__sr"> about {name}</span>
        </Link>
      </div>
    </article>
  )
}