import Link from "next/link"
import { BookOpen, PawPrint } from "lucide-react"

import { LanguageCard } from "@/components/learning/LanguageCard"
import { SectionHeader } from "@/components/learning/SectionHeader"
import { Button } from "@/components/ui/button"
import { languageCodes } from "@/src/data/letters"

export default function HomePage() {
  return (
    <main className="min-h-svh">
      <section className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-8 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:py-14">
        <div className="space-y-7">
          <div className="inline-flex items-center rounded-full bg-white/80 px-4 py-2 text-sm font-black text-primary shadow-sm">
            বাংলাদেশি শিশুদের জন্য শেখার বন্ধু
          </div>
          <div className="space-y-5">
            <h1 className="font-heading text-5xl font-black leading-[1.05] text-slate-950 sm:text-6xl">
              ShishuShikkha
            </h1>
            <p className="max-w-xl text-xl font-bold leading-8 text-slate-700">
              বাংলা, ইংরেজি ও আরবি অক্ষর শেখা এখন ছবি, প্রাণী, শব্দ, উচ্চারণ আর
              ছড়ার রঙিন খেলায়।
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild className="h-12 rounded-full px-5 text-base font-black">
              <Link href="/learn">
                <BookOpen className="size-5" aria-hidden="true" />
                শেখা শুরু
              </Link>
            </Button>
            <Button
              asChild
              variant="secondary"
              className="h-12 rounded-full bg-white/80 px-5 text-base font-black"
            >
              <Link href="/animals">
                <PawPrint className="size-5" aria-hidden="true" />
                প্রাণী দেখি
              </Link>
            </Button>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {languageCodes.map((language) => (
            <LanguageCard key={language} language={language} />
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-12 sm:px-8">
        <SectionHeader
          eyebrow="Phase 1 MVP"
          title="শিশুরা যা করতে পারবে"
          description="ভাষা বেছে অক্ষর দেখবে, অক্ষরে চাপ দিয়ে শব্দ-প্রাণী-ছড়া শিখবে, আর বাংলা উচ্চারণের সহায়তায় ইংরেজি ও আরবি পড়বে।"
        />
      </section>
    </main>
  )
}
