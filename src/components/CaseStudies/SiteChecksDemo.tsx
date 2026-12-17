"use client";

import { useState } from "react";

interface Check {
  name: string;
  run: () => boolean | Promise<boolean>;
}

type Result = "waiting" | "running" | "passed" | "failed";

const pageLoads = async (path: string) =>
  (await fetch(path, { cache: "no-store" })).ok;

const checks: Check[] = [
  {
    name: "Every page loads",
    run: async () =>
      (
        await Promise.all(
          ["/", "/experience", "/repos", "/about", "/contact"].map(pageLoads),
        )
      ).every(Boolean),
  },
  {
    name: "The resume is a real PDF",
    run: async () => {
      const response = await fetch("/resume.pdf", { cache: "no-store" });
      return response.ok && (await response.text()).startsWith("%PDF");
    },
  },
  {
    name: "This page has one main heading",
    run: () => document.querySelectorAll("h1").length === 1,
  },
  {
    name: "Every image has alt text set",
    run: () =>
      [...document.querySelectorAll("main img")].every((image) =>
        image.hasAttribute("alt"),
      ),
  },
  {
    name: "Nothing runs off the side of the screen",
    run: () =>
      document.documentElement.scrollWidth <=
      document.documentElement.clientWidth,
  },
];

const labels: Record<Result, string> = {
  waiting: "Not run",
  running: "Running",
  passed: "Passed",
  failed: "Failed",
};

export default function SiteChecksDemo() {
  const [results, setResults] = useState<Result[]>(checks.map(() => "waiting"));
  const running = results.includes("running");
  const finished = results.every((r) => r === "passed" || r === "failed");
  const passed = results.filter((r) => r === "passed").length;

  const runChecks = async () => {
    setResults(checks.map(() => "running"));
    await Promise.all(
      checks.map(async (check, index) => {
        let result: Result = "failed";
        try {
          if (await check.run()) result = "passed";
        } catch {
          // A check that throws counts as failed.
        }
        setResults((current) =>
          current.map((value, i) => (i === index ? result : value)),
        );
      }),
    );
  };

  return (
    <div>
      <ul className="space-y-2">
        {checks.map((check, index) => (
          <li
            key={check.name}
            className="flex items-baseline justify-between gap-6 bg-arena px-4 py-3"
          >
            <span>{check.name}</span>
            <span
              className={`shrink-0 text-base ${
                results[index] === "waiting" || results[index] === "running"
                  ? "text-muted"
                  : "font-bold"
              }`}
            >
              {labels[results[index]]}
            </span>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-4 min-h-8">
        {finished && `${passed} of ${checks.length} checks passed.`}
      </p>
      <button
        type="button"
        disabled={running}
        onClick={runChecks}
        className="demo-button mt-3"
      >
        {finished ? "Run the checks again" : "Run the checks"}
      </button>
    </div>
  );
}
