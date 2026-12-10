import { NavLink } from 'react-router-dom'
import { Icon, type IconName } from './Icon'
import './TabBar.css'

const tabs: { to: string; label: string; icon: IconName; unread?: boolean }[] = [
  { to: '/forum', label: 'Forum', icon: 'book' },
  { to: '/events', label: 'Events', icon: 'calendar' },
  { to: '/communities', label: 'Communities', icon: 'users' },
  { to: '/chat', label: 'Chats', icon: 'message', unread: true },
]

/** The app's bottom navigation. */
export function TabBar() {
  return (
    <nav className="tabbar" aria-label="Main">
      {tabs.map((t) => (
        <NavLink key={t.to} to={t.to} className="tabbar__item">
          {({ isActive }) => (
            <>
              <Icon name={t.icon} size={24} strokeWidth={isActive ? 2 : 1.75} />
              {t.label}
              {t.unread && (
                <>
                  <span className="tabbar__dot" aria-hidden="true" />
                  <span className="visually-hidden">, unread messages</span>
                </>
              )}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
