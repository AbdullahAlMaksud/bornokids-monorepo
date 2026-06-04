import { AudioButton } from "@/components/learning/AudioButton"
import { LearningImage } from "@/components/learning/LearningImage"
import { Card } from "@/components/ui/card"
import type { AnimalItem, LanguageCode } from "@/src/types/content"

interface AnimalCardProps {
  animal: AnimalItem
  language: LanguageCode
}

export function AnimalCard({ animal, language }: AnimalCardProps) {
  const pronunciation =
    language === "bn"
      ? animal.banglaPronunciation ?? animal.name
      : animal.banglaPronunciation ?? animal.pronunciation

  return (
    <Card className="overflow-hidden border-4 border-white bg-white/90 shadow-lg shadow-slate-900/6 transition duration-200 hover:-translate-y-1 hover:shadow-xl">
      <div className="bg-secondary/60 p-4">
        <div className="aspect-square overflow-hidden rounded-lg bg-white/75">
          <LearningImage
            asset={animal.image}
            className="h-full w-full object-contain p-5"
          />
        </div>
      </div>
      <div className="space-y-3 p-5">
        <h3 className="text-3xl font-black text-slate-950">{animal.name}</h3>
        <p className="text-lg font-bold text-primary">
          {pronunciation}
        </p>
        <p className="text-base font-semibold text-muted-foreground">
          {animal.meaningBn}
          {animal.meaningEn ? ` / ${animal.meaningEn}` : ""}
        </p>
        <AudioButton audio={animal.audio} text={animal.name} language={language} />
      </div>
    </Card>
  )
}
