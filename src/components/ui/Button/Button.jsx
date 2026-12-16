import { Link } from 'react-router'
import './Button.css'

export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  children,
  ...props
}) {
  const className = `btn btn--${variant} btn--${size}`

  if (href) {
    const external = /^(https?:|mailto:|tel:)/.test(href)
    return external ? (
      <a href={href} className={className} {...props}>{children}</a>
    ) : (
      <Link to={href} className={className} {...props}>{children}</Link>
    )
  }

  return (
    <button className={className} {...props}>
      {children}
    </button>
  )
}