import Card from '@/components/ui/Card/Card'
import './ServiceCard.css'

export default function ServiceCard({ title, description, icon: Icon }) {
  return (
    <Card className="service-card">
      <span className="service-card__icon">
        <Icon size={24} aria-hidden="true" />
      </span>
      <h3 className="service-card__title">{title}</h3>
      <p className="service-card__text">{description}</p>
    </Card>
  )
}