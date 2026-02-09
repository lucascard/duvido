"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Clock,
  Users,
  MessageCircle,
  Flame,
  Lock,
  ChevronRight,
} from "lucide-react"
import type { Prediction } from "@/lib/types"

interface PredictionCardProps {
  prediction: Prediction
  onPress: (prediction: Prediction) => void
}

function getTimeRemaining(endsAt: string): string {
  const diff = new Date(endsAt).getTime() - Date.now()
  if (diff <= 0) return "Ended"
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  if (hours >= 24) return `${Math.floor(hours / 24)}d left`
  if (hours > 0) return `${hours}h ${minutes}m left`
  return `${minutes}m left`
}

function isClosingSoon(endsAt: string): boolean {
  const diff = new Date(endsAt).getTime() - Date.now()
  return diff > 0 && diff < 1000 * 60 * 60 * 6
}

export function PredictionCard({ prediction, onPress }: PredictionCardProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(
    prediction.userBet?.optionId ?? null
  )
  const closing = isClosingSoon(prediction.endsAt)
  const timeLeft = getTimeRemaining(prediction.endsAt)
  const isSettled = prediction.status === "closed" || prediction.status === "settled"

  return (
    <button
      type="button"
      onClick={() => onPress(prediction)}
      className="w-full text-left"
    >
      <article
        className={cn(
          "rounded-2xl border border-border bg-card p-4 shadow-sm transition-all active:scale-[0.98]",
          closing && "border-accent/50"
        )}
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="h-9 w-9">
            <AvatarFallback className="bg-secondary text-secondary-foreground text-xs font-semibold">
              {prediction.creator.avatar}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">
              {prediction.creator.name}
            </p>
            <p className="text-xs text-muted-foreground">
              @{prediction.creator.username}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {prediction.visibility === "private" && (
              <Lock className="h-3.5 w-3.5 text-muted-foreground" aria-label="Private prediction" />
            )}
            {closing && (
              <Badge
                variant="secondary"
                className="bg-accent/15 text-accent text-[10px] px-2 py-0.5 font-semibold"
              >
                <Flame className="h-3 w-3 mr-0.5" aria-hidden="true" />
                Closing soon
              </Badge>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="font-display text-lg font-bold leading-snug text-foreground mb-3 text-pretty">
          {prediction.title}
        </h3>

        {/* Options */}
        <div className="flex flex-col gap-2 mb-3">
          {prediction.options.map((option) => {
            const percentage =
              prediction.totalPool > 0
                ? Math.round((option.totalPoints / prediction.totalPool) * 100)
                : 0
            const isSelected = selectedOption === option.id
            const isWinner = prediction.winningOptionId === option.id

            return (
              <button
                key={option.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  if (!isSettled) setSelectedOption(option.id)
                }}
                disabled={isSettled}
                className={cn(
                  "relative flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all overflow-hidden",
                  isSelected && !isSettled
                    ? "bg-primary text-primary-foreground"
                    : isWinner
                      ? "bg-success/15 text-success border border-success/30"
                      : "bg-secondary text-secondary-foreground",
                  !isSettled && "active:scale-[0.98]"
                )}
                aria-pressed={isSelected}
                aria-label={`${option.label}: ${percentage}% of pool`}
              >
                {/* Progress bar background */}
                <div
                  className={cn(
                    "absolute inset-y-0 left-0 transition-all duration-500",
                    isSelected && !isSettled
                      ? "bg-primary-foreground/10"
                      : isWinner
                        ? "bg-success/10"
                        : "bg-muted-foreground/5"
                  )}
                  style={{ width: `${percentage}%` }}
                />
                <span className="relative z-10">{option.label}</span>
                <span className="relative z-10 text-xs opacity-80">
                  {percentage}%
                </span>
              </button>
            )
          })}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              {prediction.participantCount}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {prediction.comments}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-semibold text-foreground">
              {prediction.totalPool.toLocaleString()} pts
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {timeLeft}
            </span>
          </div>
        </div>

        {/* User bet indicator */}
        {prediction.userBet && (
          <div className="mt-3 flex items-center gap-2 rounded-xl bg-primary/10 px-3 py-2 text-xs font-medium text-primary">
            <span>
              You bet {prediction.userBet.amount} pts on{" "}
              {
                prediction.options.find(
                  (o) => o.id === prediction.userBet?.optionId
                )?.label
              }
            </span>
            <ChevronRight className="ml-auto h-3.5 w-3.5" />
          </div>
        )}
      </article>
    </button>
  )
}
