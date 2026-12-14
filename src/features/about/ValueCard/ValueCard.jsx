import Card from '@/components/ui/Card/Card'
import './ValueCard.css'

export default function ValueCard({ title, text, icon: Icon }) {
  return (
    <Card className="value-card">
      <span className="value-card__icon">
        <Icon size={24} aria-hidden="true" />
      </span>
      <h3 className="value-card__title">{title}</h3>
      <p className="value-card__text">{text}</p>
    </Card>
  )
}