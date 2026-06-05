import Link from "next/link"
import { notFound } from "next/navigation"

import { Navbar } from "@/components/navbar"
import {
  getLearningItemBySlug,
  getLearningItemsByLanguage,
  isLanguageCode,
  languageCodes,
  learningSectionLabels,
} from "@/data/learning-items"
import type {
  LanguageCode,
  LearningItem,
  LearningItemType,
} from "@/types/content"

import { LearningDetailFlipStage } from "./components"

const sectionTrail: Record<LearningItemType, string> = {
  vowel: "স্বরবর্ণ",
  consonant: "ব্যঞ্জনবর্ণ",
  letter: "বর্ণমালা",
  number: "সংখ্যা",
  punctuation: "যতিচিহ্ন",
}

type LetterDetailsPageProps = {
  params: Promise<{ slug: string }>
  searchParams?: Promise<{ language?: string | string[] }>
}

export function generateStaticParams() {
  const slugs = new Set<string>()

  for (const language of languageCodes) {
    for (const item of getLearningItemsByLanguage(language)) {
      slugs.add(item.slug)
    }
  }

  return Array.from(slugs, (slug) => ({ slug }))
}

export default async function LetterDetailsPage({
  params,
  searchParams,
}: LetterDetailsPageProps) {
  const { slug } = await params
  const query = await searchParams
  const requestedLanguage = Array.isArray(query?.language)
    ? query.language[0]
    : query?.language
  const selectedLanguage: LanguageCode =
    requestedLanguage && isLanguageCode(requestedLanguage)
      ? requestedLanguage
      : "bn"
  const item = getLearningItemBySlug(selectedLanguage, slug)

  if (!item) {
    notFound()
  }

  const items = getLearningItemsByLanguage(selectedLanguage)
  const currentIndex = items.findIndex((entry) => entry.slug === item.slug)
  const previous = items[(currentIndex - 1 + items.length) % items.length]
  const next = items[(currentIndex + 1) % items.length]
  const phrase = getPhrase(item)
  const sceneImage = getSceneImage(item)
  const sectionTitle =
    learningSectionLabels[selectedLanguage][item.type]?.title ??
    sectionTrail[item.type]

  return (
    <main className="min-h-svh overflow-y-auto bg-gradient-to-b from-sky-200 via-sky-50 to-white text-slate-800 lg:h-svh lg:overflow-hidden">
      <Decorations />

      <div className="relative mx-auto grid min-h-svh w-full max-w-[1280px] grid-rows-[auto_minmax(0,1fr)_auto] gap-3 px-4 py-3 sm:px-6 lg:h-svh lg:min-h-0">
        <Navbar currentSlug={slug} selectedLanguage={selectedLanguage} />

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

function FooterGrass() {
  return (
    <footer className="relative min-h-24 overflow-hidden rounded-t-2xl bg-gradient-to-t from-lime-300 to-lime-100 px-4 pt-7 pb-3 text-center">
      <span className="absolute bottom-2 left-2 text-4xl">🌿</span>
      <span className="absolute bottom-2 left-16 text-2xl">🌼</span>
      <span className="absolute right-4 bottom-2 text-5xl">🌈</span>
      <div className="relative mx-auto max-w-xl rounded-2xl bg-white/82 px-5 py-3 shadow-lg">
        <div className="flex justify-center gap-3 text-xs font-bold text-slate-600">
          <Link href="/#learning" className="hover:text-pink-600">
            💖 Parents Guide
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/#animals" className="hover:text-pink-600">
            🛡️ Privacy Policy
          </Link>
        </div>
        <p className="mt-2 text-sm font-black text-sky-700">
          Made with Love &amp; Magic for Little Learners 💗
        </p>
      </div>
    </footer>
  )
}

function Decorations() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
    >
      <span className="absolute top-28 left-4 text-2xl text-yellow-300">●</span>
      <span className="absolute top-40 right-12 text-4xl text-pink-100">●</span>
      <span className="absolute top-[34rem] left-10 text-lg text-pink-300">
        ✦
      </span>
      <span className="absolute top-[26rem] right-24 text-lg text-sky-300">
        ✦
      </span>
    </div>
  )
}

function getSceneImage(item: LearningItem) {
  if (
    item.exampleWord.includes("হাতি") ||
    item.exampleWordMeaningEn === "Elephant"
  ) {
    return "/images/detail/elephant-scene.svg"
  }

  return "/images/detail/elephant-scene.svg"
}

function getPhrase(item: LearningItem) {
  if (item.exampleWord.includes("হাতি")) {
    return [
      "হ তে হাতি,",
      "হাতি বনের সবার বড়।",
      "শুঁড় নেড়ে চলে ধীরে,",
      "সবাই দেখে দাঁড়িয়ে ঘিরে।",
    ]
  }

  const word = item.exampleWord

  return [
    `${item.symbol} তে ${word},`,
    `${word} শেখা মজার বড়।`,
    "ছবি দেখে বলি ধীরে,",
    "খেলতে খেলতে মনে ঘিরে।",
  ]
}
