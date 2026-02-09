"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { PredictionCard } from "@/components/prediction-card"
import { predictions } from "@/lib/mock-data"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import type { Prediction } from "@/lib/types"

interface ExploreFeedProps {
  onSelectPrediction: (prediction: Prediction) => void
}

const categories = ["All", "Sports", "Crypto", "Tech", "Entertainment", "Politics"]

export function ExploreFeed({ onSelectPrediction }: ExploreFeedProps) {
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")

  const publicPredictions = predictions.filter(
    (p) =>
      p.visibility === "public" &&
      p.status === "active" &&
      (search === "" ||
        p.title.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl">
        <div className="px-4 py-3">
          <h1 className="font-display text-2xl font-bold text-foreground mb-3">
            Explore
          </h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search predictions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-xl bg-secondary border-0 pl-10 py-5 text-sm placeholder:text-muted-foreground"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto px-4 pb-3 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "flex-shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all",
                activeCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {/* Results */}
      <div className="flex flex-col gap-3 px-4 pt-1 pb-4">
        {publicPredictions.map((prediction) => (
          <PredictionCard
            key={prediction.id}
            prediction={prediction}
            onPress={onSelectPrediction}
          />
        ))}
      </div>
    </div>
  )
}
