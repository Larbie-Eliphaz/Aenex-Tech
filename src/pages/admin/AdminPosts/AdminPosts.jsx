import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { Eye, EyeOff, Pencil, Plus, Trash2 } from 'lucide-react'
import Button from '@/components/ui/Button/Button'
import { useAuth } from '@/features/auth/useAuth'
import { deletePost, getAdminPosts, updatePost } from '@/lib/api'
import { formatDate } from '@/lib/utils'
import './AdminPosts.css'

export default function AdminPosts() {
  const { user } = useAuth()
  const notice = useLocation().state?.notice

  const [posts, setPosts] = useState(null)
  const [loadError, setLoadError] = useState('')
  const [actionError, setActionError] = useState('')
  const [busyId, setBusyId] = useState(null)

  useEffect(() => {
    let cancelled = false
    getAdminPosts()
      .then((data) => !cancelled && setPosts(data))
      .catch((err) => !cancelled && setLoadError(err.message))
    return () => {
      cancelled = true
    }
  }, [])

  // Runs one action for one post, with a busy flag and error handling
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

  function toggleStatus(post) {
    const next = post.status === 'published' ? 'draft' : 'published'
    return run(post._id, async () => {
      const updated = await updatePost(post._id, { status: next })
      setPosts((list) => list.map((p) => (p._id === updated._id ? updated : p)))
    })
  }

  function remove(post) {
    if (!window.confirm(`Delete "${post.title}"? This cannot be undone.`)) return
    return run(post._id, async () => {
      await deletePost(post._id)
      setPosts((list) => list.filter((p) => p._id !== post._id))
    })
  }

  return (
    <>
      <div className="admin__head">
        <div>
          <h1 className="admin__title">Posts</h1>
          <p className="admin__subtitle">{posts ? `${posts.length} in total` : 'Manage your blog'}</p>
        </div>
        <Button href="/admin/posts/new">
          <Plus size={18} aria-hidden="true" /> New post
        </Button>
      </div>

      {notice && <p className="admin__notice" role="status">{notice}</p>}
      {actionError && <p className="admin__alert" role="alert">{actionError}</p>}

      {loadError && <p className="admin__status admin__status--error" role="alert">{loadError}</p>}
      {!posts && !loadError && <p className="admin__status">Loading posts…</p>}

      {posts && posts.length === 0 && (
        <p className="admin__status">No posts yet. Create your first one.</p>
      )}

      {posts && posts.length > 0 && (
        <div className="admin-posts__wrap">
          <table className="admin-posts__table">
            <thead>
              <tr>
                <th scope="col">Title</th>
                <th scope="col">Category</th>
                <th scope="col">Status</th>
                <th scope="col">Created</th>
                <th scope="col"><span className="admin-posts__sr">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => {
                const published = post.status === 'published'
                const busy = busyId === post._id
                return (
                  <tr key={post._id}>
                    <td>
                      <p className="admin-posts__name">{post.title}</p>
                      <p className="admin-posts__slug">/blog/{post.slug}</p>
                    </td>
                    <td>{post.category}</td>
                    <td>
                      <span className={`admin-posts__status admin-posts__status--${post.status}`}>
                        {published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td>{formatDate(post.createdAt)}</td>
                    <td>
                      <div className="admin-posts__actions">
                        <Button href={`/admin/posts/${post._id}/edit`} variant="outline" size="sm">
                          <Pencil size={14} aria-hidden="true" /> Edit
                        </Button>
                        <Button variant="outline" size="sm" disabled={busy} onClick={() => toggleStatus(post)}>
                          {published ? <EyeOff size={14} aria-hidden="true" /> : <Eye size={14} aria-hidden="true" />}
                          {published ? 'Unpublish' : 'Publish'}
                        </Button>
                        {user.role === 'admin' && (
                          <Button variant="danger" size="sm" disabled={busy} onClick={() => remove(post)}>
                            <Trash2 size={14} aria-hidden="true" /> Delete
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}