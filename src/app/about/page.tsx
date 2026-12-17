import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "About | Joseph Caballero" };

const skills = [
  { area: "Languages", items: "TypeScript, JavaScript, Java, SQL" },
  { area: "Frontend", items: "React, Next.js (App Router), Vite" },
  {
    area: "Backend & integrations",
    items:
      "Spring Boot, REST APIs, tRPC, WebSockets, third-party API integrations",
  },
  { area: "Data", items: "PostgreSQL, MongoDB, Prisma, Supabase" },
  {
    area: "Identity & payments",
    items: "Clerk, authentication and authorization, Stripe Connect",
  },
  {
    area: "Infrastructure & delivery",
    items:
      "Cloud infrastructure, CI/CD, dependency management, version upgrades, observability, Dynatrace",
  },
  {
    area: "Quality engineering",
    items:
      "Cypress, end-to-end testing, load testing, PR review and release validation",
  },
  {
    area: "Enterprise platforms",
    items: "ServiceNow, ITSM, workflow automation, business rules",
  },
  {
    area: "Engineering leadership",
    items:
      "Technical hiring, product roadmap input, mentoring, onboarding, working with stakeholders, Scrum",
  },
];

const training = [
  "Certified ScrumMaster (CSM), Scrum Alliance, 2024–2026",
  "HackerRank Java (Basic)",
  "Code Differently: AI full-stack software engineering bootcamp",
];

export default function About() {
  return (
    <main>
      <PageHeader title="About">
        <p>
          I&apos;m Joseph Caballero, a software engineer who likes understanding
          how things work, why they break, and how they can be built better.
        </p>
      </PageHeader>

      <div className="shell space-y-20 py-16 md:py-20">
        <div className="max-w-3xl space-y-6 text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
          <p>
            I&apos;ve worked across startups, banking, healthcare, government,
            and education. My experience ranges from building applications from
            scratch to maintaining existing infrastructure, making architectural
            decisions, and helping other engineers develop their skills.
          </p>
          <p>
            I enjoy taking ownership of what I work on. Whether it&apos;s fixing
            something, building something new, or questioning how something is
            currently done, I want to understand the bigger picture.
          </p>
        </div>

        <section className="grid gap-x-12 gap-y-8 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
          <h2 className="poster text-6xl md:text-7xl">Skills</h2>
          <dl className="space-y-5">
            {skills.map(({ area, items }) => (
              <div
                key={area}
                className="grid gap-x-8 sm:grid-cols-[13rem_minmax(0,1fr)]"
              >
                <dt className="font-bold text-accent-text">{area}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="grid gap-x-12 gap-y-8 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
          <h2 className="poster text-6xl md:text-7xl">Training</h2>
          <ul className="space-y-3">
            {training.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="bg-ringside">
        <div className="shell grid items-center gap-x-12 gap-y-8 py-16 md:grid-cols-2">
          <Image
            src="/mhvsth.png"
            alt="Marvin Hagler landing a punch on Thomas Hearns"
            width={690}
            height={446}
            className="w-full"
          />
          <div>
            <h2 className="poster text-6xl md:text-7xl">Outside of work</h2>
            <p className="mt-5 text-xl">
              I spend a lot of my time boxing and strength training. I&apos;m
              big on discipline, staying composed, and continuing to improve at
              whatever I do.
            </p>
            <p className="mt-4 text-xl">
              I&apos;m also a boxing fan. Hagler vs. Hearns is one of my
              favorite fights.
            </p>
            <a
              href="https://www.youtube.com/watch?v=gaOTSMB6hLQ"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link mt-5 inline-block"
            >
              Watch Hagler vs. Hearns
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
