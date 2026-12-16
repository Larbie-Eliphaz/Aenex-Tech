import { useEffect, useState } from 'react'
import { Mail, MailOpen, Trash2 } from 'lucide-react'
import Badge from '@/components/ui/Badge/Badge'
import Button from '@/components/ui/Button/Button'
import CategoryFilter from '@/features/portfolio/CategoryFilter/CategoryFilter'
import { useAuth } from '@/features/auth/useAuth'
import { services } from '@/data/services'
import { deleteMessage, getMessages, setMessageRead } from '@/lib/api'
import { formatDateTime } from '@/lib/utils'
import './AdminMessages.css'

const serviceLabel = (id) => services.find((s) => s.id === id)?.title ?? 'Something else'

// Encode the address so a crafted value can't add extra mailto parameters
const replyLink = (email) =>
  `mailto:${encodeURIComponent(email).replace('%40', '@')}?subject=${encodeURIComponent('Re: your enquiry to Aenex Tech')}`

export default function AdminMessages() {
  const { user } = useAuth()

  const [messages, setMessages] = useState(null)
  const [loadError, setLoadError] = useState('')
  const [actionError, setActionError] = useState('')
  const [filter, setFilter] = useState('All')
  const [busyId, setBusyId] = useState(null)

  useEffect(() => {
    let cancelled = false
    getMessages()
      .then((data) => !cancelled && setMessages(data))
      .catch((err) => !cancelled && setLoadError(err.message))
    return () => {
      cancelled = true
    }
  }, [])

  async function run(id, action) {
    setBusyId(id)
    setActionError('')
    try {
      await action()
    } catch (err) {
      setActionError(err.message)
    } finally {
      setBusyId(null)
    }
  }

  function toggleRead(msg) {
    return run(msg._id, async () => {
      const updated = await setMessageRead(msg._id, !msg.read)
      setMessages((list) => list.map((m) => (m._id === updated._id ? updated : m)))
    })
  }

  function remove(msg) {
    if (!window.confirm(`Delete the message from ${msg.name}? This cannot be undone.`)) return
    return run(msg._id, async () => {
      await deleteMessage(msg._id)
      setMessages((list) => list.filter((m) => m._id !== msg._id))
    })
  }

  const unread = messages ? messages.filter((m) => !m.read).length : 0
  const visible = messages ? (filter === 'Unread' ? messages.filter((m) => !m.read) : messages) : []

  return (
    <>
      <div className="admin__head">
        <div>
          <h1 className="admin__title">Messages</h1>
          <p className="admin__subtitle">
            {messages ? `${unread} unread of ${messages.length}` : 'Enquiries from the contact form'}
          </p>
        </div>
      </div>

      {actionError && <p className="admin__alert" role="alert">{actionError}</p>}
      {loadError && <p className="admin__status admin__status--error" role="alert">{loadError}</p>}
      {!messages && !loadError && <p className="admin__status">Loading messages…</p>}

      {messages && (
        <>
          <div className="admin-messages__filters">
            <CategoryFilter categories={['All', 'Unread']} active={filter} onChange={setFilter} />
          </div>

          {visible.length === 0 ? (
            <p className="admin__status">
              {filter === 'Unread' ? 'No unread messages.' : 'No messages yet.'}
            </p>
          ) : (
            <ul className="admin-messages__list">
              {visible.map((msg) => (
                <li
                  key={msg._id}
                  className={`admin-messages__item ${msg.read ? '' : 'admin-messages__item--unread'}`}
                >
                  <header className="admin-messages__top">
                    <div>
                      <p className="admin-messages__name">
                        {msg.name}
                        {!msg.read && <span className="admin-messages__new">New</span>}
                      </p>
                      <p className="admin-messages__email">{msg.email}</p>
                    </div>
                    <div className="admin-messages__meta">
                      <Badge>{serviceLabel(msg.service)}</Badge>
                      <time dateTime={msg.createdAt}>{formatDateTime(msg.createdAt)}</time>
                    </div>
                  </header>

                  <p className="admin-messages__body">{msg.message}</p>

                  <div className="admin-messages__actions">
                    <Button href={replyLink(msg.email)} size="sm">Reply by email</Button>
                    <Button variant="outline" size="sm" disabled={busyId === msg._id} onClick={() => toggleRead(msg)}>
                      {msg.read ? <Mail size={14} aria-hidden="true" /> : <MailOpen size={14} aria-hidden="true" />}
                      {msg.read ? 'Mark unread' : 'Mark read'}
                    </Button>
                    {user.role === 'admin' && (
                      <Button variant="danger" size="sm" disabled={busyId === msg._id} onClick={() => remove(msg)}>
                        <Trash2 size={14} aria-hidden="true" /> Delete
                      </Button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </>
  )
}