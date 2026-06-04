export type LanguageCode = "bn" | "en" | "ar"
export type ContentStatus = "draft" | "published" | "archived"

export interface MediaAsset {
  url: string
  alt?: string
  caption?: string
}

export interface AudioAsset {
  url: string
  title?: string
  duration?: number
}

export interface WordItem {
  word: string
  pronunciation?: string
  banglaPronunciation?: string
  meaningBn?: string
  meaningEn?: string
  image?: MediaAsset
  audio?: AudioAsset
}

export interface AnimalItem {
  name: string
  pronunciation?: string
  banglaPronunciation?: string
  meaningBn?: string
  meaningEn?: string
  image: MediaAsset
  audio?: AudioAsset
}

export interface RhymeItem {
  title?: string
  text: string
  audio?: AudioAsset
}

export interface Letter {
  _id?: string
  language: LanguageCode
  letter: string
  slug: string
  order: number
  pronunciation: string
  banglaPronunciation?: string
  exampleWord: string
  exampleWordMeaningBn?: string
  exampleWordMeaningEn?: string
  image?: MediaAsset
  audio?: AudioAsset
  words: WordItem[]
  animals: AnimalItem[]
  rhymes: RhymeItem[]
  status: ContentStatus
  createdAt?: string
  updatedAt?: string
}
