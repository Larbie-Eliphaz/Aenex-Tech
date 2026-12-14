import './TeamCard.css'

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export default function TeamCard({ name, role, bio, photo }) {
  return (
    <article className="team-card">
      {photo ? (
        <img className="team-card__photo" src={photo} alt={name} />
      ) : (
        <div className="team-card__avatar" aria-hidden="true">{getInitials(name)}</div>
      )}
      <h3 className="team-card__name">{name}</h3>
      <p className="team-card__role">{role}</p>
      <p className="team-card__bio">{bio}</p>
    </article>
  )
}