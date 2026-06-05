import Image from "next/image"
import Link from "next/link"
import { Settings, Volume2 } from "lucide-react"

import { LanguageDropdown } from "@/features/letter-details/components"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { LanguageCode } from "@/types/content"

type NavbarProps = {
  currentSlug?: string
  selectedLanguage: LanguageCode
}

export function Navbar({ currentSlug, selectedLanguage }: NavbarProps) {
  const languageQuery =
    selectedLanguage === "bn" ? "" : `?language=${selectedLanguage}`

  return (
    <header className="relative z-10 rounded-3xl bg-white/92 p-3 shadow-2xl ring-1 shadow-slate-300/40 ring-white/80 backdrop-blur sm:p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-2xl bg-yellow-100 shadow-inner sm:size-16">
            <Image
              src="/images/tiger-mascot.svg"
              alt=""
              width={86}
              height={74}
              className="mt-2 w-16 max-w-none sm:w-20"
            />
          </span>
          <span className="min-w-0">
            <span className="block text-2xl leading-none font-black text-pink-600 sm:text-3xl">
              শিশুশিক্ষা
            </span>
            <span className="mt-1 block text-xs font-bold text-slate-500 sm:text-sm">
              ছবি, ছড়া আর খেলায় শিখি
            </span>
          </span>
        </Link>

        <nav
          className="grid flex-1 gap-2 sm:grid-cols-3 lg:max-w-162.5"
          aria-label="প্রধান ন্যাভিগেশন"
        >
          <LanguageDropdown
            detailSlug={currentSlug}
            selectedLanguage={selectedLanguage}
          />
          <TopNavPill href={`/${languageQuery}#learning`} tone="amber">
            ছড়া-কবিতা
          </TopNavPill>
          <TopNavPill href={`/${languageQuery}#animals`} tone="rose">
            আরও মজা...
          </TopNavPill>
        </nav>

        <div className="flex justify-center gap-3">
          <Button
            variant="outline"
            size="icon-lg"
            className="rounded-full text-sky-700 shadow-lg shadow-slate-200"
            aria-label="সেটিংস"
          >
            <Settings className="size-6" aria-hidden="true" />
          </Button>
          <Button
            variant="outline"
            size="icon-lg"
            className="rounded-full text-sky-700 shadow-lg shadow-slate-200"
            aria-label="শব্দ"
          >
            <Volume2 className="size-6" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </header>
  )
}

function TopNavPill({
  children,
  href,
  tone,
}: {
  children: React.ReactNode
  href: string
  tone: "amber" | "rose"
}) {
  return (
    <Button
      asChild
      className={cn(
        "h-12 w-full rounded-full text-base font-black text-white shadow-lg hover:-translate-y-0.5 sm:h-14 sm:text-lg",
        tone === "amber" &&
          "bg-linear-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600",
        tone === "rose" &&
          "bg-linear-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700"
      )}
    >
      <Link href={href}>{children}</Link>
    </Button>
  )
}
