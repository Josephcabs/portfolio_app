import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Projects | Joseph Caballero" };

interface Project {
  name: string;
  client: string;
  pitch: string;
  approach: string;
  result: string;
  link?: { href: string; label: string };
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
  },
  {
    name: "Accessibility Integration",
    client: "Delaware DTI",
    pitch:
      "The groundwork for connecting an accessibility platform to the state's ServiceNow environment.",
    approach: "ServiceNow, JavaScript, API integration, data modeling.",
    result:
      "I built the API integration and the data fields it needed. Final activation was still pending when I left.",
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
  },
  {
    name: "Healthcare Software Quality",
    client: "Secured Health",
    pitch: "Better testing and release checks for healthcare software.",
    approach: "Automated testing, PR validation, release validation.",
    result: "Put QA practices in place and helped onboard incoming engineers.",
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
          A few things I&apos;ve worked on, what went into them, and how they
          turned out.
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
        </div>
      </section>

      <div className="shell grid gap-x-16 gap-y-16 py-16 md:grid-cols-2 md:py-20">
        {undercard.map((project) => (
          <section key={project.name}>
            <h2 className="poster text-5xl !leading-[0.9] md:text-6xl">
              {project.name}
            </h2>
            <p className="mt-3 text-xl font-bold">{project.client}</p>
            <p className="mb-6 mt-3">{project.pitch}</p>
            <ProjectDetails project={project} />
          </section>
        ))}
      </div>
    </main>
  );
}
