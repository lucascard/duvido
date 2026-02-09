"use client"

import { cn } from "@/lib/utils"
import {
  Home,
  Search,
  PlusCircle,
  Trophy,
  User,
} from "lucide-react"

interface BottomNavProps {
  activeTab: string
  onTabChange: (tab: string) => void
  onCreatePress: () => void
}

const tabs = [
  { id: "home", label: "Home", icon: Home },
  { id: "explore", label: "Explore", icon: Search },
  { id: "create", label: "Create", icon: PlusCircle },
  { id: "rankings", label: "Rankings", icon: Trophy },
  { id: "profile", label: "Profile", icon: User },
]

export function BottomNav({
  activeTab,
  onTabChange,
  onCreatePress,
}: BottomNavProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/80 backdrop-blur-xl pb-safe"
      role="tablist"
      aria-label="Main navigation"
    >
      <div className="mx-auto flex max-w-md items-center justify-around px-2 py-1">
        {tabs.map((tab) => {
          const isCreate = tab.id === "create"
          const isActive = activeTab === tab.id
          const Icon = tab.icon

          if (isCreate) {
            return (
              <button
                key={tab.id}
                type="button"
                onClick={onCreatePress}
                className="relative -mt-5 flex flex-col items-center gap-0.5"
                aria-label="Create new prediction"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-transform active:scale-95">
                  <PlusCircle className="h-7 w-7" />
                </span>
                <span className="text-[10px] font-medium text-muted-foreground">
                  Create
                </span>
              </button>
            )
          }

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-2 transition-colors",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground"
              )}
            >
              <Icon
                className={cn(
                  "h-6 w-6 transition-all",
                  isActive && "scale-110"
                )}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span
                className={cn(
                  "text-[10px]",
                  isActive ? "font-semibold" : "font-medium"
                )}
              >
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
