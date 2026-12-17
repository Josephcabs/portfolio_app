import type { Metadata } from "next";
import Image from "next/image";
import { ReactNode } from "react";
import CodeCombatDemo from "@/components/CaseStudies/CodeCombatDemo";
import IntegrationDiagram from "@/components/CaseStudies/IntegrationDiagram";
import RetirementDemo from "@/components/CaseStudies/RetirementDemo";
import SiteChecksDemo from "@/components/CaseStudies/SiteChecksDemo";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Projects | Joseph Caballero" };

interface Project {
  name: string;
  client: string;
  pitch: string;
  approach: string;
  result: string;
  link?: { href: string; label: string };
  demo?: ReactNode;
  demoNote?: string;
}

const projects: Project[] = [
  {
    name: "Unify",
    client: "Arplans",
    pitch:
      "A platform institutions use to onboard vendors, check compliance, and handle payments.",
    approach:
      "Full-stack web application, cloud infrastructure, authentication, access controls, payments, observability, CI/CD, end-to-end and load testing.",
    result:
      "Started as an event-management concept. Now it's a live platform with institutional partnerships and successful payment processing.",
    link: { href: "https://arplans.co/unify", label: "View Unify" },
  },
  {
    name: "Knowledge-Base Retirement Automation",
    client: "Delaware DTI",
    pitch:
      "Retiring ServiceNow articles meant clicking through them one at a time. I automated it in bulk.",
    approach: "ServiceNow, workflow automation.",
    result:
      "About 30,000 articles retired in minutes, saving an estimated 120,000 manual clicks.",
    demo: <RetirementDemo />,
    demoNote: "A recreation with made-up articles, not the original system.",
  },
  {
    name: "Accessibility Integration",
    client: "Delaware DTI",
    pitch:
      "The groundwork for connecting an accessibility platform to the state's ServiceNow environment.",
    approach: "ServiceNow, JavaScript, API integration, data modeling.",
    result:
      "I built the API integration and the data fields it needed. Final activation was still pending when I left.",
    demo: <IntegrationDiagram />,
    demoNote:
      "A simplified diagram. Names and details of the real system are left out.",
  },
  {
    name: "Code Combat",
    client: "Code Differently",
    pitch:
      "Algorithm practice, but as a group. Students work through problems together instead of getting stuck alone.",
    approach:
      "Data structures, algorithms, guided coding, one-on-one mentorship.",
    result:
      "A format that can be reused with other groups. I saw students understand the material better.",
    demo: <CodeCombatDemo />,
    demoNote: "An original exercise in the style of a session.",
  },
  {
    name: "Healthcare Software Quality",
    client: "Secured Health",
    pitch: "Better testing and release checks for healthcare software.",
    approach: "Automated testing, PR validation, release validation.",
    result: "Put QA practices in place and helped onboard incoming engineers.",
    demo: <SiteChecksDemo />,
    demoNote:
      "These are real checks on this portfolio, running in your browser. They're a separate demo, not Secured Health's tests.",
  },
];

const [mainEvent, ...undercard] = projects;

const ProjectDetails = ({ project }: { project: Project }) => (
  <dl className="space-y-4">
    <div>
      <dt className="font-bold text-accent-text">Result</dt>
      <dd>{project.result}</dd>
    </div>
    <div>
      <dt className="font-bold text-accent-text">Approach</dt>
      <dd className="text-muted">{project.approach}</dd>
    </div>
  </dl>
);

export default function Projects() {
  return (
    <main>
      <PageHeader title="Projects">
        <p>
          A few things I&apos;ve worked on and how they turned out. Some of them
          you can try.
        </p>
      </PageHeader>

      <section className="bg-ringside">
        <div className="shell grid gap-x-16 gap-y-8 py-14 md:grid-cols-2 md:py-20">
          <div>
            <h2 className="poster text-[clamp(5rem,14vw,10rem)]">
              {mainEvent.name}
            </h2>
            <p className="mt-4 text-xl font-bold">{mainEvent.client}</p>
            <p className="mt-4 max-w-md text-xl leading-relaxed">
              {mainEvent.pitch}
            </p>
            {mainEvent.link && (
              <a
                href={mainEvent.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block bg-accent px-6 py-3 text-xl font-bold text-on-accent hover:bg-chalk hover:text-black"
              >
                {mainEvent.link.label}
              </a>
            )}
          </div>
          <div className="self-end">
            <ProjectDetails project={mainEvent} />
          </div>
          <figure className="md:col-span-2 md:mt-6">
            <Image
              src="/unify.webp"
              alt="Unify's public page, with a product screen showing vendor documents being reviewed for a program"
              width={2160}
              height={870}
              sizes="(min-width: 1152px) 1088px, 100vw"
              className="w-full"
            />
            <figcaption className="mt-3 text-base text-muted">
              From Unify&apos;s public website.
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="shell py-8">
        {undercard.map((project) => (
          <section
            key={project.name}
            className="grid items-start gap-x-16 gap-y-10 py-12 md:grid-cols-2 md:py-16"
          >
            <div>
              <h2 className="poster text-5xl !leading-[0.9] md:text-7xl">
                {project.name}
              </h2>
              <p className="mt-4 text-xl font-bold">{project.client}</p>
              <p className="mb-6 mt-3">{project.pitch}</p>
              <ProjectDetails project={project} />
            </div>
            {project.demo && (
              <div className="min-w-0 bg-ringside p-5 sm:p-7">
                {project.demo}
                <p className="mt-6 text-base text-muted">{project.demoNote}</p>
              </div>
            )}
          </section>
        ))}
      </div>
    </main>
  );
}
