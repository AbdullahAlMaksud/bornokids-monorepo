import { notFound } from "next/navigation"

import { LearningItemCard } from "@/components/learning/LearningItemCard"
import { SectionHeader } from "@/components/learning/SectionHeader"
import {
  getLearningItemSections,
  isLanguageCode,
  languageCodes,
  languageLabels,
} from "@/data/learning-items"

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

  const sections = getLearningItemSections(language)
  const meta = languageLabels[language]

  return (
    <main className="mx-auto min-h-svh max-w-7xl px-5 py-8 sm:px-8 lg:py-12" dir={meta.direction}>
      <SectionHeader
        eyebrow={meta.banglaName}
        title={`${meta.nativeName} শেখা`}
        description={meta.tagline}
      />
      <div className="mt-8 space-y-10">
        {sections.map((section) => (
          <section key={section.type}>
            <SectionHeader
              eyebrow={section.meta?.subtitle}
              title={section.meta?.title ?? section.type}
              description={`${section.items.length}টি বিষয়`}
            />
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {section.items.map((item) => (
                <LearningItemCard key={item.slug} item={item} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}
