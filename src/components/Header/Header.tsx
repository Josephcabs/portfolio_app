"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/experience", label: "Experience" },
  { href: "/repos", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-black">
      <div className="shell flex flex-col gap-x-8 pt-3 sm:flex-row sm:items-center sm:justify-between sm:pt-0">
        <Link href="/" className="poster text-3xl hover:text-accent-text">
          Joseph Caballero
        </Link>
        <nav aria-label="Main" className="-mx-2 flex sm:mx-0 sm:gap-4">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`border-b-4 px-2 pb-2 pt-3 text-base font-semibold sm:pb-4 sm:pt-5 sm:text-lg ${
                  active
                    ? "border-accent text-chalk"
                    : "border-transparent text-muted hover:text-chalk"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
