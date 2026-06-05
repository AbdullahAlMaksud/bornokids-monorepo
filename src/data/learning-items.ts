import type {
  AnimalItem,
  LanguageCode,
  LearningItem,
  LearningItemType,
  MediaAsset,
  WordItem,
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

type WordSeed = {
  word: string
  pronunciation?: string
  banglaPronunciation?: string
  meaningBn: string
  meaningEn: string
  emoji: string
}

type AnimalSeed = {
  name: string
  pronunciation?: string
  banglaPronunciation?: string
  meaningBn: string
  meaningEn: string
  emoji: string
}

type LearningItemSeed = {
  symbol: string
  slug: string
  pronunciation: string
  banglaPronunciation?: string
  exampleWord: string
  exampleWordMeaningBn: string
  exampleWordMeaningEn: string
  emoji: string
  type?: LearningItemType
  words: [WordSeed, WordSeed]
  rhyme: string
}

export const languageLabels: Record<LanguageCode, LanguageMeta> = {
  bn: {
    name: "Bangla",
    nativeName: "বাংলা",
    banglaName: "বাংলা",
    tagline: "স্বরবর্ণ, ব্যঞ্জনবর্ণ, সংখ্যা আর যতিচিহ্ন দিয়ে মজার শেখা",
    direction: "ltr",
    accent: "from-amber-200 via-orange-200 to-rose-200",
  },
  en: {
    name: "English",
    nativeName: "English",
    banglaName: "ইংরেজি",
    tagline: "Letters, numbers and punctuation শিখি ছবি, শব্দ আর ছড়ায়",
    direction: "ltr",
    accent: "from-sky-200 via-cyan-200 to-emerald-200",
  },
  ar: {
    name: "Arabic",
    nativeName: "العربية",
    banglaName: "আরবি",
    tagline: "আরবি অক্ষর, সংখ্যা আর যতিচিহ্ন শিখি বাংলা উচ্চারণে",
    direction: "rtl",
    accent: "from-violet-200 via-fuchsia-200 to-pink-200",
  },
}

export const languageCodes = ["bn", "en", "ar"] as const satisfies readonly LanguageCode[]

export function isLanguageCode(value: string): value is LanguageCode {
  return languageCodes.includes(value as LanguageCode)
}

export const learningSectionLabels: Record<
  LanguageCode,
  Partial<Record<LearningItemType, LearningSectionMeta>>
> = {
  bn: {
    vowel: {
      title: "স্বরবর্ণ",
      subtitle: "Vowels",
      accent: "from-sky-300 to-cyan-500",
    },
    consonant: {
      title: "ব্যঞ্জনবর্ণ",
      subtitle: "Consonants",
      accent: "from-emerald-300 to-green-500",
    },
    number: {
      title: "সংখ্যা",
      subtitle: "Numbers",
      accent: "from-amber-300 to-orange-500",
    },
    punctuation: {
      title: "যতিচিহ্ন",
      subtitle: "Punctuation",
      accent: "from-violet-300 to-purple-500",
    },
  },
  en: {
    letter: {
      title: "Letters",
      subtitle: "A to Z",
      accent: "from-sky-300 to-cyan-500",
    },
    number: {
      title: "Numbers",
      subtitle: "0 to 9",
      accent: "from-amber-300 to-orange-500",
    },
    punctuation: {
      title: "Punctuation",
      subtitle: "Stops, pauses and questions",
      accent: "from-violet-300 to-purple-500",
    },
  },
  ar: {
    letter: {
      title: "الحروف",
      subtitle: "Arabic Letters",
      accent: "from-emerald-300 to-teal-500",
    },
    number: {
      title: "الأرقام",
      subtitle: "Arabic Numbers",
      accent: "from-amber-300 to-orange-500",
    },
    punctuation: {
      title: "علامات الترقيم",
      subtitle: "Arabic Punctuation",
      accent: "from-violet-300 to-purple-500",
    },
  },
}

const bnAnimalPool: AnimalSeed[] = [
  { name: "অজগর", pronunciation: "ojogor", meaningBn: "বড় সাপ", meaningEn: "Python", emoji: "🐍" },
  { name: "খরগোশ", pronunciation: "khorogosh", meaningBn: "লাফানো প্রাণী", meaningEn: "Rabbit", emoji: "🐰" },
  { name: "গরু", pronunciation: "goru", meaningBn: "দুধ দেয়", meaningEn: "Cow", emoji: "🐄" },
  { name: "ঘোড়া", pronunciation: "ghora", meaningBn: "দ্রুত দৌড়ায়", meaningEn: "Horse", emoji: "🐴" },
  { name: "চড়ুই", pronunciation: "chorui", meaningBn: "ছোট পাখি", meaningEn: "Sparrow", emoji: "🐦" },
  { name: "ছাগল", pronunciation: "chagol", meaningBn: "ঘাস খায়", meaningEn: "Goat", emoji: "🐐" },
  { name: "বাঘ", pronunciation: "bagh", meaningBn: "বনের প্রাণী", meaningEn: "Tiger", emoji: "🐯" },
  { name: "ভালুক", pronunciation: "bhaluk", meaningBn: "বড় লোমশ প্রাণী", meaningEn: "Bear", emoji: "🐻" },
  { name: "মাছ", pronunciation: "mach", meaningBn: "পানিতে থাকে", meaningEn: "Fish", emoji: "🐟" },
  { name: "হাতি", pronunciation: "hati", meaningBn: "বড় প্রাণী", meaningEn: "Elephant", emoji: "🐘" },
]

const enAnimalPool: AnimalSeed[] = [
  { name: "Ant", pronunciation: "ant", banglaPronunciation: "অ্যান্ট", meaningBn: "পিঁপড়া", meaningEn: "Ant", emoji: "🐜" },
  { name: "Bear", pronunciation: "bear", banglaPronunciation: "বেয়ার", meaningBn: "ভালুক", meaningEn: "Bear", emoji: "🐻" },
  { name: "Cat", pronunciation: "cat", banglaPronunciation: "ক্যাট", meaningBn: "বিড়াল", meaningEn: "Cat", emoji: "🐱" },
  { name: "Duck", pronunciation: "duck", banglaPronunciation: "ডাক", meaningBn: "হাঁস", meaningEn: "Duck", emoji: "🦆" },
  { name: "Elephant", pronunciation: "elephant", banglaPronunciation: "এলিফ্যান্ট", meaningBn: "হাতি", meaningEn: "Elephant", emoji: "🐘" },
  { name: "Fish", pronunciation: "fish", banglaPronunciation: "ফিশ", meaningBn: "মাছ", meaningEn: "Fish", emoji: "🐟" },
  { name: "Goat", pronunciation: "goat", banglaPronunciation: "গোট", meaningBn: "ছাগল", meaningEn: "Goat", emoji: "🐐" },
  { name: "Lion", pronunciation: "lion", banglaPronunciation: "লায়ন", meaningBn: "সিংহ", meaningEn: "Lion", emoji: "🦁" },
]

const arAnimalPool: AnimalSeed[] = [
  { name: "أسد", pronunciation: "asad", banglaPronunciation: "আসাদ", meaningBn: "সিংহ", meaningEn: "Lion", emoji: "🦁" },
  { name: "أرنب", pronunciation: "arnab", banglaPronunciation: "আরনাব", meaningBn: "খরগোশ", meaningEn: "Rabbit", emoji: "🐰" },
  { name: "بطة", pronunciation: "battah", banglaPronunciation: "বাত্তা", meaningBn: "হাঁস", meaningEn: "Duck", emoji: "🦆" },
  { name: "بقرة", pronunciation: "baqarah", banglaPronunciation: "বাকারা", meaningBn: "গরু", meaningEn: "Cow", emoji: "🐄" },
  { name: "جمل", pronunciation: "jamal", banglaPronunciation: "জামাল", meaningBn: "উট", meaningEn: "Camel", emoji: "🐫" },
  { name: "حصان", pronunciation: "hisan", banglaPronunciation: "হিসান", meaningBn: "ঘোড়া", meaningEn: "Horse", emoji: "🐴" },
  { name: "فيل", pronunciation: "fil", banglaPronunciation: "ফিল", meaningBn: "হাতি", meaningEn: "Elephant", emoji: "🐘" },
  { name: "نمر", pronunciation: "namir", banglaPronunciation: "নামির", meaningBn: "বাঘ", meaningEn: "Tiger", emoji: "🐯" },
]

const bnAlphabetSeeds: LearningItemSeed[] = [
  l("অ", "aw", "অ", "অজগর", "বড় সাপ", "Python", "🐍", w("অজগর", "বড় সাপ", "Python", "🐍"), w("অমল", "পরিষ্কার", "Pure", "✨"), "অ দিয়ে অজগর আসে,\nনরম ঘাসে চুপটি বসে।"),
  l("আ", "aa", "আ", "আম", "মিষ্টি ফল", "Mango", "🥭", w("আম", "মিষ্টি ফল", "Mango", "🥭"), w("আকাশ", "নীল আকাশ", "Sky", "☁️"), "আ দিয়ে আম মিঠে,\nখেয়ে হাসি ফুটে।"),
  l("ই", "i", "ই", "ইঁদুর", "ছোট প্রাণী", "Mouse", "🐭", w("ইঁদুর", "ছোট প্রাণী", "Mouse", "🐭"), w("ইলিশ", "বাংলাদেশের মাছ", "Hilsa", "🐟"), "ই দিয়ে ইঁদুর দৌড়ায়,\nগর্ত দেখে ভেতর যায়।"),
  l("ঈ", "ii", "ঈ", "ঈগল", "বড় পাখি", "Eagle", "🦅", w("ঈগল", "বড় পাখি", "Eagle", "🦅"), w("ঈদ", "আনন্দের দিন", "Eid", "🌙"), "ঈ দিয়ে ঈগল উড়ে,\nনীল আকাশের খুব ওপরে।"),
  l("উ", "u", "উ", "উট", "মরুভূমির প্রাণী", "Camel", "🐫", w("উট", "মরুভূমির প্রাণী", "Camel", "🐫"), w("উল", "গরম কাপড়ের সুতা", "Wool", "🧶"), "উ দিয়ে উট চলে,\nবালির পথে দুলে দুলে।"),
  l("ঊ", "uu", "ঊ", "ঊষা", "ভোরের আলো", "Dawn", "🌅", w("ঊষা", "ভোরের আলো", "Dawn", "🌅"), w("ঊর্মি", "ঢেউ", "Wave", "🌊"), "ঊ দিয়ে ঊষা হাসে,\nনতুন আলো ঘরে আসে।"),
  l("ঋ", "ri", "ঋ", "ঋষি", "জ্ঞানী মানুষ", "Sage", "🧘", w("ঋষি", "জ্ঞানী মানুষ", "Sage", "🧘"), w("ঋতু", "মৌসুম", "Season", "🍂"), "ঋ দিয়ে ঋষি জানে,\nগল্প বলে প্রাণে প্রাণে।"),
  l("এ", "e", "এ", "একতারা", "বাদ্যযন্ত্র", "Ektara", "🪕", w("একতারা", "বাদ্যযন্ত্র", "Ektara", "🪕"), w("এলাচ", "সুগন্ধি মসলা", "Cardamom", "🌿"), "এ দিয়ে একতারা বাজে,\nগানের সুরে মন যে সাজে।"),
  l("ঐ", "oi", "ঐ", "ঐরাবত", "হাতির নাম", "Airavata", "🐘", w("ঐরাবত", "হাতির নাম", "Airavata", "🐘"), w("ঐক্য", "একতা", "Unity", "🤝"), "ঐ দিয়ে ঐক্য গড়ি,\nবন্ধু সবাই হাতটি ধরি।"),
  l("ও", "o", "ও", "ওল", "সবজি", "Yam", "🍠", w("ওল", "সবজি", "Yam", "🍠"), w("ওজন", "ভার", "Weight", "⚖️"), "ও দিয়ে ওল মাটির নিচে,\nখুঁড়ে দেখি হাসি মিছে।"),
  l("ঔ", "ou", "ঔ", "ঔষধ", "রোগ সারায়", "Medicine", "💊", w("ঔষধ", "রোগ সারায়", "Medicine", "💊"), w("ঔদার্য", "উদারতা", "Generosity", "💝"), "ঔ দিয়ে ঔষধ খাই,\nসুস্থ হয়ে খেলতে যাই।"),
  l("ক", "ko", "ক", "কাক", "কালো পাখি", "Crow", "🐦‍⬛", w("কাক", "কালো পাখি", "Crow", "🐦‍⬛"), w("কলম", "লেখার জিনিস", "Pen", "🖊️"), "ক দিয়ে কাক ডাকে,\nভোরের আলো জানলা ফাঁকে।"),
  l("খ", "kho", "খ", "খরগোশ", "লাফানো প্রাণী", "Rabbit", "🐰", w("খরগোশ", "লাফানো প্রাণী", "Rabbit", "🐰"), w("খাতা", "লেখার খাতা", "Notebook", "📓"), "খ দিয়ে খরগোশ যায়,\nলাফিয়ে লাফিয়ে মাঠে ধায়।"),
  l("গ", "go", "গ", "গরু", "দুধ দেয়", "Cow", "🐄", w("গরু", "দুধ দেয়", "Cow", "🐄"), w("গোলাপ", "ফুল", "Rose", "🌹"), "গ দিয়ে গরু ঘাস খায়,\nমাঠের কোণে শান্তি পায়।"),
  l("ঘ", "gho", "ঘ", "ঘোড়া", "দ্রুত দৌড়ায়", "Horse", "🐴", w("ঘোড়া", "দ্রুত দৌড়ায়", "Horse", "🐴"), w("ঘর", "বাড়ি", "House", "🏠"), "ঘ দিয়ে ঘোড়া ছুটে,\nঘরের পথে ধুলো উড়ে।"),
  l("ঙ", "ungo", "ঙ", "ব্যাঙ", "জলে-স্থলে থাকে", "Frog", "🐸", w("ব্যাঙ", "জলে-স্থলে থাকে", "Frog", "🐸"), w("রঙ", "রং", "Color", "🎨"), "ঙ থাকে ব্যাঙের মাঝে,\nসবুজ রঙে মন যে সাজে।"),
  l("চ", "cho", "চ", "চড়ুই", "ছোট পাখি", "Sparrow", "🐦", w("চড়ুই", "ছোট পাখি", "Sparrow", "🐦"), w("চাঁদ", "রাতের আলো", "Moon", "🌙"), "চ দিয়ে চড়ুই উড়ে,\nচাঁদ দেখে রাতের ঘরে।"),
  l("ছ", "chho", "ছ", "ছাগল", "ঘাস খায়", "Goat", "🐐", w("ছাগল", "ঘাস খায়", "Goat", "🐐"), w("ছাতা", "বৃষ্টি থেকে বাঁচায়", "Umbrella", "☂️"), "ছ দিয়ে ছাগল মাঠে,\nছাতা রাখি বৃষ্টির রাতে।"),
  l("জ", "jo", "জ", "জাহাজ", "পানির যান", "Ship", "🚢", w("জাহাজ", "পানির যান", "Ship", "🚢"), w("জল", "পানি", "Water", "💧"), "জ দিয়ে জাহাজ ভাসে,\nজলের ঢেউ পাশে পাশে।"),
  l("ঝ", "jho", "ঝ", "ঝিনুক", "সাগরের খোলস", "Shell", "🐚", w("ঝিনুক", "সাগরের খোলস", "Shell", "🐚"), w("ঝড়", "বাতাস-বৃষ্টি", "Storm", "🌪️"), "ঝ দিয়ে ঝিনুক পাই,\nসাগর তীরে গান গাই।"),
  l("ঞ", "nio", "ঞ", "জ্ঞান", "শেখা", "Knowledge", "📚", w("জ্ঞান", "শেখা", "Knowledge", "📚"), w("বিজ্ঞান", "জ্ঞানচর্চা", "Science", "🔬"), "ঞ থাকে জ্ঞানের মাঝে,\nশিখতে শিখতে মন যে সাজে।"),
  l("ট", "to", "ট", "টিয়া", "সবুজ পাখি", "Parrot", "🦜", w("টিয়া", "সবুজ পাখি", "Parrot", "🦜"), w("টেবিল", "আসবাব", "Table", "🪑"), "ট দিয়ে টিয়া ডাকে,\nগাছের ডালে বসে থাকে।"),
  l("ঠ", "tho", "ঠ", "ঠোঁট", "মুখের অংশ", "Lips", "👄", w("ঠোঁট", "মুখের অংশ", "Lips", "👄"), w("ঠেলা", "ধাক্কা", "Push cart", "🛒"), "ঠ দিয়ে ঠোঁট হাসে,\nমিষ্টি কথা মুখে ভাসে।"),
  l("ড", "do", "ড", "ডাল", "খাবার", "Lentil", "🥣", w("ডাল", "খাবার", "Lentil", "🥣"), w("ডিম", "খাবার", "Egg", "🥚"), "ড দিয়ে ডাল রান্না,\nডিম খেলে শক্তি মানা।"),
  l("ঢ", "dho", "ঢ", "ঢোল", "বাদ্যযন্ত্র", "Drum", "🥁", w("ঢোল", "বাদ্যযন্ত্র", "Drum", "🥁"), w("ঢাকা", "শহর", "Dhaka", "🏙️"), "ঢ দিয়ে ঢোল বাজে,\nআনন্দ নাচে সাজে।"),
  l("ণ", "no-retroflex", "ণ", "মণি", "রত্ন", "Gem", "💎", w("মণি", "রত্ন", "Gem", "💎"), w("বেণী", "চুলের বেণী", "Braid", "👧"), "ণ থাকে মণির মাঝে,\nঝলমলে আলো বাজে।"),
  l("ত", "to-soft", "ত", "তাল", "ফল", "Palm fruit", "🌴", w("তাল", "ফল", "Palm fruit", "🌴"), w("তরী", "নৌকা", "Boat", "⛵"), "ত দিয়ে তাল গাছে,\nতরী ভাসে নদীর পাশে।"),
  l("থ", "tho-soft", "থ", "থালা", "খাবারের পাত্র", "Plate", "🍽️", w("থালা", "খাবারের পাত্র", "Plate", "🍽️"), w("থলে", "ব্যাগ", "Bag", "🛍️"), "থ দিয়ে থালা ধুই,\nখাবার খেয়ে খুশি হই।"),
  l("দ", "do-soft", "দ", "দরজা", "ঘরের পথ", "Door", "🚪", w("দরজা", "ঘরের পথ", "Door", "🚪"), w("দোয়েল", "বাংলাদেশের পাখি", "Magpie robin", "🐦"), "দ দিয়ে দরজা খোলে,\nদোয়েল পাখি গান তোলে।"),
  l("ধ", "dho-soft", "ধ", "ধান", "চালের গাছ", "Paddy", "🌾", w("ধান", "চালের গাছ", "Paddy", "🌾"), w("ধনুক", "খেলার ধনুক", "Bow", "🏹"), "ধ দিয়ে ধান দোলে,\nসোনালি মাঠ বাতাসে বলে।"),
  l("ন", "no", "ন", "নৌকা", "পানির যান", "Boat", "⛵", w("নৌকা", "পানির যান", "Boat", "⛵"), w("নদী", "জলের ধারা", "River", "🏞️"), "ন দিয়ে নৌকা ভাসে,\nনদীর জলে পাশে পাশে।"),
  l("প", "po", "প", "পাখি", "উড়তে পারে", "Bird", "🐦", w("পাখি", "উড়তে পারে", "Bird", "🐦"), w("পুতুল", "খেলনা", "Doll", "🧸"), "প দিয়ে পাখি উড়ে,\nপুতুল থাকে খেলার ঘরে।"),
  l("ফ", "pho", "ফ", "ফুল", "সুন্দর গাছের অংশ", "Flower", "🌸", w("ফুল", "সুন্দর গাছের অংশ", "Flower", "🌸"), w("ফড়িং", "উড়ন্ত পোকা", "Dragonfly", "🪰"), "ফ দিয়ে ফুল ফোটে,\nফড়িং নাচে ছোটে ছোটে।"),
  l("ব", "bo", "ব", "বাঘ", "বনের প্রাণী", "Tiger", "🐯", w("বাঘ", "বনের প্রাণী", "Tiger", "🐯"), w("বই", "পড়ার জিনিস", "Book", "📖"), "ব দিয়ে বাঘ গর্জায়,\nবই খুলে মন ভরায়।"),
  l("ভ", "bho", "ভ", "ভালুক", "বড় প্রাণী", "Bear", "🐻", w("ভালুক", "বড় প্রাণী", "Bear", "🐻"), w("ভাত", "খাবার", "Rice", "🍚"), "ভ দিয়ে ভালুক চলে,\nভাত খাই আমরা দলে।"),
  l("ম", "mo", "ম", "মাছ", "পানির প্রাণী", "Fish", "🐟", w("মাছ", "পানির প্রাণী", "Fish", "🐟"), w("মেঘ", "আকাশের মেঘ", "Cloud", "☁️"), "ম দিয়ে মাছ সাঁতরে,\nমেঘ ভাসে আকাশ ঘিরে।"),
  l("য", "jo-alt", "য", "যাত্রী", "ভ্রমণকারী", "Passenger", "🧳", w("যাত্রী", "ভ্রমণকারী", "Passenger", "🧳"), w("যান", "চলাচলের বাহন", "Vehicle", "🚗"), "য দিয়ে যাত্রী যায়,\nযানে চড়ে পথটা পায়।"),
  l("র", "ro", "র", "রং", "রঙিন বস্তু", "Color", "🎨", w("রং", "রঙিন বস্তু", "Color", "🎨"), w("রেল", "ট্রেন", "Rail", "🚆"), "র দিয়ে রং মাখি,\nরেলের পথে গল্প রাখি।"),
  l("ল", "lo", "ল", "লেবু", "টক ফল", "Lemon", "🍋", w("লেবু", "টক ফল", "Lemon", "🍋"), w("লাল", "একটি রং", "Red", "🔴"), "ল দিয়ে লেবু টক,\nলাল ফুলটি খুব ঝকঝক।"),
  l("শ", "sho", "শ", "শাপলা", "জাতীয় ফুল", "Water lily", "🪷", w("শাপলা", "জাতীয় ফুল", "Water lily", "🪷"), w("শিশির", "ভোরের জলকণা", "Dew", "💧"), "শ দিয়ে শাপলা হাসে,\nশিশির পড়ে ঘাসের পাশে।"),
  l("ষ", "ssho", "ষ", "ষাঁড়", "গরুজাতীয় প্রাণী", "Bull", "🐂", w("ষাঁড়", "গরুজাতীয় প্রাণী", "Bull", "🐂"), w("ষড়ভুজ", "ছয় কোণা আকৃতি", "Hexagon", "⬡"), "ষ দিয়ে ষাঁড় মাঠে,\nষড়ভুজ আঁকি খাতাতে।"),
  l("স", "so", "স", "সাপ", "সরীসৃপ", "Snake", "🐍", w("সাপ", "সরীসৃপ", "Snake", "🐍"), w("সূর্য", "দিনের আলো", "Sun", "☀️"), "স দিয়ে সাপ চলে,\nসূর্য ওঠে সকালবেলা।"),
  l("হ", "ho", "হ", "হাতি", "বড় প্রাণী", "Elephant", "🐘", w("হাতি", "বড় প্রাণী", "Elephant", "🐘"), w("হাঁস", "পানির পাখি", "Duck", "🦆"), "হ দিয়ে হাতি হাঁটে,\nহাঁস নামে পুকুরঘাটে।"),
  l("ড়", "rro", "ড়", "গাড়ি", "যানবাহন", "Car", "🚗", w("গাড়ি", "যানবাহন", "Car", "🚗"), w("পাড়", "নদীর তীর", "River bank", "🏞️"), "ড় থাকে গাড়ির মাঝে,\nপথের গান কানে বাজে।"),
  l("ঢ়", "rrho", "ঢ়", "আষাঢ়", "বাংলা মাস", "Ashar month", "🌧️", w("আষাঢ়", "বাংলা মাস", "Ashar month", "🌧️"), w("গাঢ়", "গভীর রং", "Deep color", "🎨"), "ঢ় থাকে আষাঢ় মাসে,\nবৃষ্টি নামে ঘাসের পাশে।"),
  l("য়", "yyo", "য়", "সময়", "সময়", "Time", "⏰", w("সময়", "সময়", "Time", "⏰"), w("জয়", "জেতা", "Victory", "🏆"), "য় থাকে সময় কথায়,\nশিখি আমরা আনন্দ ব্যথায়।"),
  l("ৎ", "khandatta", "ৎ", "উৎস", "আনন্দের আয়োজন", "Festival", "🎉", w("উৎস", "আনন্দের আয়োজন", "Festival", "🎉"), w("হঠাৎ", "অকস্মাৎ", "Suddenly", "⚡"), "ৎ থাকে হঠাৎ শব্দে,\nচমক লাগে মিষ্টি রবে।"),
  l("ং", "ong", "ং", "বাংলা", "আমাদের ভাষা", "Bangla", "🇧🇩", w("বাংলা", "আমাদের ভাষা", "Bangla", "🇧🇩"), w("রং", "রঙিন ভাব", "Color", "🎨"), "ং থাকে বাংলা ভাষায়,\nরঙিন শেখা ভালোবাসায়।"),
  l("ঃ", "bisorgo", "ঃ", "দুঃখ", "কষ্ট", "Sadness", "😢", w("দুঃখ", "কষ্ট", "Sadness", "😢"), w("দুঃসাহস", "সাহসী কাজ", "Courage", "🛡️"), "ঃ থাকে দুঃখ কথায়,\nসাহস নিয়ে হাসি পথায়।"),
  l("ঁ", "chandrabindu", "ঁ", "চাঁদ", "রাতের আলো", "Moon", "🌙", w("চাঁদ", "রাতের আলো", "Moon", "🌙"), w("হাঁস", "পানির পাখি", "Duck", "🦆"), "ঁ থাকে চাঁদের মাথায়,\nহাঁস ভাসে পুকুর পাতায়।"),
]

const enAlphabetSeeds: LearningItemSeed[] = [
  en("A", "a", "ay", "এ", "Apple", "আপেল", "Apple", "🍎", "Ant", "পিঁপড়া", "Ant", "🐜"),
  en("B", "b", "bee", "বি", "Bear", "ভালুক", "Bear", "🐻", "Ball", "বল", "Ball", "⚽"),
  en("C", "c", "see", "সি", "Cat", "বিড়াল", "Cat", "🐱", "Cup", "কাপ", "Cup", "☕"),
  en("D", "d", "dee", "ডি", "Duck", "হাঁস", "Duck", "🦆", "Door", "দরজা", "Door", "🚪"),
  en("E", "e", "ee", "ই", "Elephant", "হাতি", "Elephant", "🐘", "Egg", "ডিম", "Egg", "🥚"),
  en("F", "f", "ef", "এফ", "Fish", "মাছ", "Fish", "🐟", "Flower", "ফুল", "Flower", "🌸"),
  en("G", "g", "jee", "জি", "Goat", "ছাগল", "Goat", "🐐", "Grapes", "আঙুর", "Grapes", "🍇"),
  en("H", "h", "aitch", "এইচ", "Horse", "ঘোড়া", "Horse", "🐴", "Hat", "টুপি", "Hat", "🎩"),
  en("I", "i", "eye", "আই", "Ice", "বরফ", "Ice", "🧊", "Ink", "কালি", "Ink", "🖋️"),
  en("J", "j", "jay", "জে", "Jam", "জ্যাম", "Jam", "🍓", "Juice", "জুস", "Juice", "🧃"),
  en("K", "k", "kay", "কে", "Kite", "ঘুড়ি", "Kite", "🪁", "Key", "চাবি", "Key", "🔑"),
  en("L", "l", "el", "এল", "Lion", "সিংহ", "Lion", "🦁", "Leaf", "পাতা", "Leaf", "🍃"),
  en("M", "m", "em", "এম", "Monkey", "বানর", "Monkey", "🐵", "Mango", "আম", "Mango", "🥭"),
  en("N", "n", "en", "এন", "Nest", "বাসা", "Nest", "🪺", "Net", "জাল", "Net", "🥅"),
  en("O", "o", "oh", "ও", "Owl", "পেঁচা", "Owl", "🦉", "Orange", "কমলা", "Orange", "🍊"),
  en("P", "p", "pee", "পি", "Panda", "পান্ডা", "Panda", "🐼", "Pen", "কলম", "Pen", "🖊️"),
  en("Q", "q", "cue", "কিউ", "Queen", "রানী", "Queen", "👑", "Quail", "বটের পাখি", "Quail", "🐦"),
  en("R", "r", "ar", "আর", "Rabbit", "খরগোশ", "Rabbit", "🐰", "Rose", "গোলাপ", "Rose", "🌹"),
  en("S", "s", "ess", "এস", "Snake", "সাপ", "Snake", "🐍", "Sun", "সূর্য", "Sun", "☀️"),
  en("T", "t", "tee", "টি", "Tiger", "বাঘ", "Tiger", "🐯", "Tree", "গাছ", "Tree", "🌳"),
  en("U", "u", "you", "ইউ", "Umbrella", "ছাতা", "Umbrella", "☂️", "Unicorn", "একশৃঙ্গ ঘোড়া", "Unicorn", "🦄"),
  en("V", "v", "vee", "ভি", "Van", "ভ্যান", "Van", "🚐", "Violin", "বেহালা", "Violin", "🎻"),
  en("W", "w", "double you", "ডাবল ইউ", "Whale", "তিমি", "Whale", "🐋", "Watch", "ঘড়ি", "Watch", "⌚"),
  en("X", "x", "ex", "এক্স", "Xylophone", "জাইলোফোন", "Xylophone", "🎼", "X-ray", "এক্স-রে", "X-ray", "🩻"),
  en("Y", "y", "why", "ওয়াই", "Yak", "ইয়াক", "Yak", "🐂", "Yarn", "সুতা", "Yarn", "🧶"),
  en("Z", "z", "zee", "জেড", "Zebra", "জেব্রা", "Zebra", "🦓", "Zoo", "চিড়িয়াখানা", "Zoo", "🏞️"),
]

const arAlphabetSeeds: LearningItemSeed[] = [
  ar("ا", "alif", "alif", "আলিফ", "أسد", "সিংহ", "Lion", "🦁", "أرنب", "খরগোশ", "Rabbit", "🐰"),
  ar("ب", "baa", "baa", "বা", "بطة", "হাঁস", "Duck", "🦆", "بقرة", "গরু", "Cow", "🐄"),
  ar("ت", "taa", "taa", "তা", "تمساح", "কুমির", "Crocodile", "🐊", "تفاح", "আপেল", "Apple", "🍎"),
  ar("ث", "thaa", "thaa", "ছা", "ثعلب", "শেয়াল", "Fox", "🦊", "ثوب", "পোশাক", "Dress", "👕"),
  ar("ج", "jeem", "jeem", "জিম", "جمل", "উট", "Camel", "🐫", "جزر", "গাজর", "Carrot", "🥕"),
  ar("ح", "haa", "haa", "হা", "حصان", "ঘোড়া", "Horse", "🐴", "حليب", "দুধ", "Milk", "🥛"),
  ar("خ", "khaa", "khaa", "খা", "خروف", "ভেড়া", "Sheep", "🐑", "خيار", "শসা", "Cucumber", "🥒"),
  ar("د", "daal", "daal", "দাল", "دجاجة", "মুরগি", "Chicken", "🐔", "دب", "ভালুক", "Bear", "🐻"),
  ar("ذ", "dhaal", "dhaal", "জাল", "ذئب", "নেকড়ে", "Wolf", "🐺", "ذرة", "ভুট্টা", "Corn", "🌽"),
  ar("ر", "raa", "raa", "রা", "رمان", "ডালিম", "Pomegranate", "🍎", "رجل", "মানুষ", "Man", "🚶"),
  ar("ز", "zay", "zay", "জাই", "زرافة", "জিরাফ", "Giraffe", "🦒", "زهرة", "ফুল", "Flower", "🌸"),
  ar("س", "seen", "seen", "সিন", "سمكة", "মাছ", "Fish", "🐟", "ساعة", "ঘড়ি", "Clock", "⌚"),
  ar("ش", "sheen", "sheen", "শিন", "شمس", "সূর্য", "Sun", "☀️", "شجرة", "গাছ", "Tree", "🌳"),
  ar("ص", "saad", "saad", "সাদ", "صقر", "বাজপাখি", "Falcon", "🦅", "صندوق", "বাক্স", "Box", "📦"),
  ar("ض", "daad", "daad", "দাদ", "ضفدع", "ব্যাঙ", "Frog", "🐸", "ضوء", "আলো", "Light", "💡"),
  ar("ط", "taa-heavy", "taa", "ত্বা", "طائر", "পাখি", "Bird", "🐦", "طماطم", "টমেটো", "Tomato", "🍅"),
  ar("ظ", "zaa-heavy", "zaa", "যা", "ظبي", "হরিণ", "Deer", "🦌", "ظرف", "খাম", "Envelope", "✉️"),
  ar("ع", "ayn", "ayn", "আইন", "عصفور", "চড়ুই", "Sparrow", "🐦", "عنب", "আঙুর", "Grapes", "🍇"),
  ar("غ", "ghayn", "ghayn", "গাইন", "غزال", "হরিণ", "Gazelle", "🦌", "غيمة", "মেঘ", "Cloud", "☁️"),
  ar("ف", "faa", "faa", "ফা", "فيل", "হাতি", "Elephant", "🐘", "فراشة", "প্রজাপতি", "Butterfly", "🦋"),
  ar("ق", "qaaf", "qaaf", "কাফ", "قطة", "বিড়াল", "Cat", "🐱", "قلم", "কলম", "Pen", "🖊️"),
  ar("ك", "kaaf", "kaaf", "কাফ", "كلب", "কুকুর", "Dog", "🐶", "كتاب", "বই", "Book", "📖"),
  ar("ل", "laam", "laam", "লাম", "ليمون", "লেবু", "Lemon", "🍋", "لؤلؤ", "মুক্তা", "Pearl", "⚪"),
  ar("م", "meem", "meem", "মিম", "موز", "কলা", "Banana", "🍌", "ماعز", "ছাগল", "Goat", "🐐"),
  ar("ن", "noon", "noon", "নুন", "نمر", "বাঘ", "Tiger", "🐯", "نجمة", "তারা", "Star", "⭐"),
  ar("ه", "haa-soft", "haa", "হা", "هدهد", "হুদহুদ পাখি", "Hoopoe", "🐦", "هلال", "চাঁদ", "Crescent", "🌙"),
  ar("و", "waw", "waw", "ওয়াও", "وردة", "গোলাপ", "Rose", "🌹", "وحيد القرن", "গণ্ডার", "Rhinoceros", "🦏"),
  ar("ي", "yaa", "yaa", "ইয়া", "يد", "হাত", "Hand", "✋", "يمامة", "ঘুঘু", "Dove", "🕊️"),
]

const bnNumbers: LearningItemSeed[] = [
  simple("০", "0", "শূন্য", "শূন্য", "Zero", "0", "0", "🔵", "number"),
  simple("১", "1", "এক", "এক", "One", "1", "1", "🟡", "number"),
  simple("২", "2", "দুই", "দুই", "Two", "2", "2", "🟢", "number"),
  simple("৩", "3", "তিন", "তিন", "Three", "3", "3", "🟣", "number"),
  simple("৪", "4", "চার", "চার", "Four", "4", "4", "🟠", "number"),
  simple("৫", "5", "পাঁচ", "পাঁচ", "Five", "5", "5", "🔴", "number"),
  simple("৬", "6", "ছয়", "ছয়", "Six", "6", "6", "🟤", "number"),
  simple("৭", "7", "সাত", "সাত", "Seven", "7", "7", "⚪", "number"),
  simple("৮", "8", "আট", "আট", "Eight", "8", "8", "🟦", "number"),
  simple("৯", "9", "নয়", "নয়", "Nine", "9", "9", "🟧", "number"),
]

const enNumbers: LearningItemSeed[] = [
  simple("0", "0", "zero", "জিরো", "Zero", "শূন্য", "Zero", "🔵", "number"),
  simple("1", "1", "one", "ওয়ান", "One", "এক", "One", "🟡", "number"),
  simple("2", "2", "two", "টু", "Two", "দুই", "Two", "🟢", "number"),
  simple("3", "3", "three", "থ্রি", "Three", "তিন", "Three", "🟣", "number"),
  simple("4", "4", "four", "ফোর", "Four", "চার", "Four", "🟠", "number"),
  simple("5", "5", "five", "ফাইভ", "Five", "পাঁচ", "Five", "🔴", "number"),
  simple("6", "6", "six", "সিক্স", "Six", "ছয়", "Six", "🟤", "number"),
  simple("7", "7", "seven", "সেভেন", "Seven", "সাত", "Seven", "⚪", "number"),
  simple("8", "8", "eight", "এইট", "Eight", "আট", "Eight", "🟦", "number"),
  simple("9", "9", "nine", "নাইন", "Nine", "নয়", "Nine", "🟧", "number"),
]

const arNumbers: LearningItemSeed[] = [
  simple("٠", "0", "sifr", "সিফর", "صفر", "শূন্য", "Zero", "🔵", "number"),
  simple("١", "1", "wahid", "ওয়াহিদ", "واحد", "এক", "One", "🟡", "number"),
  simple("٢", "2", "ithnan", "ইসনান", "اثنان", "দুই", "Two", "🟢", "number"),
  simple("٣", "3", "thalatha", "সালাসা", "ثلاثة", "তিন", "Three", "🟣", "number"),
  simple("٤", "4", "arbaa", "আরবা", "أربعة", "চার", "Four", "🟠", "number"),
  simple("٥", "5", "khamsa", "খামসা", "خمسة", "পাঁচ", "Five", "🔴", "number"),
  simple("٦", "6", "sitta", "সিত্তা", "ستة", "ছয়", "Six", "🟤", "number"),
  simple("٧", "7", "sabaa", "সাবা", "سبعة", "সাত", "Seven", "⚪", "number"),
  simple("٨", "8", "thamaniya", "সামানিয়া", "ثمانية", "আট", "Eight", "🟦", "number"),
  simple("٩", "9", "tisaa", "তিসা", "تسعة", "নয়", "Nine", "🟧", "number"),
]

const bnPunctuation: LearningItemSeed[] = [
  simple("।", "dari", "দাঁড়ি", "দাঁড়ি", "বাক্য শেষ", "বাক্য শেষের চিহ্ন", "Full stop", "⏹️", "punctuation"),
  simple("॥", "double-dari", "ডবল দাঁড়ি", "ডবল দাঁড়ি", "ছড়া শেষ", "ছড়া বা শ্লোকের শেষ", "Double full stop", "⏸️", "punctuation"),
  simple(",", "comma", "কমা", "কমা", "একটু থামি", "ছোট বিরতি", "Comma", "↘️", "punctuation"),
  simple(";", "semicolon", "সেমিকোলন", "সেমিকোলন", "মাঝারি বিরতি", "মাঝারি বিরতি", "Semicolon", "⤵️", "punctuation"),
  simple(":", "colon", "কোলন", "কোলন", "তালিকা শুরু", "তালিকার আগে", "Colon", "📋", "punctuation"),
  simple("? !", "question-exclamation", "প্রশ্ন ও বিস্ময়", "প্রশ্ন ও বিস্ময়", "প্রশ্ন আর আশ্চর্য", "প্রশ্ন ও বিস্ময়ের চিহ্ন", "Question and exclamation", "❔", "punctuation"),
  simple(".", "period", "ফুল স্টপ", "ফুল স্টপ", "বাক্য শেষ", "ইংরেজি বাক্য শেষ", "Period", "⏹️", "punctuation"),
  simple("—", "dash", "ড্যাশ", "ড্যাশ", "বিরতি রেখা", "দীর্ঘ বিরতি", "Dash", "➖", "punctuation"),
  simple("“”", "double-quotes", "উদ্ধৃতি", "উদ্ধৃতি", "কার কথা", "উদ্ধৃতির চিহ্ন", "Double quotes", "💬", "punctuation"),
  simple("‘’", "single-quotes", "একক উদ্ধৃতি", "একক উদ্ধৃতি", "ছোট উদ্ধৃতি", "একক উদ্ধৃতির চিহ্ন", "Single quotes", "💬", "punctuation"),
  simple("( )", "parentheses", "বন্ধনী", "বন্ধনী", "ভেতরের কথা", "বন্ধনীর চিহ্ন", "Parentheses", "🧩", "punctuation"),
  simple("...", "ellipsis", "তিন বিন্দু", "তিন বিন্দু", "আরও আছে", "অসম্পূর্ণ ভাব", "Ellipsis", "💭", "punctuation"),
]

const enPunctuation: LearningItemSeed[] = [
  simple(".", "period", "period", "পিরিয়ড", "Period", "বাক্য শেষ", "Period", "⏹️", "punctuation"),
  simple(",", "comma", "comma", "কমা", "Comma", "ছোট বিরতি", "Comma", "↘️", "punctuation"),
  simple("?", "question-mark", "question mark", "কোয়েশ্চেন মার্ক", "Question mark", "প্রশ্নের চিহ্ন", "Question mark", "❔", "punctuation"),
  simple("!", "exclamation-mark", "exclamation mark", "এক্সক্লেমেশন মার্ক", "Exclamation mark", "বিস্ময়ের চিহ্ন", "Exclamation mark", "❕", "punctuation"),
  simple(";", "semicolon", "semicolon", "সেমিকোলন", "Semicolon", "মাঝারি বিরতি", "Semicolon", "⤵️", "punctuation"),
  simple(":", "colon", "colon", "কোলন", "Colon", "তালিকার আগে", "Colon", "📋", "punctuation"),
]

const arPunctuation: LearningItemSeed[] = [
  simple("،", "comma", "fasila", "ফাসিলা", "فاصلة", "কমা", "Comma", "↘️", "punctuation"),
  simple("؛", "semicolon", "fasila-manquta", "ফাসিলা মানকুতা", "فاصلة منقوطة", "সেমিকোলন", "Semicolon", "⤵️", "punctuation"),
  simple("؟", "question-mark", "alamatu istifham", "আলামাতু ইস্তিফহাম", "علامة استفهام", "প্রশ্নবোধক", "Question mark", "❔", "punctuation"),
  simple(".", "period", "nuqta", "নুকতা", "نقطة", "বাক্য শেষ", "Period", "⏹️", "punctuation"),
  simple("!", "exclamation-mark", "taajjub", "তাআজ্জুব", "تعجب", "বিস্ময়বোধক", "Exclamation mark", "❕", "punctuation"),
  simple(":", "colon", "nuqtatan", "নুকতাতান", "نقطتان", "কোলন", "Colon", "📋", "punctuation"),
]

export const learningTypeOrder: LearningItemType[] = [
  "vowel",
  "consonant",
  "letter",
  "number",
  "punctuation",
]

export const learningItems: LearningItem[] = [
  ...createLearningItems("bn", [...bnAlphabetSeeds, ...bnNumbers, ...bnPunctuation], bnAnimalPool),
  ...createLearningItems("en", [...enAlphabetSeeds, ...enNumbers, ...enPunctuation], enAnimalPool),
  ...createLearningItems("ar", [...arAlphabetSeeds, ...arNumbers, ...arPunctuation], arAnimalPool),
]

export function getLearningItemsByLanguage(language: LanguageCode) {
  return learningItems
    .filter((item) => item.language === language && item.status === "published")
    .sort((a, b) => {
      const typeSort = learningTypeOrder.indexOf(a.type) - learningTypeOrder.indexOf(b.type)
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
      items: getLearningItemsByLanguage(language).filter((item) => item.type === type),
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

function createLearningItems(
  language: LanguageCode,
  seeds: LearningItemSeed[],
  animalPool: AnimalSeed[]
): LearningItem[] {
  const typeCounts = new Map<LearningItemType, number>()

  return seeds.map((seed, index) => {
    const type = seed.type ?? getDefaultItemType(language, seed, index)
    const order = (typeCounts.get(type) ?? 0) + 1
    typeCounts.set(type, order)

    const animals = [animalPool[index % animalPool.length], animalPool[(index + 1) % animalPool.length]]

    return {
      language,
      type,
      symbol: seed.symbol,
      slug: seed.slug,
      order,
      pronunciation: seed.pronunciation,
      banglaPronunciation: seed.banglaPronunciation ?? seed.pronunciation,
      exampleWord: seed.exampleWord,
      exampleWordMeaningBn: seed.exampleWordMeaningBn,
      exampleWordMeaningEn: seed.exampleWordMeaningEn,
      image: imageAsset(seed.emoji, seed.exampleWord),
      words: seed.words.map(toWordItem),
      animals: animals.map(toAnimalItem),
      rhymes: [{ title: `${seed.symbol} ছড়া`, text: seed.rhyme }],
      status: "published",
    }
  })
}

function getDefaultItemType(
  language: LanguageCode,
  seed: LearningItemSeed,
  index: number
): LearningItemType {
  if (language === "bn") {
    if (index < 11) {
      return "vowel"
    }

    return "consonant"
  }

  return "letter"
}

function l(
  symbol: string,
  slug: string,
  pronunciation: string,
  exampleWord: string,
  exampleWordMeaningBn: string,
  exampleWordMeaningEn: string,
  emoji: string,
  firstWord: WordSeed,
  secondWord: WordSeed,
  rhyme: string
): LearningItemSeed {
  return {
    symbol,
    slug,
    pronunciation,
    banglaPronunciation: pronunciation,
    exampleWord,
    exampleWordMeaningBn,
    exampleWordMeaningEn,
    emoji,
    words: [firstWord, secondWord],
    rhyme,
  }
}

function en(
  symbol: string,
  slug: string,
  pronunciation: string,
  banglaPronunciation: string,
  exampleWord: string,
  meaningBn: string,
  meaningEn: string,
  emoji: string,
  secondWord: string,
  secondMeaningBn: string,
  secondMeaningEn: string,
  secondEmoji: string
): LearningItemSeed {
  return {
    symbol,
    slug,
    pronunciation,
    banglaPronunciation,
    exampleWord,
    exampleWordMeaningBn: meaningBn,
    exampleWordMeaningEn: meaningEn,
    emoji,
    words: [
      w(exampleWord, meaningBn, meaningEn, emoji, pronunciation, banglaPronunciation),
      w(secondWord, secondMeaningBn, secondMeaningEn, secondEmoji),
    ],
    rhyme: `${symbol} is for ${exampleWord}, learn it today,\n${symbol} is for ${secondWord}, say it and play.`,
  }
}

function ar(
  symbol: string,
  slug: string,
  pronunciation: string,
  banglaPronunciation: string,
  exampleWord: string,
  meaningBn: string,
  meaningEn: string,
  emoji: string,
  secondWord: string,
  secondMeaningBn: string,
  secondMeaningEn: string,
  secondEmoji: string
): LearningItemSeed {
  return {
    symbol,
    slug,
    pronunciation,
    banglaPronunciation,
    exampleWord,
    exampleWordMeaningBn: meaningBn,
    exampleWordMeaningEn: meaningEn,
    emoji,
    words: [
      w(exampleWord, meaningBn, meaningEn, emoji, pronunciation, banglaPronunciation),
      w(secondWord, secondMeaningBn, secondMeaningEn, secondEmoji),
    ],
    rhyme: `${symbol} مثل ${exampleWord}\n${symbol} مثل ${secondWord}`,
  }
}

function simple(
  symbol: string,
  slug: string,
  pronunciation: string,
  banglaPronunciation: string,
  exampleWord: string,
  exampleWordMeaningBn: string,
  exampleWordMeaningEn: string,
  emoji: string,
  type: LearningItemType
): LearningItemSeed {
  return {
    symbol,
    slug,
    pronunciation,
    banglaPronunciation,
    exampleWord,
    exampleWordMeaningBn,
    exampleWordMeaningEn,
    emoji,
    type,
    words: [
      w(exampleWord, exampleWordMeaningBn, exampleWordMeaningEn, emoji, pronunciation, banglaPronunciation),
      w(symbol, exampleWordMeaningBn, exampleWordMeaningEn, emoji, pronunciation, banglaPronunciation),
    ],
    rhyme: `${symbol} দেখি, ${exampleWord} বলি,\nখেলতে খেলতে শিখে চলি।`,
  }
}

function w(
  word: string,
  meaningBn: string,
  meaningEn: string,
  emoji: string,
  pronunciation?: string,
  banglaPronunciation?: string
): WordSeed {
  return { word, meaningBn, meaningEn, emoji, pronunciation, banglaPronunciation }
}

function toWordItem(seed: WordSeed): WordItem {
  return {
    word: seed.word,
    pronunciation: seed.pronunciation,
    banglaPronunciation: seed.banglaPronunciation,
    meaningBn: seed.meaningBn,
    meaningEn: seed.meaningEn,
    image: imageAsset(seed.emoji, seed.word),
  }
}

function toAnimalItem(seed: AnimalSeed): AnimalItem {
  return {
    name: seed.name,
    pronunciation: seed.pronunciation,
    banglaPronunciation: seed.banglaPronunciation,
    meaningBn: seed.meaningBn,
    meaningEn: seed.meaningEn,
    image: imageAsset(seed.emoji, seed.name),
  }
}

function imageAsset(emoji: string, alt: string): MediaAsset {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320"><rect width="320" height="320" rx="48" fill="#fff7ad"/><circle cx="160" cy="152" r="112" fill="#bae6fd"/><text x="160" y="205" text-anchor="middle" font-size="142">${emoji}</text></svg>`

  return {
    url: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,
    alt,
  }
}
