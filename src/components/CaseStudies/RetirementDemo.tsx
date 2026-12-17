"use client";

import { useState } from "react";

const CLICKS_PER_ARTICLE = 4;
const ARTICLES = Array.from(
  { length: 12 },
  (_, i) => `Sample article ${i + 1}`,
);

export default function RetirementDemo() {
  const [clicks, setClicks] = useState(0);
  const [bulk, setBulk] = useState(false);

  const retired = bulk
    ? ARTICLES.length
    : Math.floor(clicks / CLICKS_PER_ARTICLE);
  const done = retired === ARTICLES.length;
  const step = clicks % CLICKS_PER_ARTICLE;

  let status = `${clicks} of ${ARTICLES.length * CLICKS_PER_ARTICLE} clicks. Now picture 30,000 articles.`;
  if (clicks === 0) status = "Four clicks per article. Try it by hand first.";
  if (done && !bulk) status = `${clicks} clicks for 12 articles. Respect.`;
  if (bulk) status = "One click, all 12 retired.";

  return (
    <div>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {ARTICLES.map((article, index) => {
          const isRetired = index < retired;
          const isCurrent = !done && index === retired;
          return (
            <li
              key={article}
              className={`border-2 px-3 py-2 text-base leading-snug ${
                isRetired
                  ? "border-transparent bg-black text-muted"
                  : isCurrent
                    ? "border-accent bg-arena"
                    : "border-transparent bg-arena"
              }`}
            >
              <span className={isRetired ? "line-through" : ""}>{article}</span>
              <span className="block text-sm">
                {isRetired
                  ? "Retired"
                  : isCurrent
                    ? `${step} of ${CLICKS_PER_ARTICLE} clicks`
                    : "Published"}
              </span>
            </li>
          );
        })}
      </ul>
      <p role="status" className="mt-4 min-h-14 sm:min-h-8">
        {status}
      </p>
      <div className="mt-3 flex flex-wrap gap-3">
        <button
          type="button"
          disabled={done}
          onClick={() => setClicks(clicks + 1)}
          className="demo-button-quiet"
        >
          Click by hand
        </button>
        <button
          type="button"
          disabled={done}
          onClick={() => setBulk(true)}
          className="demo-button"
        >
          Retire in bulk
        </button>
        {(clicks > 0 || bulk) && (
          <button
            type="button"
            onClick={() => {
              setClicks(0);
              setBulk(false);
            }}
            className="text-link px-2"
          >
            Start over
          </button>
        )}
      </div>
    </div>
  );
}
