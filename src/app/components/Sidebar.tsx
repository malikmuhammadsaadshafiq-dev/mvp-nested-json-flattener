'use client'

import { FileJson, LayoutDashboard, Settings, Github, FileSpreadsheet } from 'lucide-react'
import { cn } from '../utils'

type Tab = 'home' | 'dashboard' | 'settings'

interface SidebarProps {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
  isCollapsed: boolean
  onToggleCollapse: () => void
}

export function Sidebar({ activeTab, onTabChange, isCollapsed, onToggleCollapse }: SidebarProps) {
  const tabs = [
    { id: 'home' as Tab, label: 'Converter', icon: FileJson },
    { id: 'dashboard' as Tab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'settings' as Tab, label: 'Settings', icon: Settings },
  ]

  return (
    <aside 
      className={cn(
        "h-screen border-r-4 border-black bg-bg-raised flex flex-col transition-all duration-200",
        isCollapsed ? "w-12" : "w-56"
      )}
    >
      <div className={cn(
        "h-12 border-b-4 border-black flex items-center px-3",
        isCollapsed && "justify-center px-2"
      )}>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-neo-accent border-2 border-black flex items-center justify-center shadow-neo-sm">
            <FileSpreadsheet className="w-4 h-4 text-white" />
          </div>
          {!isCollapsed && (
            <span className="font-bold text-sm tracking-tight">JSON Flatten</span>
          )}
        </div>
      </div>

      <nav className="flex-1 py-2 px-2 space-y-1">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "w-full flex items-center gap-3 px-2 py-2 rounded-md text-sm font-medium interactive",
                isCollapsed && "justify-center px-1",
                isActive 
                  ? "bg-neo-accent/10 text-neo-accent" 
                  : "text-text-secondary hover:bg-bg-hover hover:text-text-primary"
              )}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {!isCollapsed && <span>{tab.label}</span>}
            </button>
          )
        })}
      </nav>

      <div className="p-2 border-t-4 border-black">
        <button
          onClick={onToggleCollapse}
          className={cn(
            "w-full flex items-center justify-center p-2 rounded-md interactive",
            "text-text-secondary hover:bg-bg-hover hover:text-text-primary"
          )}
        >
          <Github className="w-4 h-4" />
        </button>
      </div>
    </aside>
  )
}