import Logo from '@/components/ui/Logo/Logo'
import Button from '@/components/ui/Button/Button'
import Badge from '@/components/ui/Badge/Badge'
import Card from '@/components/ui/Card/Card'
import Section from '@/components/ui/Section/Section'

export default function App() {
  return (
    <>
      <div className="container" style={{ padding: '1rem 0' }}>
        <Logo />
      </div>

      <Section title="Design System" subtitle="Where bold ideas meet smart tech">
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button>Primary</Button>
          <Button variant="accent">Accent</Button>
          <Button variant="outline">Outline</Button>
          <Button size="lg" href="#">Link Button</Button>
        </div>
      </Section>

      <Section title="Cards" alt>
        <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(16rem, 1fr))' }}>
          <Card><Badge>Web Apps</Badge><h3>Sample card</h3><p>Hover me.</p></Card>
          <Card><Badge>Mobile</Badge><h3>Sample card</h3><p>Hover me.</p></Card>
        </div>
      </Section>
    </>
  )
}