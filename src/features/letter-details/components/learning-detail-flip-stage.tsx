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
  const [activeSlideState, setActiveSlideState] = useState({
    itemKey: item.slug,
    index: 0,
  })
  const activeIndex =
    activeSlideState.itemKey === item.slug ? activeSlideState.index : 0
  const setActiveIndex = (index: number) => {
    setActiveSlideState({ itemKey: item.slug, index })
  }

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

  const slides = [
    ...(item.words || []).map((w) => ({
      url: w.image?.url || item.image?.url || sceneImage,
      alt: w.word,
      label: w.word,
      meaning: w.meaningBn,
    })),
    ...(item.animals || []).map((a) => ({
      url: a.image?.url || item.image?.url || sceneImage,
      alt: a.name,
      label: a.name,
      meaning: a.meaningBn,
    })),
  ]

  if (slides.length === 0) {
    slides.push({
      url: item.image?.url || sceneImage,
      alt: item.exampleWord,
      label: item.exampleWord,
      meaning: item.exampleWordMeaningBn,
    })
  }

  const activeSlide = slides[activeIndex] || slides[0]

  return (
    <section className="flex min-h-0 flex-col rounded-[1.25rem] border-2 border-sky-200 bg-white/88 p-3 shadow-2xl shadow-sky-200/60 backdrop-blur sm:rounded-[1.65rem] sm:p-4 lg:h-full lg:p-5 xl:p-6">
      <div className="group relative block h-[820px] w-full [perspective:1800px] sm:h-[760px] lg:h-auto lg:min-h-0 lg:flex-1">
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
            slides={slides}
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
            sectionTitle={sectionTitle}
          />
          <BackFace
            isActive={isFlipped}
            item={item}
            phrase={phrase}
            sceneImage={slides[0]?.url || sceneImage}
          />
        </div>

        <button
          type="button"
          onClick={() => setIsFlipped((value) => !value)}
          aria-pressed={isFlipped}
          className="absolute top-4 right-4 z-20 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-black text-pink-600 shadow-lg transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-pink-300 focus-visible:outline-none"
        >
          <Rotate3D className="size-4" aria-hidden="true" />
          {isFlipped ? "বর্ণে ফিরো" : "ছড়া দেখো"}
        </button>
      </div>

      <div className="mt-3 grid gap-3 sm:mt-4 md:grid-cols-2 xl:gap-7">
        <NavButton item={previous} label="আগের বর্ণ" direction="left" />
        <NavButton item={next} label="পরের বর্ণ" direction="right" />
      </div>

      {isImageOpen ? (
        <ImageFullscreenDialog
          alt={`${activeSlide.label} ছবি`}
          image={activeSlide.url}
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
  slides,
  activeIndex,
  setActiveIndex,
  sectionTitle,
}: {
  onOpenImage: () => void
  isActive: boolean
  item: LearningItem
  slides: { url: string; alt: string; label: string; meaning?: string }[]
  activeIndex: number
  setActiveIndex: (index: number) => void
  sectionTitle: string
}) {
  const activeSlide = slides[activeIndex] || slides[0]

  return (
    <div
      aria-hidden={!isActive}
      className={cn(
        "absolute inset-0 grid grid-rows-[360px_1fr] overflow-hidden rounded-[1.1rem] bg-white [backface-visibility:hidden] sm:grid-rows-[390px_1fr] sm:rounded-[1.5rem] lg:grid-cols-[minmax(500px,1.18fr)_minmax(360px,0.82fr)] lg:grid-rows-none xl:grid-cols-[minmax(620px,1.2fr)_minmax(390px,0.8fr)]",
        isActive ? "pointer-events-auto" : "pointer-events-none"
      )}
    >
      <div className="min-h-0 rounded-[1rem] bg-amber-50 p-2 shadow-inner sm:rounded-[1.4rem] sm:p-3 lg:p-4 xl:p-5">
        <div className="relative h-[76%] overflow-hidden rounded-2xl bg-sky-100 sm:rounded-3xl lg:h-[78%]">
          <Image
            src={activeSlide.url}
            alt={`${activeSlide.label} ছবি`}
            width={720}
            height={620}
            priority
            className="h-full w-full object-contain"
          />
          <button
            type="button"
            onClick={onOpenImage}
            aria-label="ছবি বড় করে দেখো"
            className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-amber-100/95 text-amber-900 shadow-lg transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-amber-200 focus-visible:outline-none sm:top-4 sm:right-4 sm:size-12"
          >
            <Maximize2 className="size-6" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-2 grid grid-cols-[34px_1fr_34px] items-center gap-2 sm:mt-3 sm:grid-cols-[36px_1fr_36px]">
          <RoundArrow
            direction="left"
            onClick={() =>
              setActiveIndex((activeIndex - 1 + slides.length) % slides.length)
            }
          />
          <div className="grid grid-cols-4 gap-2">
            {slides.map((slide, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "overflow-hidden rounded-xl bg-white p-1 shadow-lg transition hover:scale-105 focus-visible:ring-2 focus-visible:ring-pink-500 focus-visible:outline-none",
                  index === activeIndex && "ring-3 ring-pink-500"
                )}
              >
                <Image
                  src={slide.url}
                  alt={slide.alt}
                  width={110}
                  height={90}
                  className="aspect-square w-full rounded-lg bg-sky-100 object-contain"
                />
              </button>
            ))}
          </div>
          <RoundArrow
            direction="right"
            onClick={() => setActiveIndex((activeIndex + 1) % slides.length)}
          />
        </div>
      </div>

      <div className="relative flex min-h-0 flex-col items-center justify-center px-3 py-4 text-center sm:px-6 xl:px-8">
        <Stars />
        <div className="font-heading text-[6.5rem] leading-none font-black text-pink-600 drop-shadow-[0_4px_0_rgba(255,255,255,1)] sm:text-[8.5rem] lg:text-[11.5rem]">
          {item.symbol}
        </div>
        <p className="mt-1 text-xl font-black text-slate-700 sm:text-2xl lg:text-3xl">
          উচ্চারণ:{" "}
          <span className="text-pink-600">
            {item.banglaPronunciation ?? item.pronunciation}
          </span>
        </p>
        <div className="mt-3 rounded-2xl border-2 border-dashed border-pink-300 bg-white/80 px-5 py-3 text-2xl font-black text-slate-700 sm:mt-4 sm:rounded-3xl sm:px-8 sm:py-4 sm:text-3xl lg:text-4xl xl:px-10">
          <span className="text-pink-600">{item.symbol}</span> তে{" "}
          {activeSlide.label}
        </div>
        <button
          type="button"
          className="mt-4 flex h-12 items-center justify-center gap-2 rounded-full bg-pink-500 px-5 text-lg font-black text-white shadow-xl shadow-pink-300/70 transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-pink-300 focus-visible:outline-none sm:mt-5 sm:h-14 sm:gap-3 sm:px-7 sm:text-xl lg:h-16 lg:text-2xl"
        >
          <Volume2 className="size-8" aria-hidden="true" />
          উচ্চারণ শুনো
        </button>
        <div className="mt-3 flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-base font-black text-amber-900 shadow-sm sm:mt-4 sm:gap-3 sm:px-5 sm:text-lg lg:text-xl">
          <span className="text-3xl">💡</span>
          <span>
            <span className="text-pink-600">{item.symbol}</span> একটি{" "}
            {sectionTitle}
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
        "absolute inset-0 [transform:rotateY(180deg)] overflow-hidden rounded-[1.1rem] border-4 border-pink-200 bg-pink-50 p-3 shadow-xl shadow-pink-200/70 [backface-visibility:hidden] sm:rounded-[1.5rem] sm:p-5 lg:p-6",
        isActive ? "pointer-events-auto" : "pointer-events-none"
      )}
    >
      <div className="absolute top-10 left-0 space-y-7">
        {[0, 1, 2, 3].map((ring) => (
          <span
            key={ring}
            className="block h-4 w-10 rounded-r-full bg-pink-400 shadow-md"
          />
        ))}
      </div>

      <div className="grid h-full min-h-0 grid-rows-[330px_1fr] gap-4 pl-4 sm:grid-rows-[360px_1fr] sm:gap-5 sm:pl-9 lg:grid-cols-[minmax(420px,0.92fr)_minmax(0,1.08fr)] lg:grid-rows-none xl:grid-cols-[minmax(520px,0.95fr)_minmax(0,1.05fr)]">
        <div className="relative min-h-0 overflow-hidden rounded-[1.35rem] bg-white shadow-inner">
          <Image
            src={sceneImage}
            alt={`${item.exampleWord} ছড়ার ছবি`}
            width={760}
            height={620}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="relative flex min-h-0 flex-col justify-center rounded-[1.35rem] bg-white/80 px-4 py-5 lg:px-8">
          <button
            type="button"
            className="absolute top-3 right-3 z-10 flex h-10 items-center justify-center gap-2 rounded-full bg-pink-500 px-4 text-sm font-black text-white shadow-xl shadow-pink-300/70 transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-pink-300 focus-visible:outline-none sm:top-5 sm:right-5 sm:h-12 sm:text-lg lg:h-14 lg:text-xl"
          >
            <Volume2 className="size-7" aria-hidden="true" />
            ছড়া শুনো
          </button>

          <div className="flex items-center gap-5 sm:gap-8">
            <div className="relative grid size-16 shrink-0 place-items-center rounded-full bg-pink-500 text-white shadow-xl ring-[10px] shadow-pink-300/70 ring-pink-200 sm:size-24 sm:ring-[16px]">
              <Volume2 className="size-8 sm:size-11" aria-hidden="true" />
              <span className="absolute -top-8 -right-9 text-2xl">🎵</span>
              <span className="absolute top-0 -left-6 text-2xl">🎶</span>
            </div>

            <div className="text-left text-2xl leading-[1.55] font-black text-slate-700 sm:text-3xl lg:text-4xl xl:text-[2.65rem]">
              {phrase.map((line, index) => (
                <p key={line}>
                  {index < 2 ? (
                    <span className="text-pink-600">{line.split(" ")[0]}</span>
                  ) : null}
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
        className="absolute top-5 right-5 grid size-12 place-items-center rounded-full bg-white text-slate-800 shadow-xl transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-pink-300 focus-visible:outline-none"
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
      href={`/letter-details/${item.slug}?language=${item.language}`}
      className={cn(
        "flex h-14 items-center justify-center gap-2 rounded-full px-4 text-lg font-black text-white shadow-xl transition hover:-translate-y-1 focus-visible:ring-4 focus-visible:outline-none sm:h-16 sm:gap-4 sm:px-6 sm:text-2xl lg:h-20 lg:text-3xl xl:h-24",
        isLeft
          ? "bg-gradient-to-r from-lime-500 to-lime-400 shadow-lime-300/70 focus-visible:ring-lime-200"
          : "bg-gradient-to-r from-sky-500 to-sky-400 shadow-sky-300/70 focus-visible:ring-sky-200"
      )}
    >
      {isLeft ? (
        <ArrowLeft className="size-7 sm:size-9" aria-hidden="true" />
      ) : null}
      <span className="text-2xl sm:text-3xl">🐘</span>
      <span>{label}</span>
      {!isLeft ? (
        <ArrowRight className="size-7 sm:size-9" aria-hidden="true" />
      ) : null}
    </Link>
  )
}

function RoundArrow({
  direction,
  onClick,
}: {
  direction: "left" | "right"
  onClick?: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "left" ? "আগের ছবি" : "পরের ছবি"}
      className="grid size-9 place-items-center rounded-full bg-pink-500 text-white shadow-lg shadow-pink-300/70 transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-pink-300 focus-visible:outline-none"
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
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 text-2xl"
    >
      <span className="absolute top-10 left-10 text-yellow-300">★</span>
      <span className="absolute top-16 right-14 text-pink-400">✦</span>
      <span className="absolute top-36 left-5 text-sky-300">✦</span>
      <span className="absolute top-40 right-20 text-sky-400">✦</span>
      <span className="absolute right-24 bottom-24 text-lime-400">✦</span>
    </div>
  )
}
