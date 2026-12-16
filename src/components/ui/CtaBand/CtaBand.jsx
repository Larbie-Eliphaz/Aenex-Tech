import Button from '@/components/ui/Button/Button'
import './CtaBand.css'

export default function CtaBand({
  title = "Have an idea? Let's build it.",
  text = "Tell us what you're working on and we'll get back to you.",
  label = 'Get in touch',
  href = '/contact',
}) {
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        <h2 className="cta-band__title">{title}</h2>
        <p className="cta-band__text">{text}</p>
        <Button href={href} variant="accent" size="lg">{label}</Button>
      </div>
    </section>
  )
}