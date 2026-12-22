import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { FileText, Inbox, LogOut } from 'lucide-react'
import Logo from '@/components/ui/Logo/Logo'
import Seo from '@/components/Seo/Seo'
import { useAuth } from '@/features/auth/useAuth'
import './AdminLayout.css'

const links = [
  { to: '/admin/posts', label: 'Posts', icon: FileText },
  { to: '/admin/messages', label: 'Messages', icon: Inbox },
]

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const { pathname } = useLocation()

  return (
    <div className="admin">
      <Seo title="Admin" noindex />

      <aside className="admin__sidebar">
        <Link to="/admin/posts" className="admin__brand" aria-label="Admin home">
          <Logo />
          <span className="admin__tag">Admin</span>
        </Link>

        <nav className="admin__nav" aria-label="Admin">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `admin__link ${isActive ? 'admin__link--active' : ''}`}
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="admin__footer">
          <p className="admin__user">
            <strong>{user.name}</strong>
            <span>{user.role}</span>
          </p>
          <Link to="/" className="admin__site">View site</Link>
          <button type="button" className="admin__logout" onClick={logout}>
            <LogOut size={16} aria-hidden="true" /> Log out
          </button>
        </div>
      </aside>

      <main className="admin__main" key={pathname}>
        <Outlet />
      </main>
    </div>
  )
}