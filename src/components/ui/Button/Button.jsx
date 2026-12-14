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
    return (
      <a href={href} className={className} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={className} {...props}>
      {children}
    </button>
  )
}