import Image from "next/image"
import Link from "next/link"
import { ChevronDown, ChevronRight, Settings, Volume2 } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  getLearningItemSections,
  isLanguageCode,
  languageCodes,
  languageLabels,
} from "@/data/learning-items"
import type { LanguageCode, LearningItem, LearningItemType } from "@/types/content"

type HomePageProps = {
  searchParams?: Promise<{ language?: string | string[] }>
}

type SectionPalette = {
  tile: string
  icon: string
  title: string
  shadow: string
}

const palettes: Partial<Record<LearningItemType, SectionPalette>> = {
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

const sectionIcons: Partial<Record<LearningItemType, string>> = {
  vowel: "🌸",
  consonant: "☘️",
  letter: "🌸",
  number: "🔢",
  punctuation: "❧",
}

const animalCards = [
  {
    symbol: "অ",
    word: "অজগর",
    slug: "/learn/bn/aw",
    image: "/images/animals/snake.svg",
  },
  {
    symbol: "আ",
    word: "আম",
    slug: "/learn/bn/aa",
    image: "/images/animals/mango.svg",
  },
  {
    symbol: "ই",
    word: "ইঁদুর",
    slug: "/learn/bn/i",
    image: "/images/animals/animal-template.svg",
  },
  {
    symbol: "ক",
    word: "কাক",
    slug: "/learn/bn/ko",
    image: "/images/animals/crow.svg",
  },
  {
    symbol: "গ",
    word: "গরু",
    slug: "/learn/bn/go",
    image: "/images/animals/cow.svg",
  },
]

export default async function HomePage({ searchParams }: HomePageProps) {
  const query = await searchParams
  const requestedLanguage = Array.isArray(query?.language)
    ? query?.language[0]
    : query?.language
  const selectedLanguage: LanguageCode =
    requestedLanguage && isLanguageCode(requestedLanguage) ? requestedLanguage : "bn"
  const meta = languageLabels[selectedLanguage]
  const sections = getLearningItemSections(selectedLanguage)
  const primarySections = sections.filter((section) =>
    ["vowel", "consonant", "letter"].includes(section.type)
  )
  const numberSection = sections.find((section) => section.type === "number")
  const punctuationSection = sections.find((section) => section.type === "punctuation")

  return (
    <main className="min-h-svh overflow-hidden bg-gradient-to-b from-sky-50 via-white to-pink-50 text-slate-900">
      <Decorations />

      <div className="relative mx-auto w-full max-w-[1180px] px-4 pb-8 pt-5 sm:px-6">
        <Header selectedLanguage={selectedLanguage} />

        <section className="relative grid min-h-[330px] items-center pt-10 md:grid-cols-[1fr_370px] md:pt-14">
          <div className="mx-auto max-w-xl text-center">
            <h1 className="font-heading text-5xl font-black leading-tight text-pink-600 drop-shadow-sm sm:text-6xl">
              স্বাগতম ছোট বন্ধু!
            </h1>
            <p className="mt-4 text-2xl font-black leading-relaxed text-slate-700">
              চলো আজ বর্ণমালা শিখি
              <br />
              মজা করে, খেলতে খেলতে 😊
            </p>
          </div>

          <div className="pointer-events-none mx-auto -mt-3 hidden w-[360px] md:block">
            <Image
              src="/images/tiger-mascot.svg"
              alt="হাসিখুশি বাঘ বন্ধু"
              width={430}
              height={365}
              priority
              className="h-auto w-full"
            />
          </div>
        </section>

        <div className="space-y-5" dir={meta.direction}>
          {primarySections.map((section) => (
            <LearningSection
              key={section.type}
              title={section.meta?.title ?? meta.nativeName}
              type={section.type}
              items={section.items}
              dense={section.type === "consonant"}
            />
          ))}

          <div className="grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
            {numberSection ? (
              <LearningSection
                title={numberSection.meta?.title ?? "সংখ্যা"}
                type={numberSection.type}
                items={numberSection.items}
                compact
              />
            ) : null}
            {punctuationSection ? (
              <LearningSection
                title={punctuationSection.meta?.title ?? "যতিচিহ্ন"}
                type={punctuationSection.type}
                items={punctuationSection.items}
                compact
                wideTiles
              />
            ) : null}
          </div>
        </div>

        <AnimalStrip />
        <Footer />
      </div>
    </main>
  )
}

function Header({ selectedLanguage }: { selectedLanguage: LanguageCode }) {
  return (
    <header className="relative z-10 rounded-[2rem] bg-white/92 p-4 shadow-2xl shadow-slate-300/40 ring-1 ring-white/80 backdrop-blur">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <Link href="/" className="flex min-w-56 items-center gap-3">
          <span className="grid size-16 place-items-center overflow-hidden rounded-2xl bg-yellow-100 shadow-inner">
            <Image
              src="/images/tiger-mascot.svg"
              alt=""
              width={86}
              height={74}
              className="mt-2 w-20 max-w-none"
            />
          </span>
          <span>
            <span className="block text-3xl font-black leading-none text-pink-600">
              শিশুশিক্ষা
            </span>
            <span className="mt-1 block text-sm font-bold text-slate-500">
              ছবি, ছড়া আর খেলায় শিখি
            </span>
          </span>
        </Link>

        <nav className="grid flex-1 gap-3 sm:grid-cols-3 lg:max-w-[650px]" aria-label="ভাষা নির্বাচন">
          {languageCodes.map((language) => {
            const isSelected = selectedLanguage === language
            const label =
              language === "bn" ? "বাংলা" : language === "en" ? "ছড়া-কবিতা" : "আরও মজা..."

            return (
              <Link
                key={language}
                href={language === "bn" ? "/" : `/?language=${language}`}
                className={cn(
                  "flex h-14 items-center justify-center gap-2 rounded-full px-6 text-lg font-black text-white shadow-lg transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-300",
                  language === "bn" && "bg-gradient-to-r from-fuchsia-500 to-pink-500",
                  language === "en" && "bg-gradient-to-r from-yellow-400 to-amber-500",
                  language === "ar" && "bg-gradient-to-r from-pink-500 to-rose-600",
                  !isSelected && "opacity-95"
                )}
              >
                {label}
                {language === "bn" ? <ChevronDown className="size-5" aria-hidden="true" /> : null}
              </Link>
            )
          })}
        </nav>

        <div className="flex justify-center gap-3">
          <IconButton label="সেটিংস">
            <Settings className="size-6" aria-hidden="true" />
          </IconButton>
          <IconButton label="শব্দ">
            <Volume2 className="size-6" aria-hidden="true" />
          </IconButton>
        </div>
      </div>
    </header>
  )
}

function LearningSection({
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
    <section
      className={cn(
        "rounded-3xl border border-white/90 bg-white/88 p-4 shadow-xl backdrop-blur",
        palette.shadow,
        compact ? "min-h-[210px]" : "min-h-[150px]"
      )}
    >
      <div className="mb-4 flex items-center gap-3">
        <span
          className={cn(
            "grid size-11 place-items-center rounded-xl bg-gradient-to-br text-xl shadow-lg",
            palette.icon
          )}
        >
          {sectionIcons[type] ?? "🌸"}
        </span>
        <h2 className={cn("font-heading text-3xl font-black", palette.title)}>
          {title}
        </h2>
      </div>

      <div
        className={cn(
          "grid gap-3",
          compact
            ? wideTiles
              ? "grid-cols-4 sm:grid-cols-6"
              : "grid-cols-5"
            : "grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-11",
          dense && "grid-cols-5 sm:grid-cols-7 md:grid-cols-9 lg:grid-cols-10"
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
    </section>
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
      href={`/learn/${item.language}/${item.slug}`}
      className={cn(
        "group relative grid place-items-center rounded-xl bg-gradient-to-br p-1 text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-300",
        palette.tile,
        compact ? "h-16 sm:h-[72px]" : "h-[86px] sm:h-[94px]",
        wide && "px-2"
      )}
    >
      <span
        className={cn(
          "font-heading font-black leading-none drop-shadow-sm",
          compact ? "text-4xl" : "text-5xl",
          wide && "text-3xl sm:text-4xl"
        )}
      >
        {item.symbol}
      </span>
      <span className="absolute bottom-2 left-1/2 grid size-5 -translate-x-1/2 place-items-center rounded-full bg-white/80 text-slate-600 shadow">
        <Volume2 className="size-3" aria-hidden="true" />
      </span>
      <span className="sr-only">{item.exampleWord}</span>
    </Link>
  )
}

function AnimalStrip() {
  return (
    <section className="relative mt-6 rounded-3xl border border-pink-100 bg-pink-50/80 p-5 shadow-xl shadow-pink-200/60">
      <div className="mb-4 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-pink-300 to-pink-500 text-xl shadow-lg">
          🐾
        </span>
        <h2 className="font-heading text-3xl font-black text-pink-600">
          বর্ণ দিয়ে প্রাণী চেনো
        </h2>
      </div>

      <div className="flex gap-5 overflow-hidden pr-12">
        {animalCards.map((card) => (
          <Link
            key={card.slug}
            href={card.slug}
            className="grid min-w-[205px] grid-cols-[54px_1fr] items-center gap-3 rounded-2xl bg-white p-4 shadow-lg shadow-pink-200/70 transition hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-300"
          >
            <div>
              <p className="text-5xl font-black leading-none text-pink-600">{card.symbol}</p>
              <p className="mt-1 text-xl font-black text-slate-800">{card.word}</p>
              <span className="mt-2 grid size-8 place-items-center rounded-full bg-pink-500 text-white">
                <Volume2 className="size-4" aria-hidden="true" />
              </span>
            </div>
            <Image
              src={card.image}
              alt={card.word}
              width={100}
              height={100}
              className="h-24 w-24 object-contain"
            />
          </Link>
        ))}
      </div>

      <button
        type="button"
        aria-label="আরও প্রাণী"
        className="absolute right-4 top-1/2 grid size-14 -translate-y-1/2 place-items-center rounded-full bg-pink-500 text-white shadow-xl shadow-pink-300/70"
      >
        <ChevronRight className="size-8" aria-hidden="true" />
      </button>
    </section>
  )
}

function IconButton({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="grid size-14 place-items-center rounded-full bg-white text-sky-700 shadow-lg shadow-slate-200 transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-200"
    >
      {children}
    </button>
  )
}

function Footer() {
  return (
    <footer className="relative flex flex-col items-center gap-2 px-4 pb-2 pt-8 text-center text-sm font-bold text-slate-600">
      <span className="absolute bottom-2 left-2 text-4xl">🎉</span>
      <span className="absolute bottom-1 right-3 text-5xl">🌈</span>
      <div className="flex gap-4">
        <Link href="/learn/bn" className="hover:text-pink-600">
          Parents Guide
        </Link>
        <span className="text-slate-300">|</span>
        <Link href="/animals" className="hover:text-pink-600">
          Privacy Policy
        </Link>
      </div>
      <p className="font-black text-sky-700">Made with Love & Magic for Little Learners 💗</p>
    </footer>
  )
}

function Decorations() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      <span className="absolute left-7 top-40 text-lg text-yellow-300">✦</span>
      <span className="absolute left-14 top-72 text-lg text-pink-400">✦</span>
      <span className="absolute left-48 top-96 text-lg text-yellow-300">✦</span>
      <span className="absolute right-80 top-[23rem] text-xl text-sky-300">✦</span>
      <span className="absolute right-16 top-40 text-4xl text-yellow-200">●</span>
      <span className="absolute right-4 top-80 text-5xl text-pink-100">●</span>
    </div>
  )
}
