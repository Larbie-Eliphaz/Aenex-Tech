import './PageHeader.css'

export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <header className="page-header">
      <div className="container page-header__inner">
        {eyebrow && <p className="page-header__eyebrow">{eyebrow}</p>}
        <h1 className="page-header__title">{title}</h1>
        {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
      </div>
    </header>
  )
}