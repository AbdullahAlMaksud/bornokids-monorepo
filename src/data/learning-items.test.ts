import { describe, expect, test } from "bun:test"

import {
  getLearningItemBySlug,
  getLearningItemSections,
  getLearningItemsByLanguage,
  isLanguageCode,
  languageCodes,
  learningItems,
} from "./learning-items"

describe("learning item data", () => {
  test("accepts only supported language codes", () => {
    expect(languageCodes).toEqual(["bn", "en", "ar"])
    expect(isLanguageCode("bn")).toBe(true)
    expect(isLanguageCode("en")).toBe(true)
    expect(isLanguageCode("ar")).toBe(true)
    expect(isLanguageCode("fr")).toBe(false)
  })

  test("keeps slugs unique inside each language", () => {
    for (const language of languageCodes) {
      const slugs = getLearningItemsByLanguage(language).map(
        (item) => item.slug
      )
      expect(new Set(slugs).size).toBe(slugs.length)
    }
  })

  test("finds detail items by language and slug", () => {
    expect(getLearningItemBySlug("bn", "kho")?.exampleWord).toBe("খরগোশ")
    expect(getLearningItemBySlug("en", "a")?.symbol).toBe("A")
    expect(getLearningItemBySlug("ar", "alif")?.symbol).toBe("ا")
    expect(getLearningItemBySlug("bn", "missing")).toBeUndefined()
  })

  test("groups homepage sections in display order", () => {
    expect(
      getLearningItemSections("bn").map((section) => section.type)
    ).toEqual(["vowel", "consonant", "number", "punctuation"])
    expect(
      getLearningItemSections("en").map((section) => section.type)
    ).toEqual(["letter", "number", "punctuation"])
    expect(
      getLearningItemSections("ar").map((section) => section.type)
    ).toEqual(["letter", "number", "punctuation"])
  })

  test("has required learning item fields for published content", () => {
    for (const item of learningItems) {
      expect(item.status).toBe("published")
      expect(typeof item.language).toBe("string")
      expect(typeof item.type).toBe("string")
      expect(typeof item.symbol).toBe("string")
      expect(typeof item.slug).toBe("string")
      expect(typeof item.pronunciation).toBe("string")
      expect(typeof item.exampleWord).toBe("string")
      expect(item.words.length).toBeGreaterThanOrEqual(1)
      expect(item.rhymes.length).toBeGreaterThanOrEqual(1)
    }
  })
})
