# ShishuShikkha

ShishuShikkha is a kids learning platform for Bangladeshi children. Phase 1 is a public learning MVP for Bangla, English, and Arabic learning items using local dummy data, colorful cards, pronunciation labels, words, animals, rhymes, and image-first UI.

## Phase 1 Scope

Included:

- Public homepage and learning routes
- Bangla, English, and Arabic browsing for alphabets, numbers, and punctuation
- Learning item detail pages with pronunciation, words, animals, and rhymes
- Animal gallery by language
- Local TypeScript data structure for all current content
- MongoDB-ready Mongoose `LearningItem` model for future integration
- Manual audio-ready data model

Not included in Phase 1:

- Authentication
- Admin panel
- Image upload
- Audio upload
- Quiz
- User progress
- External text-to-speech integrations

## Routes

- `/`
- `/learn`
- `/learn/bn`
- `/learn/en`
- `/learn/ar`
- `/learn/[language]/[slug]`
- `/animals`
- `/animals/[language]`

## Content Coverage

The local data file currently includes:

- Bangla: vowels, consonants, numbers, and punctuation
- English: letters, numbers, and punctuation
- Arabic: letters, numbers, and punctuation

Each learning item includes:

- Example word
- Bangla and English meanings
- Two word items
- Two animal items
- One rhyme
- Local image data for cards
- Optional `audio` field for manual MP3 files later

Main content file:

```txt
src/data/learning-items.ts
```

Reusable content types:

```txt
src/types/content.ts
```

Future MongoDB model:

```txt
src/models/learning-item.model.ts
```

## Manual Audio Plan

ElevenLabs and other direct TTS integrations have been removed. To add manually recorded MP3 later:

1. Put files under `public/audio`, for example:

```txt
public/audio/bn/aw.mp3
public/audio/en/a.mp3
public/audio/ar/alif.mp3
```

2. Add the file path to the related `audio` field in `src/data/learning-items.ts`:

```ts
audio: {
  url: "/audio/bn/aw.mp3",
  title: "অ উচ্চারণ",
  duration: 2,
}
```

The current UI shows `অডিও আসছে` until an `audio.url` exists.

## Development

Install dependencies:

```bash
bun install
```

Run locally:

```bash
bun run dev
```

Validate:

```bash
bun run validate
bun run build
```

Run individual checks:

```bash
bun run lint
bun run typecheck
bun run test
```

Git validation:

- `pre-commit` runs `lint-staged`.
- `commit-msg` runs Commitlint with Conventional Commits.
- Use commit messages like `feat: add alphabet detail screen` or `fix: improve mobile layout`.

## Tech Stack

- Next.js App Router
- Bun
- TypeScript
- Tailwind CSS
- shadcn/ui-style components
- Mongoose
- Local dummy data for Phase 1 rendering
