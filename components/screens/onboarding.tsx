"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  Zap,
  Target,
  Users,
  TrendingUp,
  ChevronRight,
  ArrowRight,
} from "lucide-react"

interface OnboardingScreenProps {
  onComplete: () => void
}

const slides = [
  {
    icon: Target,
    title: "Predict Anything",
    subtitle: "Create yes/no or multiple choice predictions on any topic",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Zap,
    title: "Bet Points",
    subtitle: "Use virtual points to back your predictions. No real money.",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: Users,
    title: "Challenge Friends",
    subtitle: "Create private groups or join global prediction challenges",
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    icon: TrendingUp,
    title: "Climb the Ranks",
    subtitle: "Build your reputation with accuracy streaks and earn badges",
    color: "text-chart-5",
    bg: "bg-chart-5/10",
  },
]

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [currentSlide, setCurrentSlide] = useState(0)

  const isLastSlide = currentSlide === slides.length - 1

  const handleNext = () => {
    if (isLastSlide) {
      onComplete()
    } else {
      setCurrentSlide((s) => s + 1)
    }
  }

  const slide = slides[currentSlide]
  const Icon = slide.icon

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      {/* Skip button */}
      <div className="flex justify-end p-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onComplete}
          className="text-muted-foreground"
        >
          Skip
          <ChevronRight className="ml-1 h-4 w-4" />
        </Button>
      </div>

      {/* Slide content */}
      <div className="flex flex-1 flex-col items-center justify-center gap-8 px-8">
        {/* Icon */}
        <div
          className={cn(
            "flex h-28 w-28 items-center justify-center rounded-3xl",
            slide.bg
          )}
        >
          <Icon className={cn("h-14 w-14", slide.color)} strokeWidth={1.5} />
        </div>

        {/* Text */}
        <div className="flex flex-col items-center gap-3 text-center">
          <h1 className="font-display text-3xl font-bold text-foreground text-balance">
            {slide.title}
          </h1>
          <p className="max-w-xs text-base leading-relaxed text-muted-foreground text-pretty">
            {slide.subtitle}
          </p>
        </div>
      </div>

      {/* Bottom section */}
      <div className="flex flex-col items-center gap-6 px-8 pb-12">
        {/* Dots */}
        <div className="flex gap-2" role="tablist" aria-label="Onboarding slides">
          {slides.map((_, i) => (
            <button
              key={`slide-${slides[i].title}`}
              type="button"
              role="tab"
              aria-selected={i === currentSlide}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setCurrentSlide(i)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === currentSlide
                  ? "w-8 bg-primary"
                  : "w-2 bg-muted-foreground/30"
              )}
            />
          ))}
        </div>

        {/* CTA */}
        <Button
          size="lg"
          onClick={handleNext}
          className="w-full max-w-sm gap-2 rounded-2xl bg-primary py-6 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20"
        >
          {isLastSlide ? "Get Started" : "Next"}
          <ArrowRight className="h-5 w-5" />
        </Button>

        {/* Login options on last slide */}
        {isLastSlide && (
          <div className="flex flex-col items-center gap-3 w-full max-w-sm">
            <Button
              variant="outline"
              size="lg"
              onClick={onComplete}
              className="w-full rounded-2xl py-6 text-base font-medium bg-transparent"
            >
              <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Continue with Google
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={onComplete}
              className="w-full rounded-2xl py-6 text-base font-medium bg-transparent"
            >
              <svg
                className="mr-2 h-5 w-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.32 2.32-2.11 4.45-3.74 4.25z" />
              </svg>
              Continue with Apple
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
