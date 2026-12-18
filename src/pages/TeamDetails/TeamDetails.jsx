import { useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router'
import { ArrowUpRight, X } from 'lucide-react'
import Button from '@/components/ui/Button/Button'
import Seo from '@/components/Seo/Seo'
import { team } from '@/data/team'
import './TeamDetails.css'

function toExternalUrl(value) {
  if (!value) return null
  const url = /^https?:\/\//i.test(value) ? value : `https://${value}`

  try {
    const parsed = new URL(url)
    return ['http:', 'https:'].includes(parsed.protocol) ? parsed.href : null
  } catch {
    return null
  }
}

export default function TeamDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dialogRef = useRef(null)
  const member = team.find((item) => item.id === id)
  const portfolioUrl = toExternalUrl(member?.portfolio)

  useEffect(() => {
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow

    if (!dialog.open) dialog.showModal()
    document.body.style.overflow = 'hidden'

    const handleCancel = (event) => {
      event.preventDefault()
      navigate('/about')
    }

    dialog.addEventListener('cancel', handleCancel)
    return () => {
      dialog.removeEventListener('cancel', handleCancel)
      document.body.style.overflow = previousOverflow
      if (dialog.open) dialog.close()
    }
  }, [navigate])

  const close = () => navigate('/about')

  return (
    <>
      <Seo
        title={member ? member.name : 'Team member not found'}
        description={member?.role}
      />
      <dialog
        ref={dialogRef}
        className="team-modal"
        aria-labelledby="team-modal-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
      >
        <button className="team-modal__close" type="button" onClick={close} aria-label="Close team member details">
          <X size={20} aria-hidden="true" />
        </button>

        {member ? (
          <>
            {member.photo && (
              <img className="team-modal__image" src={member.photo} alt={member.name} />
            )}
            <div className="team-modal__content">
              <p className="team-modal__role">{member.role}</p>
              <h1 id="team-modal-title" className="team-modal__title">{member.name}</h1>
              <p className="team-modal__description">{member.bio}</p>
              {portfolioUrl && (
                <Button href={portfolioUrl} target="_blank" rel="noopener noreferrer">
                  Visit portfolio <ArrowUpRight size={16} aria-hidden="true" />
                </Button>
              )}
            </div>
          </>
        ) : (
          <div className="team-modal__content">
            <p className="team-modal__role">Unavailable</p>
            <h1 id="team-modal-title" className="team-modal__title">Team member not found</h1>
            <p className="team-modal__description">This team member may have been moved or removed.</p>
            <Button href="/about" variant="outline">Back to team</Button>
          </div>
        )}
      </dialog>
    </>
  )
}
