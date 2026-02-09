"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import {
  ArrowLeft,
  Clock,
  Users,
  MessageCircle,
  Share2,
  Flame,
  Lock,
  Check,
  Send,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import type { Prediction } from "@/lib/types"
import { currentUser } from "@/lib/mock-data"

interface PredictionDetailProps {
  prediction: Prediction
  onBack: () => void
}

const presetAmounts = [25, 50, 100, 250, 500]

function getTimeRemaining(endsAt: string): string {
  const diff = new Date(endsAt).getTime() - Date.now()
  if (diff <= 0) return "Ended"
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  if (hours >= 24) {
    const days = Math.floor(hours / 24)
    return `${days}d ${hours % 24}h remaining`
  }
  if (hours > 0) return `${hours}h ${minutes}m remaining`
  return `${minutes}m remaining`
}

const mockComments = [
  { id: "c1", user: "Jordan", avatar: "JL", text: "Easy yes on this one", time: "2h" },
  { id: "c2", user: "Sam", avatar: "SC", text: "No way, too risky", time: "1h" },
  { id: "c3", user: "Mia", avatar: "MT", text: "I'm going big on this one", time: "45m" },
]

export function PredictionDetail({ prediction, onBack }: PredictionDetailProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(
    prediction.userBet?.optionId ?? null
  )
  const [betAmount, setBetAmount] = useState(50)
  const [showCloseModal, setShowCloseModal] = useState(false)
  const [winningOption, setWinningOption] = useState<string | null>(null)
  const [isSettled, setIsSettled] = useState(
    prediction.status === "closed" || prediction.status === "settled"
  )
  const [commentText, setCommentText] = useState("")

  const isCreator = prediction.creator.id === currentUser.id
  const timeLeft = getTimeRemaining(prediction.endsAt)
  const isClosingSoon =
    new Date(prediction.endsAt).getTime() - Date.now() < 1000 * 60 * 60 * 6 &&
    new Date(prediction.endsAt).getTime() - Date.now() > 0

  const handlePlaceBet = () => {
    // In a real app this would call an API
    setSelectedOption(selectedOption)
  }

  const handleClosePrediction = () => {
    if (winningOption) {
      setIsSettled(true)
      setShowCloseModal(false)
    }
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 flex items-center justify-between px-4 py-3 bg-background/80 backdrop-blur-xl border-b border-border">
        <button
          type="button"
          onClick={onBack}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary transition-colors active:bg-secondary/70"
          aria-label="Go back"
        >
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </button>
        <h2 className="text-sm font-semibold text-foreground">Prediction</h2>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary transition-colors active:bg-secondary/70"
          aria-label="Share prediction"
        >
          <Share2 className="h-5 w-5 text-foreground" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto pb-32">
        <div className="px-4 py-4 flex flex-col gap-5">
          {/* Creator info */}
          <div className="flex items-center gap-3">
            <Avatar className="h-11 w-11">
              <AvatarFallback className="bg-secondary text-secondary-foreground text-sm font-semibold">
                {prediction.creator.avatar}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground">
                {prediction.creator.name}
              </p>
              <p className="text-xs text-muted-foreground">
                @{prediction.creator.username}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {prediction.visibility === "private" && (
                <Badge variant="secondary" className="gap-1 text-xs">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  Private
                </Badge>
              )}
            </div>
          </div>

          {/* Title and description */}
          <div>
            <h1 className="font-display text-2xl font-bold leading-tight text-foreground text-pretty">
              {prediction.title}
            </h1>
            {prediction.description && (
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {prediction.description}
              </p>
            )}
          </div>

          {/* Timer */}
          <div
            className={cn(
              "flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium",
              isClosingSoon
                ? "bg-accent/15 text-accent"
                : isSettled
                  ? "bg-secondary text-muted-foreground"
                  : "bg-secondary text-secondary-foreground"
            )}
          >
            {isClosingSoon ? (
              <Flame className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Clock className="h-4 w-4" aria-hidden="true" />
            )}
            {isSettled ? "This prediction has been settled" : timeLeft}
          </div>

          {/* Stats */}
          <div className="flex gap-4">
            <div className="flex flex-1 flex-col items-center rounded-xl bg-card border border-border p-3">
              <span className="text-lg font-bold text-foreground">
                {prediction.totalPool.toLocaleString()}
              </span>
              <span className="text-xs text-muted-foreground">Total Points</span>
            </div>
            <div className="flex flex-1 flex-col items-center rounded-xl bg-card border border-border p-3">
              <span className="text-lg font-bold text-foreground">
                {prediction.participantCount}
              </span>
              <span className="text-xs text-muted-foreground">Participants</span>
            </div>
            <div className="flex flex-1 flex-col items-center rounded-xl bg-card border border-border p-3">
              <span className="text-lg font-bold text-foreground">
                {prediction.comments}
              </span>
              <span className="text-xs text-muted-foreground">Comments</span>
            </div>
          </div>

          {/* Betting options */}
          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold text-foreground">
              {isSettled ? "Results" : "Place Your Bet"}
            </p>
            {prediction.options.map((option) => {
              const pct =
                prediction.totalPool > 0
                  ? Math.round(
                      (option.totalPoints / prediction.totalPool) * 100
                    )
                  : 0
              const isSelected = selectedOption === option.id
              const isWinner =
                prediction.winningOptionId === option.id ||
                (isSettled && winningOption === option.id)

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => {
                    if (!isSettled) setSelectedOption(option.id)
                  }}
                  disabled={isSettled}
                  className={cn(
                    "relative flex items-center justify-between rounded-2xl px-5 py-4 text-base font-semibold transition-all overflow-hidden",
                    isSelected && !isSettled
                      ? "bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2 ring-offset-background"
                      : isWinner
                        ? "bg-success/15 text-success ring-2 ring-success/50"
                        : "bg-secondary text-secondary-foreground",
                    !isSettled && "active:scale-[0.98]"
                  )}
                  aria-pressed={isSelected}
                >
                  <div
                    className={cn(
                      "absolute inset-y-0 left-0 transition-all duration-700",
                      isSelected && !isSettled
                        ? "bg-primary-foreground/10"
                        : isWinner
                          ? "bg-success/10"
                          : "bg-muted-foreground/5"
                    )}
                    style={{ width: `${pct}%` }}
                  />
                  <div className="relative z-10 flex items-center gap-2">
                    {isWinner && (
                      <Check className="h-5 w-5" />
                    )}
                    <span>{option.label}</span>
                  </div>
                  <div className="relative z-10 flex flex-col items-end">
                    <span className="text-sm">{pct}%</span>
                    <span className="text-xs opacity-60">
                      {option.totalPoints.toLocaleString()} pts
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Bet amount selector */}
          {!isSettled && selectedOption && (
            <div className="flex flex-col gap-3 rounded-2xl bg-card border border-border p-4">
              <p className="text-sm font-semibold text-foreground">
                How much do you want to bet?
              </p>
              <div className="flex flex-wrap gap-2">
                {presetAmounts.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => setBetAmount(amount)}
                    className={cn(
                      "rounded-xl px-4 py-2 text-sm font-semibold transition-all",
                      betAmount === amount
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground"
                    )}
                  >
                    {amount}
                  </button>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                Your balance: {currentUser.points.toLocaleString()} pts
              </p>
            </div>
          )}

          {/* Comments */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4 text-muted-foreground" />
              <p className="text-sm font-semibold text-foreground">
                Comments ({prediction.comments})
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {mockComments.map((comment) => (
                <div key={comment.id} className="flex gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-secondary text-secondary-foreground text-[10px] font-semibold">
                      {comment.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-semibold text-foreground">
                        {comment.user}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {comment.time}
                      </span>
                    </div>
                    <p className="text-sm text-foreground/80">{comment.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom action */}
      <div className="fixed bottom-0 left-0 right-0 bg-card/90 backdrop-blur-xl border-t border-border px-4 py-4 pb-safe">
        {isCreator && !isSettled ? (
          <div className="flex gap-3">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setShowCloseModal(true)}
              className="flex-1 rounded-2xl py-6 font-semibold"
            >
              Close & Settle
            </Button>
          </div>
        ) : !isSettled ? (
          selectedOption ? (
            <Button
              size="lg"
              onClick={handlePlaceBet}
              className="w-full rounded-2xl bg-primary py-6 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20"
            >
              Bet {betAmount} Points
            </Button>
          ) : (
            <div className="relative">
              <Input
                placeholder="Add a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="rounded-2xl bg-secondary border-0 py-5 pr-12 text-sm"
              />
              <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground"
                aria-label="Send comment"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          )
        ) : (
          <div className="text-center text-sm text-muted-foreground">
            This prediction has been settled
          </div>
        )}
      </div>

      {/* Close Prediction Modal */}
      {showCloseModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/40 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-t-3xl bg-card p-6 pb-safe">
            <div className="mx-auto mb-6 h-1 w-10 rounded-full bg-muted" />
            <h3 className="font-display text-xl font-bold text-foreground mb-2">
              Close Prediction
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Select the winning option. This cannot be undone.
            </p>
            <div className="flex flex-col gap-2 mb-6">
              {prediction.options.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setWinningOption(option.id)}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-all",
                    winningOption === option.id
                      ? "bg-success text-success-foreground"
                      : "bg-secondary text-secondary-foreground"
                  )}
                >
                  <span>{option.label}</span>
                  {winningOption === option.id && (
                    <Check className="h-5 w-5" />
                  )}
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  setShowCloseModal(false)
                  setWinningOption(null)
                }}
                className="flex-1 rounded-2xl py-6"
              >
                Cancel
              </Button>
              <Button
                size="lg"
                disabled={!winningOption}
                onClick={handleClosePrediction}
                className="flex-1 rounded-2xl bg-success py-6 font-semibold text-success-foreground hover:bg-success/90 disabled:opacity-40"
              >
                Confirm
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
