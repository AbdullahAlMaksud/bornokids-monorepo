import mongoose, { Schema, type Model } from "mongoose"

import type { Letter } from "@/src/types/content"

const MediaAssetSchema = new Schema(
  {
    url: { type: String, required: true, trim: true },
    alt: { type: String, trim: true },
    caption: { type: String, trim: true },
  },
  { _id: false }
)

const AudioAssetSchema = new Schema(
  {
    url: { type: String, required: true, trim: true },
    title: { type: String, trim: true },
    duration: { type: Number, min: 0 },
  },
  { _id: false }
)

const WordItemSchema = new Schema(
  {
    word: { type: String, required: true, trim: true },
    pronunciation: { type: String, trim: true },
    banglaPronunciation: { type: String, trim: true },
    meaningBn: { type: String, trim: true },
    meaningEn: { type: String, trim: true },
    image: MediaAssetSchema,
    audio: AudioAssetSchema,
  },
  { _id: false }
)

const AnimalItemSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    pronunciation: { type: String, trim: true },
    banglaPronunciation: { type: String, trim: true },
    meaningBn: { type: String, trim: true },
    meaningEn: { type: String, trim: true },
    image: { type: MediaAssetSchema, required: true },
    audio: AudioAssetSchema,
  },
  { _id: false }
)

const RhymeItemSchema = new Schema(
  {
    title: { type: String, trim: true },
    text: { type: String, required: true, trim: true },
    audio: AudioAssetSchema,
  },
  { _id: false }
)

const LetterSchema = new Schema<Letter>(
  {
    language: {
      type: String,
      enum: ["bn", "en", "ar"],
      required: true,
      index: true,
    },
    letter: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true, lowercase: true },
    order: { type: Number, required: true, min: 1 },
    pronunciation: { type: String, required: true, trim: true },
    banglaPronunciation: { type: String, trim: true },
    exampleWord: { type: String, required: true, trim: true },
    exampleWordMeaningBn: { type: String, trim: true },
    exampleWordMeaningEn: { type: String, trim: true },
    image: MediaAssetSchema,
    audio: AudioAssetSchema,
    words: { type: [WordItemSchema], default: [] },
    animals: { type: [AnimalItemSchema], default: [] },
    rhymes: { type: [RhymeItemSchema], default: [] },
    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
      index: true,
    },
  },
  { timestamps: true }
)

LetterSchema.index({ language: 1, slug: 1 }, { unique: true })
LetterSchema.index({ language: 1, order: 1 })

export const LetterModel =
  (mongoose.models.Letter as Model<Letter> | undefined) ??
  mongoose.model<Letter>("Letter", LetterSchema)
