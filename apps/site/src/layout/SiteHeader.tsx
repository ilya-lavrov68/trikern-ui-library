import { NavLink, Link } from 'react-router-dom'
import { Logo, IconButton, Popover, PopoverTrigger, PopoverContent, PopoverClose, useTheme } from '@trikern/react'
import { HamburgerMenuIcon, HomeIcon, BookIcon, SunIcon, MoonIcon } from '@solar-icons/react/linear'

const navItems = [
  { to: '/', label: 'Home', icon: HomeIcon, end: true },
  { to: '/docs', label: 'Docs', icon: BookIcon, end: false },
]

export function SiteHeader() {
  const { theme, toggle } = useTheme()

  return (
    <header className="sticky top-0 z-[var(--tk-z-sticky)] site-header-border bg-[color:var(--tk-glass-bg)] backdrop-blur-[var(--blur-glass)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Brand */}
        <Link to="/" className="shrink-0 rounded-lg py-1 transition-opacity hover:opacity-80">
          <Logo suffix />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[color:var(--tk-primary-soft)] text-[color:var(--tk-text-primary)]'
                    : 'text-[color:var(--tk-text-secondary)] hover:text-[color:var(--tk-text-primary)]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1">
          <IconButton
            variant="ghost"
            size="md"
            icon={theme === 'dark' ? SunIcon : MoonIcon}
            label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            onClick={toggle}
          />

          {/* Mobile nav — popover from the top */}
          <Popover>
            <PopoverTrigger asChild>
              <IconButton
                variant="ghost"
                size="md"
                icon={HamburgerMenuIcon}
                label="Open navigation"
                className="md:hidden"
              />
            </PopoverTrigger>
            <PopoverContent
              variant="glass"
              hideArrow
              align="end"
              sideOffset={8}
              className="w-60 !p-2"
            >
              <PopoverClose asChild>
                <div className="flex flex-col gap-0.5">
                  {navItems.map((item) => {
                    const Icon = item.icon
                    return (
                      <NavLink
                        to={item.to}
                        end={item.end}
                        key={item.to}
                        className={({ isActive }) =>
                          `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                            isActive
                              ? 'bg-[color:var(--tk-primary-soft)] text-[color:var(--tk-text-primary)]'
                              : 'text-[color:var(--tk-text-secondary)] hover:bg-[color:var(--tk-surface-sunken)]'
                          }`
                        }
                      >
                        <Icon size={18} />
                        {item.label}
                      </NavLink>
                    )
                  })}
                  <div className="my-1 h-px bg-[color:var(--tk-border)]" />
                  <button
                    onClick={toggle}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[color:var(--tk-text-secondary)] transition-colors hover:bg-[color:var(--tk-surface-sunken)]"
                  >
                    {theme === 'dark' ? <SunIcon size={18} /> : <MoonIcon size={18} />}
                    {theme === 'dark' ? 'Light theme' : 'Dark theme'}
                  </button>
                </div>
              </PopoverClose>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </header>
  )
}
