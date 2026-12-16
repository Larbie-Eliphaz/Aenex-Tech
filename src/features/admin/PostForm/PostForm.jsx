import { useId, useState } from 'react'
import Button from '@/components/ui/Button/Button'
import './PostForm.css'

const CATEGORIES = [
  'Company News',
  'Web Apps',
  'Mobile Apps',
  'Design',
  'Website Building',
  'Website Maintenance',
  'Cloud Deployment',
]

function toForm(post) {
  if (!post) {
    return {
      title: '', slug: '', excerpt: '', category: '', tags: '',
      author: '', accent: 'indigo', status: 'draft', content: '',
    }
  }
  return {
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    category: post.category,
    tags: post.tags.join(', '),
    author: post.author ?? '',
    accent: post.accent,
    status: post.status,
    content: post.content,
  }
}

function toPayload(v, isEdit) {
  const payload = {
    title: v.title.trim(),
    excerpt: v.excerpt.trim(),
    category: v.category.trim(),
    content: v.content.trim(),
    accent: v.accent,
    status: v.status,
    tags: v.tags.split(',').map((t) => t.trim()).filter(Boolean),
  }
  if (v.author.trim()) payload.author = v.author.trim()
  if (isEdit && v.slug.trim()) payload.slug = v.slug.trim()
  return payload
}

function validate(v) {
  const errors = {}
  if (!v.title.trim()) errors.title = 'Please enter a title.'
  else if (v.title.trim().length > 150) errors.title = 'Title cannot exceed 150 characters.'
  if (!v.excerpt.trim()) errors.excerpt = 'Please write a short excerpt.'
  else if (v.excerpt.trim().length > 300) errors.excerpt = 'Excerpt cannot exceed 300 characters.'
  if (!v.category.trim()) errors.category = 'Please choose or type a category.'
  if (!v.content.trim()) errors.content = 'Please write the post content.'
  return errors
}

export default function PostForm({ initial = null, onSubmit, submitLabel = 'Save post' }) {
  const uid = useId()
  const isEdit = Boolean(initial)

  const [values, setValues] = useState(() => toForm(initial))
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [serverError, setServerError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }))
  }

  async function handleSubmit(e) {
    e.preventDefault()

    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      document.getElementById(`${uid}-${Object.keys(found)[0]}`)?.focus()
      return
    }

    setSaving(true)
    setServerError('')
    try {
      await onSubmit(toPayload(values, isEdit)) // the page navigates away on success
    } catch (err) {
      setServerError(err.message)
      setSaving(false)
    }
  }

  const field = (name) => ({
    id: `${uid}-${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${uid}-${name}-error` : undefined,
  })

  const error = (name) =>
    errors[name] && (
      <span id={`${uid}-${name}-error`} className="post-form__error">{errors[name]}</span>
    )

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <div className="post-form__field">
        <label htmlFor={`${uid}-title`}>Title</label>
        <input type="text" {...field('title')} />
        {error('title')}
      </div>

      <div className="post-form__field">
        <label htmlFor={`${uid}-excerpt`}>Excerpt</label>
        <textarea rows="3" {...field('excerpt')} />
        <span className="post-form__hint">
          Shown on blog cards and in search results. {values.excerpt.length}/300
        </span>
        {error('excerpt')}
      </div>

      <div className="post-form__row">
        <div className="post-form__field">
          <label htmlFor={`${uid}-category`}>Category</label>
          <input type="text" list={`${uid}-categories`} autoComplete="off" {...field('category')} />
          <datalist id={`${uid}-categories`}>
            {CATEGORIES.map((c) => <option key={c} value={c} />)}
          </datalist>
          {error('category')}
        </div>

        <div className="post-form__field">
          <label htmlFor={`${uid}-tags`}>Tags</label>
          <input type="text" {...field('tags')} />
          <span className="post-form__hint">Separate with commas, up to 10.</span>
        </div>
      </div>

      <div className="post-form__row post-form__row--3">
        <div className="post-form__field">
          <label htmlFor={`${uid}-status`}>Status</label>
          <select {...field('status')}>
            <option value="draft">Draft (hidden)</option>
            <option value="published">Published (live)</option>
          </select>
        </div>

        <div className="post-form__field">
          <label htmlFor={`${uid}-accent`}>Cover colour</label>
          <select {...field('accent')}>
            <option value="indigo">Indigo</option>
            <option value="orange">Orange</option>
            <option value="teal">Teal</option>
          </select>
        </div>

        <div className="post-form__field">
          <label htmlFor={`${uid}-author`}>Author name</label>
          <input type="text" {...field('author')} />
          <span className="post-form__hint">Empty uses your account name.</span>
        </div>
      </div>

      {isEdit && (
        <div className="post-form__field">
          <label htmlFor={`${uid}-slug`}>URL slug</label>
          <input type="text" {...field('slug')} />
          <span className="post-form__hint">
            Changing this breaks links that were already shared. Leave it alone unless you must.
          </span>
        </div>
      )}

      <div className="post-form__field">
        <label htmlFor={`${uid}-content`}>Content</label>
        <textarea rows="14" {...field('content')} />
        <span className="post-form__hint">Leave a blank line between paragraphs.</span>
        {error('content')}
      </div>

      {serverError && <p className="post-form__alert" role="alert">{serverError}</p>}

      <div className="post-form__actions">
        <Button type="submit" disabled={saving}>{saving ? 'Saving…' : submitLabel}</Button>
        <Button href="/admin/posts" variant="outline">Cancel</Button>
      </div>
    </form>
  )
}