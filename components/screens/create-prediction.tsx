"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import {
  ArrowLeft,
  X,
  Plus,
  Globe,
  Lock,
  Clock,
  Check,
} from "lucide-react"

interface CreatePredictionProps {
  onClose: () => void
}

const durations = [
  { label: "1h", value: 1 },
  { label: "6h", value: 6 },
  { label: "12h", value: 12 },
  { label: "1d", value: 24 },
  { label: "3d", value: 72 },
  { label: "7d", value: 168 },
]

export function CreatePrediction({ onClose }: CreatePredictionProps) {
  const [step, setStep] = useState(1)
  const [question, setQuestion] = useState("")
  const [description, setDescription] = useState("")
  const [type, setType] = useState<"yes_no" | "multiple_choice">("yes_no")
  const [choices, setChoices] = useState(["", ""])
  const [duration, setDuration] = useState(24)
  const [visibility, setVisibility] = useState<"public" | "private">("public")
  const [showSuccess, setShowSuccess] = useState(false)

  const totalSteps = 3

  const canProceed = () => {
    if (step === 1) return question.trim().length >= 5
    if (step === 2) {
      if (type === "yes_no") return true
      return choices.filter((c) => c.trim().length > 0).length >= 2
    }
    return true
  }

  const handleSubmit = () => {
    setShowSuccess(true)
    setTimeout(() => {
      onClose()
    }, 2000)
  }

  if (showSuccess) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-background px-8 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-success/15 mb-6">
          <Check className="h-10 w-10 text-success" />
        </div>
        <h2 className="font-display text-2xl font-bold text-foreground mb-2">
          Prediction Created!
        </h2>
        <p className="text-muted-foreground">
          Your prediction is now live. Let the betting begin!
        </p>
      </div>
    )
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-border">
        <button
          type="button"
          onClick={() => (step > 1 ? setStep(step - 1) : onClose())}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary transition-colors active:bg-secondary/70"
          aria-label={step > 1 ? "Go back" : "Close"}
        >
          {step > 1 ? (
            <ArrowLeft className="h-5 w-5 text-foreground" />
          ) : (
            <X className="h-5 w-5 text-foreground" />
          )}
        </button>
        <span className="text-sm font-medium text-muted-foreground">
          Step {step} of {totalSteps}
        </span>
        <div className="w-10" />
      </header>

      {/* Progress bar */}
      <div className="h-1 bg-secondary">
        <div
          className="h-full bg-primary transition-all duration-300"
          style={{ width: `${(step / totalSteps) * 100}%` }}
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col px-4 py-6">
        {step === 1 && (
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-1">
                What do you want to predict?
              </h2>
              <p className="text-sm text-muted-foreground">
                Write a clear question that can be answered
              </p>
            </div>
            <Textarea
              placeholder="e.g., Will the Lakers win tonight?"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="min-h-[120px] rounded-xl bg-secondary border-0 text-base resize-none placeholder:text-muted-foreground"
              maxLength={200}
              aria-label="Prediction question"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Minimum 5 characters</span>
              <span>{question.length}/200</span>
            </div>
            <Input
              placeholder="Add a description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="rounded-xl bg-secondary border-0 py-5 text-sm placeholder:text-muted-foreground"
              aria-label="Prediction description"
            />
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-1">
                Choose the format
              </h2>
              <p className="text-sm text-muted-foreground">
                How will people vote on this?
              </p>
            </div>

            {/* Type selector */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setType("yes_no")}
                className={cn(
                  "flex-1 flex flex-col items-center gap-2 rounded-2xl p-5 transition-all",
                  type === "yes_no"
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "bg-secondary text-secondary-foreground"
                )}
              >
                <span className="text-2xl font-bold">Y/N</span>
                <span className="text-xs font-medium opacity-80">
                  Yes or No
                </span>
              </button>
              <button
                type="button"
                onClick={() => setType("multiple_choice")}
                className={cn(
                  "flex-1 flex flex-col items-center gap-2 rounded-2xl p-5 transition-all",
                  type === "multiple_choice"
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "bg-secondary text-secondary-foreground"
                )}
              >
                <span className="text-2xl font-bold">MC</span>
                <span className="text-xs font-medium opacity-80">
                  Multiple Choice
                </span>
              </button>
            </div>

            {/* Multiple choice options */}
            {type === "multiple_choice" && (
              <div className="flex flex-col gap-3">
                <p className="text-sm font-medium text-foreground">Options</p>
                {choices.map((choice, i) => (
                  <div key={`choice-${i}`} className="flex gap-2">
                    <Input
                      placeholder={`Option ${i + 1}`}
                      value={choice}
                      onChange={(e) => {
                        const newChoices = [...choices]
                        newChoices[i] = e.target.value
                        setChoices(newChoices)
                      }}
                      className="rounded-xl bg-secondary border-0 py-5 text-sm flex-1"
                      aria-label={`Option ${i + 1}`}
                    />
                    {choices.length > 2 && (
                      <button
                        type="button"
                        onClick={() =>
                          setChoices(choices.filter((_, j) => j !== i))
                        }
                        className="flex h-11 w-11 items-center justify-center rounded-xl bg-destructive/10 text-destructive"
                        aria-label={`Remove option ${i + 1}`}
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
                {choices.length < 6 && (
                  <Button
                    variant="outline"
                    onClick={() => setChoices([...choices, ""])}
                    className="rounded-xl border-dashed gap-2"
                  >
                    <Plus className="h-4 w-4" />
                    Add Option
                  </Button>
                )}
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-1">
                Set the details
              </h2>
              <p className="text-sm text-muted-foreground">
                Duration and visibility
              </p>
            </div>

            {/* Duration */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Clock className="h-4 w-4" />
                Duration
              </div>
              <div className="grid grid-cols-3 gap-2">
                {durations.map((d) => (
                  <button
                    key={d.value}
                    type="button"
                    onClick={() => setDuration(d.value)}
                    className={cn(
                      "rounded-xl px-4 py-3 text-sm font-medium transition-all",
                      duration === d.value
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "bg-secondary text-secondary-foreground"
                    )}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Visibility */}
            <div className="flex flex-col gap-3">
              <p className="text-sm font-medium text-foreground">Visibility</p>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setVisibility("public")}
                  className={cn(
                    "flex flex-1 items-center gap-3 rounded-2xl p-4 transition-all",
                    visibility === "public"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground"
                  )}
                >
                  <Globe className="h-5 w-5" />
                  <div className="flex flex-col text-left">
                    <span className="text-sm font-semibold">Public</span>
                    <span className="text-xs opacity-70">Everyone can see</span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setVisibility("private")}
                  className={cn(
                    "flex flex-1 items-center gap-3 rounded-2xl p-4 transition-all",
                    visibility === "private"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground"
                  )}
                >
                  <Lock className="h-5 w-5" />
                  <div className="flex flex-col text-left">
                    <span className="text-sm font-semibold">Private</span>
                    <span className="text-xs opacity-70">Group only</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Preview */}
            <div className="rounded-2xl bg-secondary/50 p-4 mt-2">
              <p className="text-xs font-medium text-muted-foreground mb-2">
                Preview
              </p>
              <p className="font-display text-base font-bold text-foreground mb-1 text-pretty">
                {question || "Your question here..."}
              </p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>
                  {type === "yes_no"
                    ? "Yes / No"
                    : `${choices.filter((c) => c.trim()).length} options`}
                </span>
                <span className="text-muted-foreground/50">|</span>
                <span>
                  {durations.find((d) => d.value === duration)?.label}
                </span>
                <span className="text-muted-foreground/50">|</span>
                <span className="capitalize">{visibility}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="px-4 pb-8 pt-2">
        <Button
          size="lg"
          disabled={!canProceed()}
          onClick={() => (step < totalSteps ? setStep(step + 1) : handleSubmit())}
          className="w-full rounded-2xl bg-primary py-6 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 disabled:opacity-40"
        >
          {step < totalSteps ? "Continue" : "Create Prediction"}
        </Button>
      </div>
    </div>
  )
}
