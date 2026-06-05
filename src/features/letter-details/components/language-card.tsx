import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { languageLabels } from "@/data/learning-items"
import type { LanguageCode } from "@/types/content"

interface LanguageCardProps {
  language: LanguageCode
  href?: string
}

const previewSymbols: Record<LanguageCode, string[]> = {
  bn: ["অ", "১", "।"],
  en: ["A", "1", "?"],
  ar: ["ا", "١", "؟"],
}

export function LanguageCard({
  language,
  href = language === "bn" ? "/" : `/?language=${language}`,
}: LanguageCardProps) {
  const meta = languageLabels[language]

  return (
    <Link href={href} className="group block focus-visible:outline-none">
      <Card
        className={cn(
          "min-h-64 overflow-hidden border-4 border-white/80 bg-gradient-to-br p-6 shadow-xl shadow-slate-900/8 transition duration-200 group-hover:-translate-y-1 group-hover:shadow-2xl group-focus-visible:ring-4 group-focus-visible:ring-primary/30",
          meta.accent
        )}
      >
        <div className="flex h-full flex-col justify-between gap-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-black text-slate-700/70 uppercase">
                {meta.name}
              </p>
              <h3 className="mt-1 text-4xl font-black text-slate-900">
                {meta.nativeName}
              </h3>
            </div>
            <span className="grid size-12 place-items-center rounded-full bg-white/80 text-slate-900 transition group-hover:translate-x-1">
              <ArrowRight className="size-6" aria-hidden="true" />
            </span>
          </div>
          <div className="flex items-end justify-between gap-4">
            <p className="max-w-44 text-lg leading-7 font-extrabold text-slate-800">
              {meta.tagline}
            </p>
            <div className="flex -space-x-3" dir={meta.direction}>
              {previewSymbols[language].map((symbol) => (
                <span
                  key={symbol}
                  className="grid size-16 place-items-center rounded-full border-4 border-white bg-white/85 text-3xl font-black text-slate-900 shadow-md"
                >
                  {symbol}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </Link>
  )
}
