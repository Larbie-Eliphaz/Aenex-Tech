import { useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router'
import { ArrowUpRight, X } from 'lucide-react'
import Badge from '@/components/ui/Badge/Badge'
import Button from '@/components/ui/Button/Button'
import Seo from '@/components/Seo/Seo'
import { projects } from '@/data/projects'
import './ProjectDetails.css'

export default function ProjectDetails() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const dialogRef = useRef(null)
  const project = projects.find((item) => item.slug === slug)

  useEffect(() => {
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow

    if (!dialog.open) dialog.showModal()
    document.body.style.overflow = 'hidden'

    const handleCancel = (event) => {
      event.preventDefault()
      navigate('/portfolio')
    }

    dialog.addEventListener('cancel', handleCancel)
    return () => {
      dialog.removeEventListener('cancel', handleCancel)
      document.body.style.overflow = previousOverflow
      if (dialog.open) dialog.close()
    }
  }, [navigate])

  const close = () => navigate('/portfolio')

  return (
    <>
      <Seo
        title={project ? project.title : 'Project not found'}
        description={project?.description || project?.summary}
      />
      <dialog
        ref={dialogRef}
        className="project-modal"
        aria-labelledby="project-modal-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
      >
        <button className="project-modal__close" type="button" onClick={close} aria-label="Close project details">
          <X size={20} aria-hidden="true" />
        </button>

        {project ? (
          <>
            {project.image && (
              <img className="project-modal__image" src={project.image} alt={project.imageAlt || ''} />
            )}
            <div className="project-modal__content">
              <Badge>{project.category}</Badge>
              <h1 id="project-modal-title" className="project-modal__title">{project.title}</h1>
              <p className="project-modal__description">
                {project.description || project.summary}
              </p>
              <ul className="project-modal__tags" aria-label="Project features">
                {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              {project.hostedUrl && (
                <Button href={project.hostedUrl} target="_blank" rel="noopener noreferrer">
                  Visit live project <ArrowUpRight size={16} aria-hidden="true" />
                </Button>
              )}
            </div>
          </>
        ) : (
          <div className="project-modal__content">
            <p className="project-modal__eyebrow">Unavailable</p>
            <h1 id="project-modal-title" className="project-modal__title">Project not found</h1>
            <p className="project-modal__description">This project may have been moved or removed.</p>
            <Button href="/portfolio" variant="outline">Back to portfolio</Button>
          </div>
        )}
      </dialog>
    </>
  )
}
