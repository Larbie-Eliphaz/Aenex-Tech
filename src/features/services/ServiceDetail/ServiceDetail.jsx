import { Check } from 'lucide-react'
import Button from '@/components/ui/Button/Button'
import './ServiceDetail.css'

export default function ServiceDetail({
  id,
  title,
  longDescription,
  includes,
  icon: Icon,
  reverse = false,
}) {
  return (
    <article
      id={id}
      className={`service-detail ${reverse ? 'service-detail--reverse' : ''}`}
    >
      <div className="service-detail__intro">
        <span className="service-detail__icon">
          <Icon size={28} aria-hidden="true" />
        </span>
        <h2 className="service-detail__title">{title}</h2>
        <p className="service-detail__text">{longDescription}</p>
        <Button href={`/contact?service=${id}`} variant="outline" size="sm">Request this service</Button>
      </div>

      <div className="service-detail__panel">
        <h3 className="service-detail__subtitle">What's included</h3>
        <ul className="service-detail__list">
          {includes.map((item) => (
            <li key={item}>
              <Check size={18} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}