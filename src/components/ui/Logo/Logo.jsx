import './Logo.css'

const Logo = ({ light = false }) => {
  return (
    <span className={`logo ${light ? 'logo--light' : ''}`}>
      <svg className="logo__mark" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="currentColor" />
        <path d="M9 23 16 9l7 14h-4l-3-6-3 6H9Z" fill="#fff" />
      </svg>
      <span className="logo__text">
        Aenex <span className="logo__accent">Tech</span>
      </span>
    </span>
  )
}

export default Logo;