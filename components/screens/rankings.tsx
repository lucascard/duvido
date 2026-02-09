"use client"

import { useState } from "react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import {
  Trophy,
  Users,
  TrendingUp,
  TrendingDown,
  Minus,
  Target,
  Flame,
  Coins,
  ChevronRight,
  Plus,
} from "lucide-react"
import { leaderboard, groups, currentUser } from "@/lib/mock-data"

const rankingFilters = ["Points", "Accuracy", "Streak"]

type Tab = "leaderboard" | "groups"

export function Rankings() {
  const [tab, setTab] = useState<Tab>("leaderboard")
  const [filter, setFilter] = useState("Points")

  const sortedLeaderboard = [...leaderboard].sort((a, b) => {
    if (filter === "Accuracy") return b.user.accuracy - a.user.accuracy
    if (filter === "Streak") return b.user.winStreak - a.user.winStreak
    return b.user.points - a.user.points
  })

  return (
    <div className="flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl">
        <div className="px-4 py-3">
          <h1 className="font-display text-2xl font-bold text-foreground">
            Rankings
          </h1>
        </div>

        {/* Tabs */}
        <div className="flex px-4 gap-1 mb-3">
          <button
            type="button"
            onClick={() => setTab("leaderboard")}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all",
              tab === "leaderboard"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground"
            )}
          >
            <Trophy className="h-4 w-4" />
            Leaderboard
          </button>
          <button
            type="button"
            onClick={() => setTab("groups")}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all",
              tab === "groups"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground"
            )}
          >
            <Users className="h-4 w-4" />
            Groups
          </button>
        </div>
      </header>

      {tab === "leaderboard" && (
        <div className="px-4 pb-4 flex flex-col gap-4">
          {/* Filters */}
          <div className="flex gap-2">
            {rankingFilters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-all",
                  filter === f
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground"
                )}
              >
                {f === "Points" && <Coins className="h-3.5 w-3.5" />}
                {f === "Accuracy" && <Target className="h-3.5 w-3.5" />}
                {f === "Streak" && <Flame className="h-3.5 w-3.5" />}
                {f}
              </button>
            ))}
          </div>

          {/* Top 3 podium */}
          <div className="flex items-end justify-center gap-3 py-4">
            {/* 2nd place */}
            {sortedLeaderboard[1] && (
              <div className="flex flex-col items-center gap-2">
                <Avatar className="h-14 w-14 ring-2 ring-muted-foreground/30 ring-offset-2 ring-offset-background">
                  <AvatarFallback className="bg-secondary text-secondary-foreground text-sm font-bold">
                    {sortedLeaderboard[1].user.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="text-center">
                  <p className="text-xs font-semibold text-foreground">
                    {sortedLeaderboard[1].user.name.split(" ")[0]}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {filter === "Points"
                      ? `${sortedLeaderboard[1].user.points.toLocaleString()} pts`
                      : filter === "Accuracy"
                        ? `${sortedLeaderboard[1].user.accuracy}%`
                        : `${sortedLeaderboard[1].user.winStreak} wins`}
                  </p>
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">
                  2
                </div>
              </div>
            )}

            {/* 1st place */}
            {sortedLeaderboard[0] && (
              <div className="flex flex-col items-center gap-2 -mt-4">
                <div className="relative">
                  <Avatar className="h-18 w-18 ring-2 ring-accent ring-offset-2 ring-offset-background" style={{ height: "72px", width: "72px" }}>
                    <AvatarFallback className="bg-accent/15 text-accent text-lg font-bold">
                      {sortedLeaderboard[0].user.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -top-2 -right-1">
                    <Trophy className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-sm font-bold text-foreground">
                    {sortedLeaderboard[0].user.name.split(" ")[0]}
                  </p>
                  <p className="text-xs text-accent font-semibold">
                    {filter === "Points"
                      ? `${sortedLeaderboard[0].user.points.toLocaleString()} pts`
                      : filter === "Accuracy"
                        ? `${sortedLeaderboard[0].user.accuracy}%`
                        : `${sortedLeaderboard[0].user.winStreak} wins`}
                  </p>
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
                  1
                </div>
              </div>
            )}

            {/* 3rd place */}
            {sortedLeaderboard[2] && (
              <div className="flex flex-col items-center gap-2">
                <Avatar className="h-14 w-14 ring-2 ring-muted-foreground/30 ring-offset-2 ring-offset-background">
                  <AvatarFallback className="bg-secondary text-secondary-foreground text-sm font-bold">
                    {sortedLeaderboard[2].user.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="text-center">
                  <p className="text-xs font-semibold text-foreground">
                    {sortedLeaderboard[2].user.name.split(" ")[0]}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {filter === "Points"
                      ? `${sortedLeaderboard[2].user.points.toLocaleString()} pts`
                      : filter === "Accuracy"
                        ? `${sortedLeaderboard[2].user.accuracy}%`
                        : `${sortedLeaderboard[2].user.winStreak} wins`}
                  </p>
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">
                  3
                </div>
              </div>
            )}
          </div>

          {/* Full list */}
          <div className="flex flex-col gap-2">
            {sortedLeaderboard.map((entry, index) => {
              const isCurrentUser = entry.user.id === currentUser.id
              return (
                <div
                  key={entry.user.id}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl p-3 transition-all",
                    isCurrentUser
                      ? "bg-primary/10 border border-primary/20"
                      : "bg-card border border-border"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold",
                      index === 0
                        ? "bg-accent text-accent-foreground"
                        : "bg-secondary text-secondary-foreground"
                    )}
                  >
                    {index + 1}
                  </span>
                  <Avatar className="h-10 w-10">
                    <AvatarFallback
                      className={cn(
                        "text-xs font-bold",
                        isCurrentUser
                          ? "bg-primary/15 text-primary"
                          : "bg-secondary text-secondary-foreground"
                      )}
                    >
                      {entry.user.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">
                      {entry.user.name}
                      {isCurrentUser && (
                        <span className="text-primary ml-1">(You)</span>
                      )}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      @{entry.user.username}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-0.5">
                    <span className="text-sm font-bold text-foreground">
                      {filter === "Points"
                        ? entry.user.points.toLocaleString()
                        : filter === "Accuracy"
                          ? `${entry.user.accuracy}%`
                          : entry.user.winStreak}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {entry.change > 0 ? (
                        <TrendingUp className="h-3 w-3 text-success" />
                      ) : entry.change < 0 ? (
                        <TrendingDown className="h-3 w-3 text-destructive" />
                      ) : (
                        <Minus className="h-3 w-3 text-muted-foreground" />
                      )}
                      <span
                        className={cn(
                          "text-[10px] font-medium",
                          entry.change > 0
                            ? "text-success"
                            : entry.change < 0
                              ? "text-destructive"
                              : "text-muted-foreground"
                        )}
                      >
                        {entry.change > 0
                          ? `+${entry.change}`
                          : entry.change < 0
                            ? entry.change
                            : "--"}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {tab === "groups" && (
        <div className="px-4 pb-4 flex flex-col gap-3">
          {/* Create group button */}
          <button
            type="button"
            className="flex items-center gap-3 rounded-2xl border-2 border-dashed border-primary/30 p-4 text-primary transition-colors active:bg-primary/5"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Plus className="h-6 w-6" />
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold">Create New Group</p>
              <p className="text-xs opacity-70">Start predicting with friends</p>
            </div>
          </button>

          {/* Groups list */}
          {groups.map((group) => (
            <button
              key={group.id}
              type="button"
              className="flex items-center gap-3 rounded-2xl bg-card border border-border p-4 text-left transition-all active:scale-[0.98]"
            >
              <Avatar className="h-12 w-12">
                <AvatarFallback className="bg-primary/15 text-primary text-sm font-bold">
                  {group.avatar}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground">
                  {group.name}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-muted-foreground">
                    {group.memberCount} members
                  </span>
                  <span className="text-muted-foreground/50 text-xs">|</span>
                  <Badge
                    variant="secondary"
                    className="bg-success/15 text-success text-[10px] px-1.5 py-0"
                  >
                    {group.activePredictions} active
                  </Badge>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
