import Image from "next/image";
import Link from "next/link";
import Terminal from "@/components/Terminal";

const results = [
  {
    figure: "30,000",
    label: "ServiceNow articles retired automatically, approximately",
    place: "Delaware DTI",
  },
  {
    figure: "120,000",
    label: "Manual clicks saved, estimated at four per article",
    place: "Delaware DTI",
  },
  { figure: "40+", label: "Learners supported", place: "Code Differently" },
];

export default function Home() {
  return (
    <main>
      <section className="relative isolate overflow-hidden">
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
                I&apos;m a full-stack software engineer, and I lead engineering
                at Arplans. I like building things that solve actual problems
                and taking ownership of what I work on. I&apos;ve done that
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
      </section>

      <section className="bg-accent text-on-accent">
        <div className="shell grid items-end gap-x-16 gap-y-8 py-16 md:grid-cols-2 md:py-20">
          <div>
            <h2 className="poster text-[clamp(6rem,17vw,12.5rem)]">Unify</h2>
            <p className="mt-4 text-xl font-bold">
              Director of Engineering & Full-Stack Engineer, Arplans
            </p>
          </div>
          <div className="text-xl leading-relaxed">
            <p>
              Arplans started as a Wix concept. I built the platform it became:
              Unify, where institutions onboard vendors, check compliance, and
              handle payments. It&apos;s live today.
            </p>
            <Link
              href="/repos"
              className="mt-5 inline-block font-bold underline decoration-2 underline-offset-4"
            >
              See how it turned out
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Results" className="shell py-16 md:py-20">
        <dl className="grid gap-x-12 gap-y-12 sm:grid-cols-[1.2fr_1.4fr_0.8fr]">
          {results.map(({ figure, label, place }) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="mt-3 max-w-64 leading-snug">
                {label}
                <span className="block text-muted">{place}</span>
              </dt>
              <dd className="poster text-8xl text-accent-text sm:text-[clamp(4rem,10vw,8rem)]">
                {figure}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}
