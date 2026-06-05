"use client"

import { useState } from "react"
import Link from "next/link"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"
import { languageCodes, languageLabels } from "@/data/learning-items"
import type { LanguageCode } from "@/types/content"

type LanguageDropdownProps = {
  detailSlug?: string
  selectedLanguage: LanguageCode
}

export function LanguageDropdown({
  detailSlug,
  selectedLanguage,
}: LanguageDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const selected = languageLabels[selectedLanguage]

  return (
    <div className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((value) => !value)}
        onBlur={() => {
          window.setTimeout(() => setIsOpen(false), 120)
        }}
        className="flex h-12 w-full min-w-40 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-500 px-5 text-base font-black text-white shadow-inner shadow-black transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-pink-300 focus-visible:outline-none sm:h-14 sm:text-lg"
      >
        {selected.banglaName}
      </button>

      {isOpen ? (
        <div
          role="menu"
          className="absolute top-[calc(100%+0.5rem)] right-0 left-0 z-50 overflow-hidden rounded-2xl border border-pink-100 bg-white p-2 text-slate-800 shadow-2xl shadow-pink-200/60"
        >
          {languageCodes.map((language) => {
            const meta = languageLabels[language]
            const isSelected = language === selectedLanguage
            const href = detailSlug
              ? `/letter-details/${detailSlug}?language=${language}`
              : language === "bn"
                ? "/"
                : `/?language=${language}`

            return (
              <Link
                key={language}
                role="menuitem"
                href={href}
                className={cn(
                  "flex items-center justify-between rounded-xl px-3 py-2 text-sm font-black transition hover:bg-pink-50 focus-visible:ring-4 focus-visible:ring-pink-200 focus-visible:outline-none",
                  isSelected && "bg-pink-50 text-pink-600"
                )}
              >
                <span>
                  <span className="block">{meta.banglaName}</span>
                  <span className="block text-xs font-bold text-slate-500">
                    {meta.nativeName}
                  </span>
                </span>
                {isSelected ? (
                  <Check className="size-4" aria-hidden="true" />
                ) : null}
              </Link>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}
