"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { PredictionCard } from "@/components/prediction-card"
import { predictions, currentUser } from "@/lib/mock-data"
import { Bell, Coins } from "lucide-react"
import type { Prediction } from "@/lib/types"

interface HomeFeedProps {
  onSelectPrediction: (prediction: Prediction) => void
}

const filters = ["For You", "Trending", "Friends", "Closing Soon"]

export function HomeFeed({ onSelectPrediction }: HomeFeedProps) {
  const [activeFilter, setActiveFilter] = useState("For You")

  const filteredPredictions = predictions.filter((p) => {
    if (activeFilter === "Friends")
      return p.visibility === "private"
    if (activeFilter === "Closing Soon") {
      const diff = new Date(p.endsAt).getTime() - Date.now()
      return diff > 0 && diff < 1000 * 60 * 60 * 12
    }
    if (activeFilter === "Trending")
      return p.participantCount > 40
    return true
  })

  return (
    <div className="flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="font-display text-2xl font-bold text-foreground">
            PredictR
          </h1>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1.5">
              <Coins
                className="h-4 w-4 text-accent"
                aria-hidden="true"
              />
              <span className="text-sm font-bold text-accent">
                {currentUser.points.toLocaleString()}
              </span>
            </div>
            <button
              type="button"
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-secondary transition-colors active:bg-secondary/70"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5 text-foreground" />
              <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-destructive ring-2 ring-background" />
            </button>
          </div>
        </div>

        {/* Filter pills */}
        <div className="flex gap-2 overflow-x-auto px-4 pb-3 no-scrollbar">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "flex-shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all",
                activeFilter === filter
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary text-secondary-foreground"
              )}
            >
              {filter}
            </button>
          ))}
        </div>
      </header>

      {/* Feed */}
      <div className="flex flex-col gap-3 px-4 pt-1 pb-4">
        {filteredPredictions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-lg font-semibold text-foreground">
              No predictions yet
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Check back later or create your own!
            </p>
          </div>
        ) : (
          filteredPredictions.map((prediction) => (
            <PredictionCard
              key={prediction.id}
              prediction={prediction}
              onPress={onSelectPrediction}
            />
          ))
        )}
      </div>
    </div>
  )
}
