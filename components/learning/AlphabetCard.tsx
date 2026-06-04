import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { LearningImage } from "@/components/learning/LearningImage"
import { languageLabels } from "@/src/data/letters"
import type { Letter } from "@/src/types/content"

interface AlphabetCardProps {
  letter: Letter
}

export function AlphabetCard({ letter }: AlphabetCardProps) {
  const meta = languageLabels[letter.language]

  return (
    <Link href={`/learn/${letter.language}/${letter.slug}`} className="group block focus-visible:outline-none">
      <Card className="overflow-hidden border-4 border-white bg-white/90 shadow-lg shadow-slate-900/6 transition duration-200 group-hover:-translate-y-1 group-hover:shadow-xl group-focus-visible:ring-4 group-focus-visible:ring-primary/30">
        <div className={`bg-gradient-to-br ${meta.accent} p-4`}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-white/60">
            {letter.image ? (
              <LearningImage
                asset={letter.image}
                className="h-full w-full object-contain p-4 transition duration-200 group-hover:scale-105"
              />
            ) : null}
          </div>
        </div>
        <div className="grid grid-cols-[auto_1fr] gap-4 p-5" dir={meta.direction}>
          <div className="grid size-20 place-items-center rounded-lg bg-slate-950 text-5xl font-black text-white">
            {letter.letter}
          </div>
          <div className="min-w-0">
            <Badge className="bg-primary/10 text-primary">ধাপ {letter.order}</Badge>
            <h3 className="mt-3 truncate text-2xl font-black text-slate-950">{letter.exampleWord}</h3>
            <p className="mt-1 text-base font-bold text-muted-foreground">
              {letter.banglaPronunciation ?? letter.pronunciation}
            </p>
          </div>
        </div>
      </Card>
    </Link>
  )
}
