import './Section.css'

export default function Section({ title, subtitle, alt = false, children }) {
  return (
    <section className={`section ${alt ? 'section--alt' : ''}`}>
      <div className="container">
        {(title || subtitle) && (
          <header className="section__header">
            {title && <h2 className="section__title">{title}</h2>}
            {subtitle && <p className="section__subtitle">{subtitle}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}