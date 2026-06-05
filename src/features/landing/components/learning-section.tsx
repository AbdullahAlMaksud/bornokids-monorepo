import Link from "next/link"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { LearningItem, LearningItemType } from "@/types/content"

export type SectionPalette = {
  tile: string
  icon: string
  title: string
  shadow: string
}

export const palettes: Partial<Record<LearningItemType, SectionPalette>> = {
  vowel: {
    tile: "from-sky-300 to-sky-500",
    icon: "from-pink-300 to-pink-600",
    title: "text-pink-600",
    shadow: "shadow-sky-200/70",
  },
  consonant: {
    tile: "from-lime-300 to-green-500",
    icon: "from-lime-200 to-green-500",
    title: "text-green-600",
    shadow: "shadow-green-200/70",
  },
  letter: {
    tile: "from-sky-300 to-sky-500",
    icon: "from-pink-300 to-pink-600",
    title: "text-pink-600",
    shadow: "shadow-sky-200/70",
  },
  number: {
    tile: "from-yellow-300 to-amber-500",
    icon: "from-yellow-300 to-amber-500",
    title: "text-amber-500",
    shadow: "shadow-amber-200/70",
  },
  punctuation: {
    tile: "from-violet-300 to-purple-500",
    icon: "from-violet-300 to-purple-500",
    title: "text-violet-500",
    shadow: "shadow-violet-200/70",
  },
}

export const sectionIcons: Partial<Record<LearningItemType, string>> = {
  vowel: "🌸",
  consonant: "☘️",
  letter: "🌸",
  number: "🔢",
  punctuation: "❧",
}

export function LearningSection({
  title,
  type,
  items,
  compact = false,
  dense = false,
  wideTiles = false,
}: {
  title: string
  type: LearningItemType
  items: LearningItem[]
  compact?: boolean
  dense?: boolean
  wideTiles?: boolean
}) {
  const palette = palettes[type] ?? palettes.letter!

  return (
    <Card
      className={cn(
        "rounded-3xl border border-white/90 bg-white/88 p-0 shadow-xl backdrop-blur",
        palette.shadow,
        compact ? "min-h-60" : "min-h-45"
      )}
    >
      <CardHeader className="px-4 pt-4 pb-0 sm:px-5">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "grid size-12 place-items-center rounded-xl bg-linear-to-br text-2xl shadow-lg",
              palette.icon
            )}
          >
            {sectionIcons[type] ?? "🌸"}
          </span>
          <h2
            className={cn(
              "font-heading text-2xl font-black sm:text-3xl",
              palette.title
            )}
          >
            {title}
          </h2>
        </div>
      </CardHeader>

      <CardContent className="px-4 pt-4 pb-10 sm:px-5 sm:pb-5">
        <div
          className={cn(
            "grid gap-3",
            compact
              ? wideTiles
                ? "grid-cols-3 min-[420px]:grid-cols-4 sm:grid-cols-6"
                : "grid-cols-4 min-[420px]:grid-cols-5"
              : "grid-cols-3 min-[420px]:grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-5",
            dense &&
              "grid-cols-4 min-[420px]:grid-cols-5 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-5"
          )}
        >
          {items.map((item) => (
            <LearningTile
              key={item.slug}
              item={item}
              palette={palette}
              compact={compact}
              wide={wideTiles}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function LearningTile({
  item,
  palette,
  compact,
  wide,
}: {
  item: LearningItem
  palette: SectionPalette
  compact?: boolean
  wide?: boolean
}) {
  return (
    <Link
      href={`/letter-details/${item.slug}?language=${item.language}`}
      className={cn(
        "group relative grid place-items-center rounded-2xl bg-linear-to-br p-1 text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl focus-visible:ring-4 focus-visible:ring-pink-300 focus-visible:outline-none",
        palette.tile,
        compact
          ? "h-40 min-[420px]:h-60 sm:h-60"
          : "h-40 min-[420px]:h-60 sm:h-60",
        wide && "px-2"
      )}
    >
      <span
        className={cn(
          "font-heading leading-none font-black drop-shadow-sm",
          compact
            ? "text-6xl min-[420px]:text-6xl"
            : "text-7xl min-[420px]:text-7xl",
          wide && "text-5xl sm:text-6xl"
        )}
      >
        {item.symbol}
      </span>
      <span className="sr-only">{item.exampleWord}</span>
    </Link>
  )
}
