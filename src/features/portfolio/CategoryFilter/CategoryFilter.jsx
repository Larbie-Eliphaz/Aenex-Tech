import './CategoryFilter.css'

export default function CategoryFilter({ categories, active, onChange }) {
  return (
    <div className="filter" role="group" aria-label="Filter projects by category">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={`filter__btn ${active === category ? 'filter__btn--active' : ''}`}
          aria-pressed={active === category}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}