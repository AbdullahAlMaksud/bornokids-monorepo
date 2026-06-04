import { notFound } from "next/navigation"

import { AnimalCard } from "@/components/learning/AnimalCard"
import { LetterHero } from "@/components/learning/LetterHero"
import { RhymeCard } from "@/components/learning/RhymeCard"
import { SectionHeader } from "@/components/learning/SectionHeader"
import { WordCard } from "@/components/learning/WordCard"
import {
  getLetterBySlug,
  getLettersByLanguage,
  isLanguageCode,
  languageCodes,
  languageLabels,
} from "@/src/data/letters"

export function generateStaticParams() {
  return languageCodes.flatMap((language) =>
    getLettersByLanguage(language).map((letter) => ({
      language,
      slug: letter.slug,
    }))
  )
}

export default async function LetterPage({
  params,
}: {
  params: Promise<{ language: string; slug: string }>
}) {
  const { language, slug } = await params

  if (!isLanguageCode(language)) {
    notFound()
  }

  const letter = getLetterBySlug(language, slug)

  if (!letter) {
    notFound()
  }

  const meta = languageLabels[language]

  return (
    <main className="mx-auto min-h-svh max-w-7xl px-5 py-8 sm:px-8 lg:py-12" dir={meta.direction}>
      <LetterHero letter={letter} />

      <section className="mt-10">
        <SectionHeader title="শব্দ শিখি" description="অক্ষরটি দিয়ে সহজ শব্দ পড়ি ও অর্থ জানি।" />
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {letter.words.map((word) => (
            <WordCard key={word.word} word={word} language={language} />
          ))}
        </div>
      </section>

      <section className="mt-10">
        <SectionHeader title="প্রাণী চিনি" description="ছবির সঙ্গে প্রাণীর নাম ও উচ্চারণ শিখি।" />
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {letter.animals.map((animal) => (
            <AnimalCard key={animal.name} animal={animal} language={language} />
          ))}
        </div>
      </section>

      <section className="mt-10">
        <SectionHeader title="ছড়া" description="ছোট্ট ছড়ায় অক্ষর মনে রাখি।" />
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {letter.rhymes.map((rhyme) => (
            <RhymeCard key={rhyme.text} rhyme={rhyme} language={language} />
          ))}
        </div>
      </section>
    </main>
  )
}
