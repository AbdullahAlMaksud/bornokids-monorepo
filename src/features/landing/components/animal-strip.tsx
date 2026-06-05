import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const animalCards = [
  {
    symbol: "অ",
    word: "অজগর",
    slug: "/letter-details/aw?language=bn",
    image: "/images/animals/snake.svg",
  },
  {
    symbol: "আ",
    word: "আম",
    slug: "/letter-details/aa?language=bn",
    image: "/images/animals/mango.svg",
  },
  {
    symbol: "ই",
    word: "ইঁদুর",
    slug: "/letter-details/i?language=bn",
    image: "/images/animals/animal-template.svg",
  },
  {
    symbol: "ক",
    word: "কাক",
    slug: "/letter-details/ko?language=bn",
    image: "/images/animals/crow.svg",
  },
  {
    symbol: "গ",
    word: "গরু",
    slug: "/letter-details/go?language=bn",
    image: "/images/animals/cow.svg",
  },
]

export function AnimalStrip() {
  return (
    <Card className="relative mt-6 rounded-3xl border border-pink-100 bg-pink-50/80 p-0 shadow-xl shadow-pink-200/60">
      <CardHeader className="px-4 pt-4 pb-0 sm:px-5">
        <div className="flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-xl bg-linear-to-br from-pink-300 to-pink-500 text-2xl shadow-lg">
            🐾
          </span>
          <h2 className="font-heading text-2xl font-black text-pink-600 sm:text-3xl">
            বর্ণ দিয়ে প্রাণী চেনো
          </h2>
        </div>
      </CardHeader>

      <CardContent className="px-4 pt-4 pb-5 sm:px-5">
        <div className="flex gap-4 overflow-x-auto pr-4 pb-2 sm:gap-5 sm:overflow-hidden sm:pr-16">
          {animalCards.map((card) => (
            <Link
              key={card.slug}
              href={card.slug}
              className="grid min-w-50 grid-cols-[64px_1fr] items-center gap-4 rounded-2xl bg-white p-4 shadow-lg shadow-pink-200/70 transition hover:-translate-y-1 focus-visible:ring-4 focus-visible:ring-pink-300 focus-visible:outline-none sm:min-w-55 sm:grid-cols-[72px_1fr] sm:p-5"
            >
              <div>
                <p className="text-5xl leading-none font-black text-pink-600 sm:text-6xl">
                  {card.symbol}
                </p>
                <p className="mt-1 text-xl font-black text-slate-800 sm:text-2xl">
                  {card.word}
                </p>
              </div>
              <Image
                src={card.image}
                alt={card.word}
                width={110}
                height={110}
                className="h-24 w-24 object-contain sm:h-28 sm:w-28"
              />
            </Link>
          ))}
        </div>

        <Button
          asChild
          size="icon"
          className="absolute top-1/2 right-4 hidden size-16 -translate-y-1/2 rounded-full bg-pink-500 text-white shadow-xl shadow-pink-300/70 hover:bg-pink-600 sm:grid"
          aria-label="আরও প্রাণী"
        >
          <Link href="#animals">
            <ChevronRight className="size-9" aria-hidden="true" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
