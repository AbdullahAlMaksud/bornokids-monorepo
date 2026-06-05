import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronDown, Settings, Volume2 } from "lucide-react"
import { notFound } from "next/navigation"

import { LearningDetailFlipStage } from "@/components/learning/LearningDetailFlipStage"
import { cn } from "@/lib/utils"
import {
  getLearningItemBySlug,
  getLearningItemsByLanguage,
  isLanguageCode,
  languageCodes,
  learningSectionLabels,
} from "@/data/learning-items"
import type { LanguageCode, LearningItem, LearningItemType } from "@/types/content"

const sectionTrail: Record<LearningItemType, string> = {
  vowel: "স্বরবর্ণ",
  consonant: "ব্যঞ্জনবর্ণ",
  letter: "বর্ণমালা",
  number: "সংখ্যা",
  punctuation: "যতিচিহ্ন",
}

export function generateStaticParams() {
  return languageCodes.flatMap((language) =>
    getLearningItemsByLanguage(language).map((item) => ({
      language,
      slug: item.slug,
    }))
  )
}

export default async function LearningItemPage({
  params,
}: {
  params: Promise<{ language: string; slug: string }>
}) {
  const { language, slug } = await params

  if (!isLanguageCode(language)) {
    notFound()
  }

  const item = getLearningItemBySlug(language, slug)

  if (!item) {
    notFound()
  }

  const items = getLearningItemsByLanguage(language)
  const currentIndex = items.findIndex((entry) => entry.slug === item.slug)
  const previous = items[(currentIndex - 1 + items.length) % items.length]
  const next = items[(currentIndex + 1) % items.length]
  const phrase = getPhrase(item)
  const sceneImage = getSceneImage(item)
  const sectionTitle = learningSectionLabels[language][item.type]?.title ?? sectionTrail[item.type]

  return (
    <main className="min-h-svh overflow-y-auto bg-gradient-to-b from-sky-200 via-sky-50 to-white text-slate-800 lg:h-svh lg:overflow-hidden">
      <Decorations />

      <div className="relative mx-auto grid min-h-svh w-full max-w-[1280px] grid-rows-[auto_minmax(0,1fr)_auto] gap-3 px-4 py-3 sm:px-6 lg:h-svh lg:min-h-0">
        <Header selectedLanguage={language} />

        <LearningDetailFlipStage
          item={item}
          next={next}
          phrase={phrase}
          previous={previous}
          sceneImage={sceneImage}
          sectionTitle={sectionTitle}
        />

        <FooterGrass />
      </div>
    </main>
  )
}

function Header({ selectedLanguage }: { selectedLanguage: LanguageCode }) {
  return (
    <header className="relative z-10 rounded-2xl bg-white/94 p-3 shadow-2xl shadow-sky-300/50 ring-1 ring-white/80 backdrop-blur">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="flex min-w-44 items-center gap-2">
          <span className="grid size-12 place-items-center overflow-hidden rounded-xl bg-yellow-100 shadow-inner">
            <Image
              src="/images/tiger-mascot.svg"
              alt=""
              width={70}
              height={60}
              className="mt-2 w-16 max-w-none"
            />
          </span>
          <span>
            <span className="block text-xl font-black leading-none text-pink-600 sm:text-2xl">
              শিশুশিক্ষা
            </span>
            <span className="mt-1 block text-[11px] font-bold text-slate-500">
              ছবি, ছড়া আর খেলায় শিখি
            </span>
          </span>
        </Link>

        <nav className="grid flex-1 gap-2 sm:grid-cols-3 md:max-w-[620px]" aria-label="ভাষা নির্বাচন">
          {languageCodes.map((language) => {
            const isSelected = selectedLanguage === language
            const label =
              language === "bn" ? "বাংলা" : language === "en" ? "ছড়া-কবিতা" : "আরও মজা..."

            return (
              <Link
                key={language}
                href={language === "bn" ? "/" : `/?language=${language}`}
                className={cn(
                  "flex h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-black text-white shadow-lg transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-300 sm:text-base",
                  language === "bn" && "bg-gradient-to-r from-violet-700 to-purple-600",
                  language === "en" && "bg-gradient-to-r from-yellow-400 to-amber-500",
                  language === "ar" && "bg-gradient-to-r from-pink-500 to-rose-600",
                  !isSelected && "opacity-95"
                )}
              >
                {label}
                {language === "bn" ? <ChevronDown className="size-4" aria-hidden="true" /> : null}
              </Link>
            )
          })}
        </nav>

        <div className="flex justify-center gap-2">
          <IconButton label="সেটিংস">
            <Settings className="size-5" aria-hidden="true" />
          </IconButton>
          <IconButton label="শব্দ">
            <Volume2 className="size-5" aria-hidden="true" />
          </IconButton>
        </div>
      </div>
    </header>
  )
}

function IconButton({ children, label }: { children: ReactNode; label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="grid size-11 place-items-center rounded-full bg-sky-50 text-sky-700 shadow-lg shadow-slate-200 transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-200"
    >
      {children}
    </button>
  )
}

function FooterGrass() {
  return (
    <footer className="relative min-h-24 overflow-hidden rounded-t-2xl bg-gradient-to-t from-lime-300 to-lime-100 px-4 pb-3 pt-7 text-center">
      <span className="absolute bottom-2 left-2 text-4xl">🌿</span>
      <span className="absolute bottom-2 left-16 text-2xl">🌼</span>
      <span className="absolute bottom-2 right-4 text-5xl">🌈</span>
      <div className="relative mx-auto max-w-xl rounded-2xl bg-white/82 px-5 py-3 shadow-lg">
        <div className="flex justify-center gap-3 text-xs font-bold text-slate-600">
          <Link href="/learn/bn" className="hover:text-pink-600">
            💖 Parents Guide
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/animals" className="hover:text-pink-600">
            🛡️ Privacy Policy
          </Link>
        </div>
        <p className="mt-2 text-sm font-black text-sky-700">
          Made with Love & Magic for Little Learners 💗
        </p>
      </div>
    </footer>
  )
}

function Decorations() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      <span className="absolute left-4 top-28 text-2xl text-yellow-300">●</span>
      <span className="absolute right-12 top-40 text-4xl text-pink-100">●</span>
      <span className="absolute left-10 top-[34rem] text-lg text-pink-300">✦</span>
      <span className="absolute right-24 top-[26rem] text-lg text-sky-300">✦</span>
    </div>
  )
}

function getSceneImage(item: LearningItem) {
  if (item.exampleWord.includes("হাতি") || item.exampleWordMeaningEn === "Elephant") {
    return "/images/detail/elephant-scene.svg"
  }

  return "/images/detail/elephant-scene.svg"
}

function getPhrase(item: LearningItem) {
  if (item.exampleWord.includes("হাতি")) {
    return ["হ তে হাতি,", "হাতি বনের সবার বড়।", "শুঁড় নেড়ে চলে ধীরে,", "সবাই দেখে দাঁড়িয়ে ঘিরে।"]
  }

  const word = item.exampleWord
  return [
    `${item.symbol} তে ${word},`,
    `${word} শেখা মজার বড়।`,
    "ছবি দেখে বলি ধীরে,",
    "খেলতে খেলতে মনে ঘিরে।",
  ]
}
