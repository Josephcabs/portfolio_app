"use client";

import { useState } from "react";

const NUMBERS = [4, 9, 1, 12, 7, 2];
const TARGET = 10;

const SOLUTION = `function findPair(numbers, target) {
  const seen = new Set();

  for (const number of numbers) {
    const needed = target - number;
    if (seen.has(needed)) return [needed, number];
    seen.add(number);
  }

  return null;
}`;

export default function CodeCombatDemo() {
  const [picked, setPicked] = useState<number[]>([]);
  const [showSolution, setShowSolution] = useState(false);

  const sum = picked.reduce((total, index) => total + NUMBERS[index], 0);
  const solved = picked.length === 2 && sum === TARGET;

  const pick = (index: number) => {
    if (picked.includes(index)) {
      setPicked(picked.filter((item) => item !== index));
    } else {
      setPicked(picked.length === 2 ? [index] : [...picked, index]);
    }
  };

  let feedback = "Pick two numbers.";
  if (picked.length === 1) {
    feedback = `You have ${sum}. What would you need to see next?`;
  } else if (solved) {
    feedback =
      "That's it. Now, how would you find it without checking every pair?";
  } else if (picked.length === 2) {
    feedback = `That makes ${sum}, which is too ${sum > TARGET ? "high" : "low"}. Try another pair.`;
  }

  return (
    <div>
      <p className="text-xl font-bold">
        Find the two numbers that add up to {TARGET}.
      </p>
      <div className="mt-4 grid grid-cols-6 gap-2">
        {NUMBERS.map((number, index) => {
          const selected = picked.includes(index);
          return (
            <button
              key={number}
              type="button"
              aria-pressed={selected}
              onClick={() => pick(index)}
              className={`poster py-3 text-4xl sm:text-5xl ${
                selected
                  ? "bg-accent text-on-accent"
                  : "bg-arena hover:bg-black"
              }`}
            >
              {number}
            </button>
          );
        })}
      </div>
      <p role="status" className="mt-4 min-h-14">
        {feedback}
      </p>
      <button
        type="button"
        aria-expanded={showSolution}
        onClick={() => setShowSolution(!showSolution)}
        className="demo-button-quiet mt-3"
      >
        {showSolution ? "Hide the walkthrough" : "Walk me through it"}
      </button>
      {showSolution && (
        <div className="mt-5 space-y-4">
          <p>
            Checking every pair works, but the work grows fast as the list does.
            Instead, go through the list once and remember what you&apos;ve
            seen. For each number, ask if the one you need has already come up.
          </p>
          <pre
            tabIndex={0}
            aria-label="Solution in JavaScript"
            className="overflow-x-auto bg-black p-4 font-mono text-sm leading-relaxed"
          >
            <code>{SOLUTION}</code>
          </pre>
          <p>
            The trade is a little memory for a lot less work. That&apos;s the
            part worth talking through.
          </p>
        </div>
      )}
    </div>
  );
}
