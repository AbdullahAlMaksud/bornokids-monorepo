import { LanguageCard } from "@/components/learning/LanguageCard"
import { SectionHeader } from "@/components/learning/SectionHeader"
import { languageCodes } from "@/data/learning-items"

export default function AnimalsPage() {
  return (
    <main className="mx-auto min-h-svh max-w-7xl px-5 py-8 sm:px-8 lg:py-12">
      <SectionHeader
        eyebrow="প্রাণী ঘর"
        title="কোন ভাষায় প্রাণী দেখব?"
        description="প্রতিটি ভাষার শেখার বিষয়ের সঙ্গে থাকা প্রাণীগুলো এক জায়গায় দেখা যাবে।"
      />
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {languageCodes.map((language) => (
          <LanguageCard key={language} language={language} href={`/animals/${language}`} />
        ))}
      </div>
    </main>
  )
}
