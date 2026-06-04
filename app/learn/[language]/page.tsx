import { notFound } from "next/navigation"

import { AlphabetCard } from "@/components/learning/AlphabetCard"
import { SectionHeader } from "@/components/learning/SectionHeader"
import {
  getLettersByLanguage,
  isLanguageCode,
  languageCodes,
  languageLabels,
} from "@/src/data/letters"

export function generateStaticParams() {
  return languageCodes.map((language) => ({ language }))
}

export default async function LanguageLearnPage({
  params,
}: {
  params: Promise<{ language: string }>
}) {
  const { language } = await params

  if (!isLanguageCode(language)) {
    notFound()
  }

  const letters = getLettersByLanguage(language)
  const meta = languageLabels[language]

  return (
    <main className="mx-auto min-h-svh max-w-7xl px-5 py-8 sm:px-8 lg:py-12" dir={meta.direction}>
      <SectionHeader
        eyebrow={meta.banglaName}
        title={`${meta.nativeName} অক্ষর শেখা`}
        description={meta.tagline}
      />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {letters.map((letter) => (
          <AlphabetCard key={letter.slug} letter={letter} />
        ))}
      </div>
    </main>
  )
}
