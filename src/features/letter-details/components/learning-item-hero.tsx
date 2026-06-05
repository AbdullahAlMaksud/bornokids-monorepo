import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { AudioButton } from "./audio-button"
import { LearningImage } from "./learning-image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { languageLabels } from "@/data/learning-items"
import type { LearningItem } from "@/types/content"

interface LearningItemHeroProps {
  item: LearningItem
}

export function LearningItemHero({ item }: LearningItemHeroProps) {
  const meta = languageLabels[item.language]

  return (
    <section
      className={`overflow-hidden rounded-xl border-4 border-white bg-gradient-to-br ${meta.accent} shadow-2xl shadow-slate-900/10`}
      dir={meta.direction}
    >
      <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="order-2 space-y-5 lg:order-1">
          <Button
            asChild
            variant="secondary"
            className="rounded-full bg-white/75 font-black text-slate-900"
          >
            <Link href={`/?language=${item.language}#learning`}>
              <ArrowLeft className="size-4" aria-hidden="true" />
              সব শেখার বিষয়
            </Link>
          </Button>
          <div className="flex flex-wrap items-center gap-3">
            <Badge className="bg-white/75 text-slate-900">
              {meta.banglaName}
            </Badge>
            <Badge className="bg-white/75 text-slate-900">
              ধাপ {item.order}
            </Badge>
          </div>
          <div className="flex items-end gap-5">
            <div className="grid size-32 place-items-center rounded-xl bg-slate-950 text-7xl font-black text-white shadow-xl sm:size-40 sm:text-8xl">
              {item.symbol}
            </div>
            <div className="pb-2">
              <p className="text-lg font-black text-slate-700">উচ্চারণ</p>
              <h1 className="text-4xl leading-none font-black text-slate-950 sm:text-5xl">
                {item.banglaPronunciation ?? item.pronunciation}
              </h1>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-xl font-black text-slate-700">
              যেমন: {item.exampleWord}
            </p>
            <p className="text-lg font-bold text-slate-700">
              {item.exampleWordMeaningBn}
              {item.exampleWordMeaningEn
                ? ` / ${item.exampleWordMeaningEn}`
                : ""}
            </p>
          </div>
          <AudioButton
            audio={item.audio}
            text={item.symbol}
            language={item.language}
            label="উচ্চারণ শুনি"
          />
        </div>
        <div className="order-1 lg:order-2">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-white/65">
            {item.image ? (
              <LearningImage
                asset={item.image}
                className="h-full w-full object-contain p-8"
              />
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
