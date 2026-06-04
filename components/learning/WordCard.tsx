import { AudioButton } from "@/components/learning/AudioButton"
import { LearningImage } from "@/components/learning/LearningImage"
import { Card } from "@/components/ui/card"
import type { LanguageCode, WordItem } from "@/src/types/content"

interface WordCardProps {
  word: WordItem
  language: LanguageCode
}

export function WordCard({ word, language }: WordCardProps) {
  const pronunciation =
    language === "bn"
      ? word.banglaPronunciation ?? word.word
      : word.banglaPronunciation ?? word.pronunciation

  return (
    <Card className="border-4 border-white bg-white/90 p-5 shadow-lg shadow-slate-900/6">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-3xl font-black text-slate-950">{word.word}</h3>
          <p className="mt-2 text-lg font-bold text-primary">
            {pronunciation}
          </p>
          <p className="mt-2 text-base font-semibold text-muted-foreground">
            {word.meaningBn}
            {word.meaningEn ? ` / ${word.meaningEn}` : ""}
          </p>
        </div>
        {word.image ? (
          <LearningImage
            asset={word.image}
            className="size-20 shrink-0 rounded-lg bg-secondary/60 object-contain p-2"
          />
        ) : null}
      </div>
      <div className="mt-5">
        <AudioButton audio={word.audio} text={word.word} language={language} />
      </div>
    </Card>
  )
}
