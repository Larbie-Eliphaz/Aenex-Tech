import { useNavigate, useParams } from 'react-router'
import Button from '@/components/ui/Button/Button'
import PostForm from '@/features/admin/PostForm/PostForm'
import { createPost, getAdminPosts, updatePost } from '@/lib/api'
import { useAsync } from '@/lib/useAsync'

async function findPost(id) {
  const posts = await getAdminPosts()
  return posts.find((p) => p._id === id) ?? null
}

export default function AdminPostEditor() {
  const { id } = useParams() // undefined on /admin/posts/new
  const navigate = useNavigate()
  const { data: post, loading, error } = useAsync(
    () => (id ? findPost(id) : Promise.resolve(null)),
    [id],
  )

  async function save(data) {
    if (id) await updatePost(id, data)
    else await createPost(data)
    navigate('/admin/posts', { state: { notice: id ? 'Post updated.' : 'Post created.' } })
  }

  if (id && loading) return <p className="admin__status">Loading post…</p>

  if (id && error) {
    return <p className="admin__status admin__status--error" role="alert">{error.message}</p>
  }

  if (id && !post) {
    return (
      <div className="admin__status">
        <p>That post doesn't exist.</p>
        <Button href="/admin/posts" variant="outline">Back to posts</Button>
      </div>
    )
  }

  return (
    <>
      <div className="admin__head">
        <h1 className="admin__title">{id ? 'Edit post' : 'New post'}</h1>
      </div>
      <PostForm
        key={id ?? 'new'}
        initial={post}
        onSubmit={save}
        submitLabel={id ? 'Save changes' : 'Create post'}
      />
    </>
  )
}