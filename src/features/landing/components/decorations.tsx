export function Decorations() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
    >
      <span className="absolute top-40 left-7 text-lg text-yellow-300">✦</span>
      <span className="absolute top-72 left-14 text-lg text-pink-400">✦</span>
      <span className="absolute top-96 left-48 text-lg text-yellow-300">✦</span>
      <span className="absolute top-[23rem] right-80 text-xl text-sky-300">
        ✦
      </span>
      <span className="absolute top-40 right-16 text-4xl text-yellow-200">
        ●
      </span>
      <span className="absolute top-80 right-4 text-5xl text-pink-100">●</span>
    </div>
  )
}
