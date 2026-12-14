import { createBrowserRouter } from 'react-router'
import Layout from '@/components/layout/Layout/Layout'
import Home from '@/pages/Home/Home'
import About from '@/pages/About/About'
import Services from '@/pages/Services/Services'
import Portfolio from '@/pages/Portfolio/Portfolio'
import Blog from '@/pages/Blog/Blog'
import BlogPost from '@/pages/BlogPost/BlogPost'
import Contact from '@/pages/Contact/Contact'
import NotFound from '@/pages/NotFound/NotFound'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'services', element: <Services /> },
      { path: 'portfolio', element: <Portfolio /> },
      { path: 'blog', element: <Blog /> },
      { path: 'blog/:slug', element: <BlogPost /> },
      { path: 'contact', element: <Contact /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])