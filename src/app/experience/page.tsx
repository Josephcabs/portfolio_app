import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Experience | Joseph Caballero" };

interface Role {
  company: string;
  title: string;
  dates: string;
  group?: string;
  earlier?: string;
  highlights: string[];
  tech?: string;
}

// Ordered by relevance, not strictly by date.
const roles: Role[] = [
  {
    company: "JPMorgan Chase & Co.",
    title: "Software Engineer I",
    dates: "April 2026 – Present",
    group: "Consumer & Community Banking",
    highlights: [
      "Keep internal applications and their dependencies running, so teams have a reliable place to do user acceptance testing.",
      "Own version upgrades and the ongoing maintenance that keeps internal systems current.",
      "Work on customer-facing applications and help the team deliver a new product.",
    ],
    tech: "Java, Spring Boot, React, SQL, Dynatrace, CI/CD",
  },
  {
    company: "Arplans",
    title: "Director of Engineering & Full-Stack Engineer",
    dates: "March 2025 – Present",
    highlights: [
      "Took the original event-management platform from a Wix concept to a working application, and built the technical foundation on my own.",
      "Turned that platform into Unify as the business moved into institutional procurement. I built vendor discovery, compliance, and payment processing end to end.",
      "Updated the cloud infrastructure, authentication, access controls, data protection, monitoring, and CI/CD to meet what institutional customers need.",
      "Improved our end-to-end and load testing after production issues that crossed services, using monitoring and customer feedback to find the causes.",
      "Helped decide who we hired and what we built next, while building the platform behind our institutional partnerships and live payments.",
    ],
  },
  {
    company: "Delaware DTI",
    title: "Software Engineer (ServiceNow Platform)",
    dates: "November 2025 – March 2026",
    group: "Department of Technology and Information",
    highlights: [
      "Automated the retirement of about 30,000 ServiceNow knowledge-base articles. It ran in minutes and saved an estimated 120,000 manual clicks.",
      "Was the only technical representative on an ADA accessibility platform integration, working out requirements and checking accessibility data across multiple state departments.",
      "Built the JavaScript API integration and the ServiceNow data model behind it. The groundwork was done when I left, with final activation still ahead.",
      "Improved contractor management screens and workflows, made contract-expiration emails more useful, and used business rules to automate routine tasks.",
    ],
    tech: "ServiceNow, JavaScript, API integrations, data modeling, workflow automation",
  },
  {
    company: "Secured Health",
    title: "Full-Stack Engineer & QA Tester",
    dates: "November 2024 – Present",
    highlights: [
      "Started as a QA extern and moved into software engineering. I handle customer-requested changes to a live healthcare application used by community health workers and organizations.",
      "Took on infrastructure and architecture work for a new business model, and built early prototypes for partner conversations.",
      "Set up automated QA and took ownership of checking pull requests and releases.",
      "Went from being an extern to onboarding and mentoring them, managing about three on behalf of the CTO.",
    ],
  },
  {
    company: "Code Differently",
    title: "Contract Software Engineer",
    dates: "December 2026 – Present",
    earlier: "Tech Lead Consultant, June – November 2025",
    highlights: [
      "Helped more than 40 learners across two cohorts with programming fundamentals, data structures, algorithms, and working through technical problems.",
      "Moved between individual externship projects to help students debug, make sense of unfamiliar code, and keep going.",
      "Created Code Combat, an interactive session where students talk through algorithms and get better at explaining their thinking.",
      "Some of the students I supported went on to engineering and technology jobs at JPMorgan Chase, Exelon, and other companies.",
      "Came back on contract in December 2026 to work on applications that support the organization's internal operations and community work.",
    ],
  },
];

export default function Experience() {
  return (
    <main>
      <PageHeader title="Experience">
        <p>
          I&apos;ve built products from nothing, kept existing systems running,
          and helped other engineers along the way.
        </p>
        <a
          href="/resume.pdf"
          target="_blank"
          className="mt-4 inline-block font-bold underline decoration-2 underline-offset-4"
        >
          View my resume
        </a>
      </PageHeader>

      <div className="shell py-8 md:py-12">
        {roles.map((role) => (
          <section
            key={`${role.company}-${role.title}`}
            className="grid gap-x-12 gap-y-6 py-10 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:py-14"
          >
            <div className="self-start md:sticky md:top-24">
              <h2 className="poster text-5xl !leading-[0.9] md:text-6xl">
                {role.company}
              </h2>
              <p className="mt-4 text-xl font-bold leading-snug">
                {role.title}
              </p>
              {role.group && <p className="text-muted">{role.group}</p>}
              <p
                className={
                  role.dates.includes("Present")
                    ? "font-semibold text-accent-text"
                    : "text-muted"
                }
              >
                {role.dates}
              </p>
              {role.earlier && (
                <p className="mt-2 text-muted">{role.earlier}</p>
              )}
            </div>
            <div className="max-w-2xl">
              <ul className="list-disc space-y-4 pl-5 marker:text-accent-text">
                {role.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              {role.tech && (
                <p className="mt-6 pl-5 text-muted">Built with {role.tech}.</p>
              )}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
