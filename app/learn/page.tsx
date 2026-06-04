import { LanguageCard } from "@/components/learning/LanguageCard"
import { SectionHeader } from "@/components/learning/SectionHeader"
import { languageCodes } from "@/src/data/letters"

export default function LearnPage() {
  return (
    <main className="mx-auto min-h-svh max-w-7xl px-5 py-8 sm:px-8 lg:py-12">
      <SectionHeader
        eyebrow="ভাষা বাছাই"
        title="আজ কোন অক্ষর শিখব?"
        description="বাংলা, ইংরেজি বা আরবি বেছে নাও। প্রতিটি অক্ষরের সঙ্গে আছে বড় ছবি, উচ্চারণ, শব্দ, প্রাণী আর ছড়া।"
      />
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {languageCodes.map((language) => (
          <LanguageCard key={language} language={language} />
        ))}
      </div>
    </main>
  )
}
