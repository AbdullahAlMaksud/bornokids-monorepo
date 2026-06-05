import Link from "next/link"

export function Footer() {
  return (
    <footer className="relative flex flex-col items-center gap-2 px-4 pt-8 pb-2 text-center text-sm font-bold text-slate-600">
      <span className="absolute bottom-2 left-2 text-4xl">🎉</span>
      <span className="absolute right-3 bottom-1 text-5xl">🌈</span>
      <div className="flex gap-4">
        <Link href="/#learning" className="hover:text-pink-600">
          Parents Guide
        </Link>
        <span className="text-slate-300">|</span>
        <Link href="/#animals" className="hover:text-pink-600">
          Privacy Policy
        </Link>
      </div>
      <p className="font-black text-sky-700">
        Made with Love &amp; Magic for Little Learners 💗
      </p>
    </footer>
  )
}
