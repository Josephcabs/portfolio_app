import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { EMAIL, LINKEDIN_URL } from "@/lib/links";

export const metadata: Metadata = { title: "Contact | Joseph Caballero" };

const channels = [
  { name: "Email", detail: EMAIL, href: `mailto:${EMAIL}` },
  {
    name: "LinkedIn",
    detail: "Connect with me",
    href: LINKEDIN_URL,
  },
];

export default function Contact() {
  return (
    <main>
      <PageHeader title="Contact">
        <p>Have a role, a project, or a question? Send me a message.</p>
      </PageHeader>

      <ul className="shell py-10 md:py-14">
        {channels.map(({ name, detail, href }) => {
          const external = href.startsWith("http");
          return (
            <li key={name}>
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 py-6"
              >
                <span className="poster text-7xl group-hover:text-accent-text md:text-9xl">
                  {name}
                </span>
                <span className="text-xl underline decoration-accent decoration-2 underline-offset-4">
                  {detail}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
