"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import {
  Settings,
  Target,
  Flame,
  Coins,
  TrendingUp,
  Award,
  BarChart3,
  ChevronRight,
} from "lucide-react"
import { currentUser, predictions } from "@/lib/mock-data"

const statCards = [
  {
    icon: Target,
    label: "Accuracy",
    value: `${currentUser.accuracy}%`,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: BarChart3,
    label: "Predictions",
    value: currentUser.totalPredictions.toString(),
    color: "text-chart-5",
    bg: "bg-chart-5/10",
  },
  {
    icon: Flame,
    label: "Win Streak",
    value: currentUser.winStreak.toString(),
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: Coins,
    label: "Points",
    value: currentUser.points.toLocaleString(),
    color: "text-success",
    bg: "bg-success/10",
  },
]

const badgeIcons: Record<string, typeof Award> = {
  "Early Adopter": Award,
  "Hot Streak": Flame,
  "Point Master": Coins,
  "Social Butterfly": TrendingUp,
}

export function UserProfile() {
  const userPredictions = predictions.filter(
    (p) => p.creator.id === currentUser.id
  )

  return (
    <div className="flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 flex items-center justify-between px-4 py-3 bg-background/80 backdrop-blur-xl">
        <h1 className="font-display text-2xl font-bold text-foreground">
          Profile
        </h1>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary transition-colors active:bg-secondary/70"
          aria-label="Settings"
        >
          <Settings className="h-5 w-5 text-foreground" />
        </button>
      </header>

      <div className="px-4 pb-4 flex flex-col gap-6">
        {/* User info */}
        <div className="flex flex-col items-center gap-3 pt-2">
          <Avatar className="h-20 w-20">
            <AvatarFallback className="bg-primary/15 text-primary text-2xl font-bold">
              {currentUser.avatar}
            </AvatarFallback>
          </Avatar>
          <div className="text-center">
            <h2 className="font-display text-xl font-bold text-foreground">
              {currentUser.name}
            </h2>
            <p className="text-sm text-muted-foreground">
              @{currentUser.username}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full px-6 text-sm bg-transparent"
          >
            Edit Profile
          </Button>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3">
          {statCards.map((stat) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                className="flex items-center gap-3 rounded-2xl bg-card border border-border p-4"
              >
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-xl",
                    stat.bg
                  )}
                >
                  <Icon className={cn("h-5 w-5", stat.color)} />
                </div>
                <div>
                  <p className="text-lg font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Accuracy chart / Progress */}
        <div className="rounded-2xl bg-card border border-border p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-foreground">
              Prediction Accuracy
            </p>
            <span className="text-2xl font-bold text-primary">
              {currentUser.accuracy}%
            </span>
          </div>
          <Progress
            value={currentUser.accuracy}
            className="h-3 rounded-full"
          />
          <p className="mt-2 text-xs text-muted-foreground">
            You&apos;re more accurate than 68% of users
          </p>
        </div>

        {/* Badges */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-foreground">Badges</p>
            <button
              type="button"
              className="flex items-center gap-1 text-xs font-medium text-primary"
            >
              View All
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {currentUser.badges.map((badge) => {
              const Icon = badgeIcons[badge] ?? Award
              return (
                <Badge
                  key={badge}
                  variant="secondary"
                  className="gap-1.5 rounded-xl px-3 py-2 text-xs font-medium"
                >
                  <Icon className="h-3.5 w-3.5 text-accent" />
                  {badge}
                </Badge>
              )
            })}
          </div>
        </div>

        {/* Recent predictions */}
        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold text-foreground">
            Your Predictions
          </p>
          {userPredictions.length > 0 ? (
            userPredictions.map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-3 rounded-2xl bg-card border border-border p-4"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">
                    {p.title}
                  </p>
                  <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                    <span>{p.participantCount} participants</span>
                    <span className="text-muted-foreground/50">|</span>
                    <span>{p.totalPool.toLocaleString()} pts</span>
                  </div>
                </div>
                <Badge
                  variant="secondary"
                  className={cn(
                    "text-xs",
                    p.status === "active"
                      ? "bg-success/15 text-success"
                      : "bg-secondary text-muted-foreground"
                  )}
                >
                  {p.status === "active" ? "Live" : "Closed"}
                </Badge>
              </div>
            ))
          ) : (
            <div className="rounded-2xl bg-secondary/50 p-6 text-center">
              <p className="text-sm text-muted-foreground">
                No predictions yet. Create your first one!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
