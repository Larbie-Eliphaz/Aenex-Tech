import './ProcessSteps.css'

export default function ProcessSteps({ steps }) {
  return (
    <ol className="process">
      {steps.map((step, i) => (
        <li key={step.title} className="process__step">
          <span className="process__number" aria-hidden="true">{i + 1}</span>
          <h3 className="process__title">{step.title}</h3>
          <p className="process__text">{step.text}</p>
        </li>
      ))}
    </ol>
  )
}