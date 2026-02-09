"use client"

import { useState } from "react"
import { BottomNav } from "./bottom-nav"
import { HomeFeed } from "./screens/home-feed"
import { ExploreFeed } from "./screens/explore-feed"
import { CreatePrediction } from "./screens/create-prediction"
import { UserProfile } from "./screens/user-profile"
import { Rankings } from "./screens/rankings"
import { PredictionDetail } from "./screens/prediction-detail"
import { OnboardingScreen } from "./screens/onboarding"
import type { Prediction } from "@/lib/types"

export function AppShell() {
  const [isOnboarded, setIsOnboarded] = useState(false)
  const [activeTab, setActiveTab] = useState("home")
  const [showCreate, setShowCreate] = useState(false)
  const [selectedPrediction, setSelectedPrediction] =
    useState<Prediction | null>(null)

  if (!isOnboarded) {
    return <OnboardingScreen onComplete={() => setIsOnboarded(true)} />
  }

  if (showCreate) {
    return <CreatePrediction onClose={() => setShowCreate(false)} />
  }

  if (selectedPrediction) {
    return (
      <PredictionDetail
        prediction={selectedPrediction}
        onBack={() => setSelectedPrediction(null)}
      />
    )
  }

  return (
    <div className="min-h-dvh bg-background">
      <main className="pb-20">
        {activeTab === "home" && (
          <HomeFeed onSelectPrediction={setSelectedPrediction} />
        )}
        {activeTab === "explore" && (
          <ExploreFeed onSelectPrediction={setSelectedPrediction} />
        )}
        {activeTab === "rankings" && <Rankings />}
        {activeTab === "profile" && <UserProfile />}
      </main>
      <BottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onCreatePress={() => setShowCreate(true)}
      />
    </div>
  )
}
