export type PredictionType = "yes_no" | "multiple_choice"
export type PredictionVisibility = "public" | "private"
export type PredictionStatus = "active" | "closed" | "settled"

export interface User {
  id: string
  name: string
  username: string
  avatar: string
  points: number
  accuracy: number
  totalPredictions: number
  winStreak: number
  badges: string[]
}

export interface PredictionOption {
  id: string
  label: string
  odds?: number
  totalPoints: number
  voterCount: number
}

export interface Prediction {
  id: string
  creator: User
  title: string
  description?: string
  type: PredictionType
  visibility: PredictionVisibility
  status: PredictionStatus
  options: PredictionOption[]
  totalPool: number
  participantCount: number
  endsAt: string
  createdAt: string
  userBet?: {
    optionId: string
    amount: number
  }
  winningOptionId?: string
  groupId?: string
  comments: number
}

export interface Group {
  id: string
  name: string
  memberCount: number
  avatar: string
  activePredictions: number
}

export interface LeaderboardEntry {
  rank: number
  user: User
  change: number
}
