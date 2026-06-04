import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { AudioButton } from "@/components/learning/AudioButton"
import { LearningImage } from "@/components/learning/LearningImage"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { languageLabels } from "@/src/data/letters"
import type { Letter } from "@/src/types/content"

interface LetterHeroProps {
  letter: Letter
}

export function LetterHero({ letter }: LetterHeroProps) {
  const meta = languageLabels[letter.language]

  return (
    <section
      className={`overflow-hidden rounded-xl border-4 border-white bg-gradient-to-br ${meta.accent} shadow-2xl shadow-slate-900/10`}
      dir={meta.direction}
    >
      <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="order-2 space-y-5 lg:order-1">
          <Button asChild variant="secondary" className="rounded-full bg-white/75 font-black text-slate-900">
            <Link href={`/learn/${letter.language}`}>
              <ArrowLeft className="size-4" aria-hidden="true" />
              সব অক্ষর
            </Link>
          </Button>
          <div className="flex flex-wrap items-center gap-3">
            <Badge className="bg-white/75 text-slate-900">{meta.banglaName}</Badge>
            <Badge className="bg-white/75 text-slate-900">অক্ষর {letter.order}</Badge>
          </div>
          <div className="flex items-end gap-5">
            <div className="grid size-32 place-items-center rounded-xl bg-slate-950 text-7xl font-black text-white shadow-xl sm:size-40 sm:text-8xl">
              {letter.letter}
            </div>
            <div className="pb-2">
              <p className="text-lg font-black text-slate-700">উচ্চারণ</p>
              <h1 className="text-4xl font-black leading-none text-slate-950 sm:text-5xl">
                {letter.banglaPronunciation ?? letter.pronunciation}
              </h1>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-xl font-black text-slate-700">যেমন: {letter.exampleWord}</p>
            <p className="text-lg font-bold text-slate-700">
              {letter.exampleWordMeaningBn}
              {letter.exampleWordMeaningEn ? ` / ${letter.exampleWordMeaningEn}` : ""}
            </p>
          </div>
          <AudioButton
            audio={letter.audio}
            text={letter.letter}
            language={letter.language}
            label="উচ্চারণ শুনি"
          />
        </div>
        <div className="order-1 lg:order-2">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-white/65">
            {letter.image ? (
              <LearningImage asset={letter.image} className="h-full w-full object-contain p-8" />
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
