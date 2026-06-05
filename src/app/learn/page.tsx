import { LanguageCard } from "@/components/learning/LanguageCard"
import { SectionHeader } from "@/components/learning/SectionHeader"
import { languageCodes } from "@/data/learning-items"

export default function LearnPage() {
  return (
    <main className="mx-auto min-h-svh max-w-7xl px-5 py-8 sm:px-8 lg:py-12">
      <SectionHeader
        eyebrow="ভাষা বাছাই"
        title="আজ কোন ভাষায় শিখব?"
        description="বাংলা, ইংরেজি বা আরবি বেছে নাও। অক্ষর, সংখ্যা, যতিচিহ্ন, উচ্চারণ, শব্দ, প্রাণী আর ছড়ায় শেখা হবে।"
      />
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {languageCodes.map((language) => (
          <LanguageCard key={language} language={language} />
        ))}
      </div>
    </main>
  )
}
