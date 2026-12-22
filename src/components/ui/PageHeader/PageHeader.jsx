import TypewriterText from '@/components/ui/TypewriterText/TypewriterText'
import './PageHeader.css'

export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <header className="page-header">
      <div className="container page-header__inner">
        {eyebrow && (
          <p className="page-header__eyebrow">
            <TypewriterText text={eyebrow} speed={38} startDelay={80} />
          </p>
        )}
        <h1 className="page-header__title">
          <TypewriterText text={title} startDelay={eyebrow ? 500 : 220} />
        </h1>
        {subtitle && (
          <p className="page-header__subtitle">
            <TypewriterText text={subtitle} speed={28} startDelay={1000} />
          </p>
        )}
      </div>
    </header>
  )
}