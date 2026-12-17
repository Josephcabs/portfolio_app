import Link from "next/link";
import { EMAIL, LINKEDIN_URL } from "@/lib/links";

export default function Footer() {
  return (
    <footer className="mt-auto bg-black text-base">
      <div className="shell flex flex-wrap gap-x-8 gap-y-3 py-8 text-muted">
        <Link href="/" className="hover:text-chalk sm:mr-auto">
          Back to terminal
        </Link>
        <a href={`mailto:${EMAIL}`} className="hover:text-chalk">
          Email
        </a>
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-chalk"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  );
}
