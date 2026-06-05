import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"
import {
  getLearningItemSections,
  isLanguageCode,
  languageLabels,
} from "@/data/learning-items"
import type { LanguageCode } from "@/types/content"

import {
  AnimalStrip,
  Decorations,
  HeroSection,
  LearningSection,
} from "./components"

type HomePageProps = {
  searchParams?: Promise<{ language?: string | string[] }>
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const query = await searchParams
  const requestedLanguage = Array.isArray(query?.language)
    ? query.language[0]
    : query?.language
  const selectedLanguage: LanguageCode =
    requestedLanguage && isLanguageCode(requestedLanguage)
      ? requestedLanguage
      : "bn"
  const meta = languageLabels[selectedLanguage]
  const sections = getLearningItemSections(selectedLanguage)
  const primarySections = sections.filter((section) =>
    ["vowel", "consonant", "letter"].includes(section.type)
  )
  const numberSection = sections.find((section) => section.type === "number")
  const punctuationSection = sections.find(
    (section) => section.type === "punctuation"
  )

  return (
    <main className="min-h-svh overflow-hidden bg-gradient-to-b from-sky-50 via-white to-pink-50 text-slate-900">
      <Decorations />

      <div className="relative mx-auto w-full max-w-[1180px] px-4 pt-5 pb-8 sm:px-6">
        <Navbar selectedLanguage={selectedLanguage} />
        <HeroSection />

        <div id="learning" className="space-y-5" dir={meta.direction}>
          {primarySections.map((section) => (
            <LearningSection
              key={section.type}
              title={section.meta?.title ?? meta.nativeName}
              type={section.type}
              items={section.items}
              dense={section.type === "consonant"}
            />
          ))}

          <div>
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

        <div id="animals">
          <AnimalStrip />
        </div>
        <Footer />
      </div>
    </main>
  )
}
