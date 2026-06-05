import data from "./learning-items.json"

import type {
  AnimalItem,
  LanguageCode,
  LearningItem,
  LearningItemType,
} from "@/types/content"

type Direction = "ltr" | "rtl"

type LanguageMeta = {
  name: string
  nativeName: string
  banglaName: string
  tagline: string
  direction: Direction
  accent: string
}

type LearningSectionMeta = {
  title: string
  subtitle: string
  accent: string
}

type LearningItemsData = {
  languageLabels: Record<LanguageCode, LanguageMeta>
  languageCodes: LanguageCode[]
  learningSectionLabels: Record<
    LanguageCode,
    Partial<Record<LearningItemType, LearningSectionMeta>>
  >
  learningTypeOrder: LearningItemType[]
  learningItems: LearningItem[]
}

const learningItemsData = data as LearningItemsData

export const languageLabels = learningItemsData.languageLabels
export const languageCodes = learningItemsData.languageCodes
export const learningSectionLabels = learningItemsData.learningSectionLabels
export const learningTypeOrder = learningItemsData.learningTypeOrder
export const learningItems = learningItemsData.learningItems

export function isLanguageCode(value: string): value is LanguageCode {
  return languageCodes.includes(value as LanguageCode)
}

export function getLearningItemsByLanguage(language: LanguageCode) {
  return learningItems
    .filter((item) => item.language === language && item.status === "published")
    .sort((a, b) => {
      const typeSort =
        learningTypeOrder.indexOf(a.type) - learningTypeOrder.indexOf(b.type)
      return typeSort || a.order - b.order
    })
}

export function getLearningItemBySlug(language: LanguageCode, slug: string) {
  return getLearningItemsByLanguage(language).find((item) => item.slug === slug)
}

export function getLearningItemSections(language: LanguageCode) {
  return learningTypeOrder
    .map((type) => ({
      type,
      meta: learningSectionLabels[language][type],
      items: getLearningItemsByLanguage(language).filter(
        (item) => item.type === type
      ),
    }))
    .filter((section) => section.meta && section.items.length > 0)
}

export function getAnimalsByLanguage(language: LanguageCode): AnimalItem[] {
  const animals = new Map<string, AnimalItem>()

  for (const item of getLearningItemsByLanguage(language)) {
    for (const animal of item.animals) {
      animals.set(animal.name, animal)
    }
  }

  return Array.from(animals.values())
}
