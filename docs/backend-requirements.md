# Shishushikkha Backend Requirements

This document defines the backend shape needed for the learning app after the product shift from only letters to `LearningItem` content.

## Product Scope

The app teaches learning items grouped by language and section:

- Bangla vowels
- Bangla consonants
- Bangla numbers
- Bangla punctuation
- English letters
- English numbers
- English punctuation
- Arabic letters
- Arabic numbers
- Arabic punctuation

The main content model is `LearningItem`, not `Letter`.

Supported `type` values:

- `vowel`
- `consonant`
- `letter`
- `number`
- `punctuation`

Supported language codes:

- `bn`
- `en`
- `ar`

## Recommended Source Layout

Application code should live under `src/`:

```txt
src/
  app/
  components/
  data/
  hooks/
  lib/
  models/
  types/
```

Static files should remain in `public/`.

## Data Model

### LearningItem

`LearningItem` is the primary collection.

```ts
type LearningItem = {
  _id: string
  language: "bn" | "en" | "ar"
  type: "vowel" | "consonant" | "letter" | "number" | "punctuation"
  symbol: string
  slug: string
  order: number
  pronunciation: string
  banglaPronunciation?: string
  exampleWord: string
  exampleWordMeaningBn?: string
  exampleWordMeaningEn?: string
  image?: MediaAsset
  audio?: AudioAsset
  gallery?: MediaAsset[]
  words: WordItem[]
  animals: AnimalItem[]
  rhymes: RhymeItem[]
  status: "draft" | "published" | "archived"
  createdAt: string
  updatedAt: string
}
```

Required indexes:

- Unique: `{ language: 1, slug: 1 }`
- Sort/filter: `{ language: 1, type: 1, order: 1 }`
- Publishing: `{ status: 1, language: 1, type: 1 }`

Validation rules:

- `slug` must be unique per language.
- `order` must be unique per `language + type` when practical.
- Bangla vowels and consonants use `type: "vowel"` and `type: "consonant"`.
- English and Arabic alphabets use `type: "letter"`.
- Numbers use `type: "number"`.
- Punctuation marks use `type: "punctuation"`.

### MediaAsset

```ts
type MediaAsset = {
  url: string
  alt?: string
  caption?: string
  width?: number
  height?: number
  mimeType?: string
  storageKey?: string
}
```

Use this for main images, gallery images, thumbnails, and optional animal/word images.

### AudioAsset

```ts
type AudioAsset = {
  url: string
  title?: string
  duration?: number
  storageKey?: string
  voice?: string
}
```

Use this for pronunciation audio, word audio, animal audio, and rhyme audio.

### WordItem

```ts
type WordItem = {
  word: string
  pronunciation?: string
  banglaPronunciation?: string
  meaningBn?: string
  meaningEn?: string
  image?: MediaAsset
  audio?: AudioAsset
}
```

### AnimalItem

```ts
type AnimalItem = {
  name: string
  pronunciation?: string
  banglaPronunciation?: string
  meaningBn?: string
  meaningEn?: string
  image: MediaAsset
  audio?: AudioAsset
}
```

### RhymeItem

```ts
type RhymeItem = {
  title?: string
  text: string
  audio?: AudioAsset
  image?: MediaAsset
}
```

## API Requirements

Use public read APIs for the learner UI and protected admin APIs for content management.

### Public APIs

#### `GET /api/languages`

Returns available languages and display metadata.

Response:

```json
{
  "languages": [
    {
      "code": "bn",
      "name": "Bangla",
      "nativeName": "বাংলা",
      "direction": "ltr"
    }
  ]
}
```

#### `GET /api/learning-items`

Returns a grouped list for homepage/section pages.

Query params:

- `language=bn|en|ar`
- `type=vowel|consonant|letter|number|punctuation`
- `status=published`
- `grouped=true`

Response:

```json
{
  "language": "bn",
  "sections": [
    {
      "type": "vowel",
      "title": "স্বরবর্ণ",
      "items": []
    }
  ]
}
```

#### `GET /api/learning-items/:slug?language=bn`

Returns the detail screen payload for one item.

Response should include:

- current item
- previous item
- next item
- section title
- image gallery
- rhyme content

#### `GET /api/animals?language=bn`

Returns animal cards for animal learning pages.

#### `POST /api/tts`

Generates or retrieves text-to-speech audio.

Request:

```json
{
  "language": "bn",
  "text": "খ তে খরগোশ",
  "kind": "pronunciation"
}
```

Response:

```json
{
  "audio": {
    "url": "https://...",
    "duration": 1.8
  }
}
```

The backend should cache TTS by `language + text + voice + kind`.

### Admin APIs

Admin APIs require authentication and role checks.

#### `POST /api/admin/learning-items`

Creates a learning item.

#### `PATCH /api/admin/learning-items/:id`

Updates one learning item.

#### `DELETE /api/admin/learning-items/:id`

Soft deletes by setting `status: "archived"`.

#### `PATCH /api/admin/learning-items/reorder`

Updates ordering inside one language/type section.

Request:

```json
{
  "language": "bn",
  "type": "consonant",
  "items": [
    { "id": "item_1", "order": 1 },
    { "id": "item_2", "order": 2 }
  ]
}
```

#### `POST /api/admin/uploads`

Uploads image/audio assets and returns a `MediaAsset` or `AudioAsset`.

Supported upload types:

- main item image
- gallery image
- word image
- animal image
- pronunciation audio
- rhyme audio

## Backend Services

Minimum services:

- Database: MongoDB or Postgres.
- Object storage: Vercel Blob, S3, Cloudflare R2, or equivalent.
- TTS provider: one service for generated pronunciation/rhyme audio.
- Auth: admin-only auth for CMS endpoints.

Recommended first implementation:

- MongoDB with the existing Mongoose model.
- Vercel Blob or S3-compatible storage for media.
- Server-side API routes under `src/app/api`.

## Caching

Public content can be cached by language/type.

Recommended cache keys:

- `languages`
- `learning-items:${language}`
- `learning-items:${language}:${type}`
- `learning-item:${language}:${slug}`
- `animals:${language}`
- `tts:${language}:${voice}:${kind}:${hash(text)}`

Invalidate cache when admin APIs create, update, archive, reorder, or upload replacement media.

## Error Handling

Use consistent API errors:

```json
{
  "error": {
    "code": "learning_item_not_found",
    "message": "Learning item not found"
  }
}
```

Recommended status codes:

- `400` invalid input
- `401` unauthenticated
- `403` unauthorized
- `404` missing content
- `409` duplicate slug/order conflict
- `500` server error

## Migration Plan

1. Keep static seed data in `src/data/learning-items.ts` for development.
2. Add API routes that first read from static data.
3. Connect database and seed it from the static data.
4. Switch public APIs from static data to database reads.
5. Add admin create/update/reorder/upload flows.
6. Add TTS caching and persisted audio assets.

## Open Decisions

- Whether rhymes should be embedded in `LearningItem` or moved to a separate `rhymes` collection.
- Whether animals should stay embedded or become a reusable collection.
- Which storage provider will host images/audio.
- Which TTS voice should be used per language.
- Whether admin content editing will be built inside this app or through a separate CMS.
