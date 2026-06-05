"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
  Rotate3D,
  Volume2,
} from "lucide-react"

import { cn } from "@/lib/utils"
import type { LearningItem } from "@/types/content"

type LearningDetailFlipStageProps = {
  item: LearningItem
  next: LearningItem
  phrase: string[]
  previous: LearningItem
  sceneImage: string
  sectionTitle: string
}

export function LearningDetailFlipStage({
  item,
  next,
  phrase,
  previous,
  sceneImage,
  sectionTitle,
}: LearningDetailFlipStageProps) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [isImageOpen, setIsImageOpen] = useState(false)

  useEffect(() => {
    function handleFullscreenChange() {
      if (!document.fullscreenElement) {
        setIsImageOpen(false)
      }
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange)

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange)
    }
  }, [])

  function openImageFullscreen() {
    setIsImageOpen(true)

    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => undefined)
    }
  }

  function closeImageFullscreen() {
    setIsImageOpen(false)

    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => undefined)
    }
  }

  return (
    <section className="flex min-h-0 flex-col rounded-[1.65rem] border-2 border-sky-200 bg-white/88 p-4 shadow-2xl shadow-sky-200/60 backdrop-blur lg:h-full lg:p-5 xl:p-6">
      <div className="group relative block h-[calc(100svh-15.75rem)] min-h-[500px] w-full [perspective:1800px] lg:h-auto lg:min-h-0 lg:flex-1">
        <div
          className={cn(
            "relative h-full w-full rounded-[1.5rem] transition-transform duration-700 [transform-style:preserve-3d]",
            isFlipped && "[transform:rotateY(180deg)]"
          )}
        >
          <FrontFace
            onOpenImage={openImageFullscreen}
            isActive={!isFlipped}
            item={item}
            sceneImage={sceneImage}
            sectionTitle={sectionTitle}
          />
          <BackFace
            isActive={isFlipped}
            item={item}
            phrase={phrase}
            sceneImage={sceneImage}
          />
        </div>

        <button
          type="button"
          onClick={() => setIsFlipped((value) => !value)}
          aria-pressed={isFlipped}
          className="absolute right-4 top-4 z-20 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-black text-pink-600 shadow-lg transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-300"
        >
          <Rotate3D className="size-4" aria-hidden="true" />
          {isFlipped ? "বর্ণে ফিরো" : "ছড়া দেখো"}
        </button>
      </div>

      <div className="mt-4 grid gap-5 md:grid-cols-2 xl:gap-7">
        <NavButton item={previous} label="আগের বর্ণ" direction="left" />
        <NavButton item={next} label="পরের বর্ণ" direction="right" />
      </div>

      {isImageOpen ? (
        <ImageFullscreenDialog
          alt={`${item.exampleWord} ছবি`}
          image={sceneImage}
          onClose={closeImageFullscreen}
        />
      ) : null}
    </section>
  )
}

function FrontFace({
  onOpenImage,
  isActive,
  item,
  sceneImage,
  sectionTitle,
}: {
  onOpenImage: () => void
  isActive: boolean
  item: LearningItem
  sceneImage: string
  sectionTitle: string
}) {
  return (
    <div
      aria-hidden={!isActive}
      className={cn(
        "absolute inset-0 grid overflow-hidden rounded-[1.5rem] bg-white [backface-visibility:hidden] lg:grid-cols-[minmax(500px,1.18fr)_minmax(360px,0.82fr)] xl:grid-cols-[minmax(620px,1.2fr)_minmax(390px,0.8fr)]",
        isActive ? "pointer-events-auto" : "pointer-events-none"
      )}
    >
      <div className="min-h-0 rounded-[1.4rem] bg-amber-50 p-3 shadow-inner lg:p-4 xl:p-5">
        <div className="relative h-[72%] overflow-hidden rounded-3xl bg-sky-100 lg:h-[78%]">
          <Image
            src={sceneImage}
            alt={`${item.exampleWord} ছবি`}
            width={720}
            height={620}
            priority
            className="h-full w-full object-contain"
          />
          <button
            type="button"
            onClick={onOpenImage}
            aria-label="ছবি বড় করে দেখো"
            className="absolute right-4 top-4 grid size-12 place-items-center rounded-full bg-amber-100/95 text-amber-900 shadow-lg transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-200"
          >
            <Maximize2 className="size-6" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-3 grid grid-cols-[36px_1fr_36px] items-center gap-2">
          <RoundArrow direction="left" />
          <div className="grid grid-cols-4 gap-2">
            {[0, 1, 2, 3].map((thumb) => (
              <div
                key={thumb}
                className={cn(
                  "overflow-hidden rounded-xl bg-white p-1 shadow-lg",
                  thumb === 0 && "ring-3 ring-pink-500"
                )}
              >
                <Image
                  src={sceneImage}
                  alt=""
                  width={110}
                  height={90}
                  className="aspect-square w-full rounded-lg bg-sky-100 object-contain"
                />
              </div>
            ))}
          </div>
          <RoundArrow direction="right" />
        </div>
      </div>

      <div className="relative flex min-h-0 flex-col items-center justify-center px-6 py-4 text-center xl:px-8">
        <Stars />
        <div className="font-heading text-[8.5rem] font-black leading-none text-pink-600 drop-shadow-[0_4px_0_rgba(255,255,255,1)] sm:text-[10rem] lg:text-[11.5rem]">
          {item.symbol}
        </div>
        <p className="mt-1 text-2xl font-black text-slate-700 lg:text-3xl">
          উচ্চারণ: <span className="text-pink-600">{item.banglaPronunciation ?? item.pronunciation}</span>
        </p>
        <div className="mt-4 rounded-3xl border-2 border-dashed border-pink-300 bg-white/80 px-8 py-4 text-3xl font-black text-slate-700 lg:text-4xl xl:px-10">
          <span className="text-pink-600">{item.symbol}</span> তে {item.exampleWord}
        </div>
        <button
          type="button"
          className="mt-5 flex h-14 items-center justify-center gap-3 rounded-full bg-pink-500 px-7 text-xl font-black text-white shadow-xl shadow-pink-300/70 transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-300 lg:h-16 lg:text-2xl"
        >
          <Volume2 className="size-8" aria-hidden="true" />
          উচ্চারণ শুনো
        </button>
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-3 text-lg font-black text-amber-900 shadow-sm lg:text-xl">
          <span className="text-3xl">💡</span>
          <span>
            <span className="text-pink-600">{item.symbol}</span> একটি {sectionTitle}
          </span>
        </div>
      </div>
    </div>
  )
}

function BackFace({
  isActive,
  item,
  phrase,
  sceneImage,
}: {
  isActive: boolean
  item: LearningItem
  phrase: string[]
  sceneImage: string
}) {
  return (
    <div
      aria-hidden={!isActive}
      className={cn(
        "absolute inset-0 overflow-hidden rounded-[1.5rem] border-4 border-pink-200 bg-pink-50 p-5 shadow-xl shadow-pink-200/70 [backface-visibility:hidden] [transform:rotateY(180deg)] lg:p-6",
        isActive ? "pointer-events-auto" : "pointer-events-none"
      )}
    >
      <div className="absolute left-0 top-10 space-y-7">
        {[0, 1, 2, 3].map((ring) => (
          <span
            key={ring}
            className="block h-4 w-10 rounded-r-full bg-pink-400 shadow-md"
          />
        ))}
      </div>

      <div className="grid h-full min-h-0 gap-5 pl-9 lg:grid-cols-[minmax(420px,0.92fr)_minmax(0,1.08fr)] xl:grid-cols-[minmax(520px,0.95fr)_minmax(0,1.05fr)]">
        <div className="relative min-h-0 overflow-hidden rounded-[1.35rem] bg-white shadow-inner">
          <Image
            src={sceneImage}
            alt={`${item.exampleWord} ছড়ার ছবি`}
            width={760}
            height={620}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="relative flex min-h-0 flex-col justify-center rounded-[1.35rem] bg-white/80 px-5 py-6 lg:px-8">
          <button
            type="button"
            className="absolute right-5 top-5 z-10 flex h-12 items-center justify-center gap-2 rounded-full bg-pink-500 px-5 text-lg font-black text-white shadow-xl shadow-pink-300/70 transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-300 lg:h-14 lg:text-xl"
          >
            <Volume2 className="size-7" aria-hidden="true" />
            ছড়া শুনো
          </button>

          <div className="flex items-center gap-8">
            <div className="relative grid size-24 shrink-0 place-items-center rounded-full bg-pink-500 text-white shadow-xl shadow-pink-300/70 ring-[16px] ring-pink-200">
              <Volume2 className="size-11" aria-hidden="true" />
              <span className="absolute -right-9 -top-8 text-2xl">🎵</span>
              <span className="absolute -left-6 top-0 text-2xl">🎶</span>
            </div>

            <div className="text-left text-3xl font-black leading-[1.55] text-slate-700 lg:text-4xl xl:text-[2.65rem]">
              {phrase.map((line, index) => (
                <p key={line}>
                  {index < 2 ? <span className="text-pink-600">{line.split(" ")[0]}</span> : null}
                  {index < 2 ? ` ${line.split(" ").slice(1).join(" ")}` : line}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ImageFullscreenDialog({
  alt,
  image,
  onClose,
}: {
  alt: string
  image: string
  onClose: () => void
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/85 p-4 backdrop-blur-sm"
    >
      <button
        type="button"
        aria-label="বন্ধ করো"
        onClick={onClose}
        className="absolute right-5 top-5 grid size-12 place-items-center rounded-full bg-white text-slate-800 shadow-xl transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-300"
      >
        <X className="size-7" aria-hidden="true" />
      </button>
      <Image
        src={image}
        alt={alt}
        width={1400}
        height={1000}
        className="h-[calc(100svh-2rem)] w-auto max-w-[calc(100vw-2rem)] rounded-3xl bg-white object-contain p-3 shadow-2xl"
      />
    </div>
  )
}

function NavButton({
  item,
  label,
  direction,
}: {
  item: LearningItem
  label: string
  direction: "left" | "right"
}) {
  const isLeft = direction === "left"

  return (
    <Link
      href={`/learn/${item.language}/${item.slug}`}
      className={cn(
        "flex h-16 items-center justify-center gap-4 rounded-full px-6 text-2xl font-black text-white shadow-xl transition hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 lg:h-20 lg:text-3xl xl:h-24",
        isLeft
          ? "bg-gradient-to-r from-lime-500 to-lime-400 shadow-lime-300/70 focus-visible:ring-lime-200"
          : "bg-gradient-to-r from-sky-500 to-sky-400 shadow-sky-300/70 focus-visible:ring-sky-200"
      )}
    >
      {isLeft ? <ArrowLeft className="size-9" aria-hidden="true" /> : null}
      <span className="text-3xl">🐘</span>
      <span>{label}</span>
      {!isLeft ? <ArrowRight className="size-9" aria-hidden="true" /> : null}
    </Link>
  )
}

function RoundArrow({ direction }: { direction: "left" | "right" }) {
  return (
    <button
      type="button"
      aria-label={direction === "left" ? "আগের ছবি" : "পরের ছবি"}
      className="grid size-9 place-items-center rounded-full bg-pink-500 text-white shadow-lg shadow-pink-300/70 transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-300"
    >
      {direction === "left" ? (
        <ChevronLeft className="size-6" aria-hidden="true" />
      ) : (
        <ChevronRight className="size-6" aria-hidden="true" />
      )}
    </button>
  )
}

function Stars() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 text-2xl">
      <span className="absolute left-10 top-10 text-yellow-300">★</span>
      <span className="absolute right-14 top-16 text-pink-400">✦</span>
      <span className="absolute left-5 top-36 text-sky-300">✦</span>
      <span className="absolute right-20 top-40 text-sky-400">✦</span>
      <span className="absolute right-24 bottom-24 text-lime-400">✦</span>
    </div>
  )
}
