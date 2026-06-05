"use client"

import { useState } from "react"
import { Volume2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { AudioAsset, LanguageCode } from "@/types/content"

interface AudioButtonProps {
  audio?: AudioAsset
  text: string
  language: LanguageCode
  label?: string
}

export function AudioButton({
  audio,
  text,
  language,
  label = "শুনুন",
}: AudioButtonProps) {
  const [error, setError] = useState<string | null>(null)
  const hasAudio = Boolean(audio?.url)

  async function playAudio() {
    setError(null)

    if (audio?.url) {
      const player = new Audio(audio.url)
      await player.play()
      return
    }

    setError(`${text} অডিও পরে যোগ হবে`)
  }

  return (
    <div className="space-y-2">
      <Button
        type="button"
        onClick={playAudio}
        aria-disabled={!hasAudio}
        data-language={language}
        className="h-12 rounded-full bg-foreground px-5 text-base font-black text-background shadow-lg shadow-foreground/10 transition hover:-translate-y-0.5 hover:bg-foreground/90 active:translate-y-0"
      >
        <Volume2 className="size-5" aria-hidden="true" />
        {hasAudio ? label : "অডিও আসছে"}
      </Button>
      {error ? (
        <p className="text-sm font-bold text-destructive">{error}</p>
      ) : null}
    </div>
  )
}
