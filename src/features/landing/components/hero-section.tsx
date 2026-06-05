import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative grid min-h-60 items-center pt-8 sm:min-h-60 md:grid-cols-[1fr_330px] md:pt-12 lg:grid-cols-[1fr_370px]">
      <div className="mx-auto max-w-xl text-center">
        <h1 className="font-heading text-4xl leading-tight font-black text-pink-600 drop-shadow-sm sm:text-5xl lg:text-6xl">
          স্বাগতম ছোট বন্ধু!
        </h1>
        <p className="mt-3 text-xl leading-relaxed font-black text-slate-700 sm:mt-4 sm:text-2xl">
          চলো আজ বর্ণমালা শিখি
          <br />
          মজা করে, খেলতে খেলতে 😊
        </p>
      </div>

      <div className="pointer-events-none mx-auto -mt-3 hidden w-[360px] md:block">
        <Image
          src="/images/tiger-mascot.svg"
          alt="হাসিখুশি বাঘ বন্ধু"
          width={430}
          height={365}
          priority
          className="h-auto w-full"
        />
      </div>
    </section>
  )
}
