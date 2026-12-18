import { createBrowserRouter, Navigate } from 'react-router'
import Layout from '@/components/layout/Layout/Layout'
import RequireAuth from '@/features/auth/RequireAuth'

const page = (loader) => async () => ({ Component: (await loader()).default })

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, lazy: page(() => import('@/pages/Home/Home')) },
      {
        path: 'about',
        lazy: page(() => import('@/pages/About/About')),
        children: [
          { path: ':id', lazy: page(() => import('@/pages/TeamDetails/TeamDetails')) },
        ],
      },
      { path: 'services', lazy: page(() => import('@/pages/Services/Services')) },
      {
        path: 'portfolio',
        lazy: page(() => import('@/pages/Portfolio/Portfolio')),
        children: [
          { path: ':slug', lazy: page(() => import('@/pages/ProjectDetails/ProjectDetails')) },
        ],
      },
      { path: 'blog', lazy: page(() => import('@/pages/Blog/Blog')) },
      { path: 'blog/:slug', lazy: page(() => import('@/pages/BlogPost/BlogPost')) },
      { path: 'contact', lazy: page(() => import('@/pages/Contact/Contact')) },
      { path: '*', lazy: page(() => import('@/pages/NotFound/NotFound')) },
    ],
  },

  // Admin area: no public navbar or footer
  { path: '/admin/login', lazy: page(() => import('@/pages/admin/AdminLogin/AdminLogin')) },
  {
    path: '/admin',
    element: <RequireAuth />,
    children: [
      {
        lazy: page(() => import('@/components/layout/AdminLayout/AdminLayout')),
        children: [
          { index: true, element: <Navigate to="posts" replace /> },
          { path: 'posts', lazy: page(() => import('@/pages/admin/AdminPosts/AdminPosts')) },
          { path: 'posts/new', lazy: page(() => import('@/pages/admin/AdminPostEditor/AdminPostEditor')) },
          { path: 'posts/:id/edit', lazy: page(() => import('@/pages/admin/AdminPostEditor/AdminPostEditor')) },
          { path: 'messages', lazy: page(() => import('@/pages/admin/AdminMessages/AdminMessages')) },
        ],
      },
    ],
  },
])