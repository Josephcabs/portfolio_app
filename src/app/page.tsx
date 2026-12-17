import Image from "next/image";
import Link from "next/link";
import Terminal from "@/components/Terminal";

export default function Home() {
  return (
    <main className="relative isolate flex flex-1 items-center overflow-hidden">
      <Image
        src="/boxing.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-arena via-arena/80 to-arena/40" />

      <div className="shell py-12 lg:py-16">
        <h1 className="poster text-[clamp(5.5rem,24vw,14rem)] lg:whitespace-nowrap lg:text-[min(14.4vw,10.4rem)]">
          Joseph
          <br className="lg:hidden" /> Caballero
        </h1>
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-xl">
            <p className="text-xl leading-relaxed sm:text-2xl">
              I&apos;m a software engineer and founding engineer. I like
              building things that solve actual problems, and I&apos;ve done it
              across banking, government, healthcare, and startups.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/repos"
                className="bg-accent px-6 py-3 text-xl font-bold text-on-accent hover:bg-chalk hover:text-black"
              >
                See my projects
              </Link>
              <Link href="/contact" className="text-link text-xl">
                Get in touch
              </Link>
            </div>
          </div>
          <Terminal />
        </div>
      </div>
    </main>
  );
}
