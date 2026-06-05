import { notFound } from "next/navigation"

import { AnimalCard } from "@/components/learning/AnimalCard"
import { SectionHeader } from "@/components/learning/SectionHeader"
import {
  getAnimalsByLanguage,
  isLanguageCode,
  languageCodes,
  languageLabels,
} from "@/data/learning-items"

export function generateStaticParams() {
  return languageCodes.map((language) => ({ language }))
}

export default async function LanguageAnimalsPage({
  params,
}: {
  params: Promise<{ language: string }>
}) {
  const { language } = await params

  if (!isLanguageCode(language)) {
    notFound()
  }

  const animals = getAnimalsByLanguage(language)
  const meta = languageLabels[language]

  return (
    <main className="mx-auto min-h-svh max-w-7xl px-5 py-8 sm:px-8 lg:py-12" dir={meta.direction}>
      <SectionHeader
        eyebrow={meta.banglaName}
        title={`${meta.nativeName} প্রাণী`}
        description="শেখার বিষয়ের সঙ্গে থাকা সব প্রাণী এখানে একসঙ্গে। ছবিতে চাপ না দিলেও চোখে পড়বে, আর শুনতে চাইলে বোতাম চাপো।"
      />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {animals.map((animal, index) => (
          <AnimalCard key={`${animal.name}-${index}`} animal={animal} language={language} />
        ))}
      </div>
    </main>
  )
}
