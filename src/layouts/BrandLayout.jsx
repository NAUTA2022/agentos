import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { Palette, Layout } from 'lucide-react'

const TABS = [
  { path: '/brand/settings', icon: Palette, label: 'Brand' },
  { path: '/brand/landing', icon: Layout, label: 'Landing Builder' },
]

export default function BrandLayout() {
  const location = useLocation()

  return (
    <div className="flex h-screen bg-bloki-bg overflow-hidden">
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-14 lg:h-16 bg-white border-b border-bloki-border flex items-center px-4 lg:px-8 gap-3 lg:gap-6 flex-shrink-0">
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-7 h-7 rounded-lg bg-gradient-primary flex items-center justify-center">
              <Palette size={13} className="text-white" />
            </div>
            <span className="text-[14px] lg:text-[15px] font-semibold font-heading whitespace-nowrap">Brand Builder</span>
          </div>
          <div className="w-px h-5 bg-bloki-border hidden sm:block" />
          <nav className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {TABS.map((tab) => {
              const isActive = location.pathname.startsWith(tab.path)
              return (
                <NavLink key={tab.path} to={tab.path}>
                  <div className={`flex items-center gap-1.5 lg:gap-2 px-3 lg:px-4 py-2 rounded-xl text-[13px] lg:text-[14px] font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${isActive ? 'bg-primary-50 text-primary' : 'text-bloki-text-secondary hover:bg-bloki-bg'}`}>
                    <tab.icon size={14} />
                    {tab.label}
                  </div>
                </NavLink>
              )
            })}
          </nav>
        </header>
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
