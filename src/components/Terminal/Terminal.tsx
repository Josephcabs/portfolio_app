"use client";

import { useColor } from "@/lib/provider/ColorProvider";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useRef, useState } from "react";
import { HexColorPicker } from "react-colorful";

const WELCOME = [
  "Welcome to my portfolio!",
  "Type 'help' or pick a command below.",
];

const HELP =
  "Available commands: about, projects, contact, clear, experience, reset-color, keep-color, help";

const pages: Record<string, { route: string; prompt: string }> = {
  about: {
    route: "/about",
    prompt:
      "I’m a software engineer who likes understanding how things work and why they break. Want to know more? y/n",
  },
  projects: {
    route: "/repos",
    prompt:
      "A live procurement platform, 30,000 ServiceNow articles retired in minutes, and a few more. Want to see them? y/n",
  },
  experience: {
    route: "/experience",
    prompt:
      "Software Engineer at JPMorgan Chase and Director of Engineering at Arplans, with healthcare, government, and teaching too. Want the details? y/n",
  },
  contact: {
    route: "/contact",
    prompt: "Have a role, a project, or a question? Want my contact info? y/n",
  },
};

const Terminal = () => {
  const { screenColor, setScreenColor, saveColor, resetColor } = useColor();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState(WELCOME);
  const [pendingRoute, setPendingRoute] = useState<string | null>(null);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    // Skip on touch screens so the keyboard doesn't cover the page on load.
    if (window.matchMedia("(pointer: fine)").matches) {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, []);

  useEffect(() => {
    outputRef.current?.scrollTo({ top: outputRef.current.scrollHeight });
  }, [messages]);

  const runCommand = (raw: string) => {
    const command = raw.toLowerCase().trim();
    if (!command) return;
    setInput("");

    if (command === "clear") {
      setMessages(WELCOME);
      setPendingRoute(null);
      return;
    }

    if (pendingRoute && command === "y") {
      router.push(pendingRoute);
      return;
    }

    let reply: string;
    let nextRoute: string | null = null;

    if (Object.hasOwn(pages, command)) {
      reply = pages[command].prompt;
      nextRoute = pages[command].route;
    } else if (command === "help" || (pendingRoute && command === "n")) {
      reply = HELP;
    } else if (command === "reset-color") {
      resetColor();
      reply = "Color reset.";
    } else if (command === "keep-color") {
      saveColor();
      reply = "Color saved for 7 days.";
    } else if (pendingRoute) {
      reply = "Please type y or n.";
      nextRoute = pendingRoute;
    } else {
      reply = "Command not found. Type 'help' for options.";
    }

    setPendingRoute(nextRoute);
    setMessages((previous) => [...previous, `> ${raw.trim()}`, reply]);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    runCommand(input);
  };

  const suggestions = pendingRoute ? ["y", "n"] : Object.keys(pages);

  return (
    <section aria-label="Terminal" className="min-w-0">
      <div
        className="border-2 border-accent bg-black p-5 font-mono text-base leading-relaxed"
        onClick={() => {
          // Leave text selections alone so output can be copied.
          if (!window.getSelection()?.toString()) inputRef.current?.focus();
        }}
      >
        <div
          ref={outputRef}
          role="log"
          tabIndex={0}
          aria-label="Terminal output"
          className="h-40 overflow-y-auto"
        >
          {messages.map((message, index) => (
            <p
              key={index}
              className={message.startsWith("> ") ? "text-accent-text" : ""}
            >
              {message}
            </p>
          ))}
        </div>
        <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
          <span aria-hidden="true" className="text-accent-text">
            $
          </span>
          <input
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            aria-label="Terminal command"
            placeholder="Type a command"
            autoCapitalize="none"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            className="w-full bg-transparent caret-accent-text outline-none placeholder:text-muted"
          />
        </form>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-base">
        {suggestions.map((command) => (
          <button
            key={command}
            type="button"
            onClick={() => runCommand(command)}
            className="bg-ringside px-3 py-2 hover:bg-accent hover:text-on-accent"
          >
            {command}
          </button>
        ))}
        <button
          type="button"
          aria-expanded={showColorPicker}
          onClick={() => setShowColorPicker(!showColorPicker)}
          className="flex items-center gap-2 px-3 py-2 font-sans text-muted hover:text-chalk sm:ml-auto"
        >
          <span aria-hidden="true" className="h-4 w-4 bg-accent" />
          {showColorPicker ? "Hide colors" : "Change color"}
        </button>
      </div>

      {showColorPicker && (
        <div className="mt-4 flex flex-wrap items-end gap-6">
          <HexColorPicker color={screenColor} onChange={setScreenColor} />
          <div className="flex flex-col items-start gap-3">
            <button
              type="button"
              className="text-link"
              onClick={() => runCommand("keep-color")}
            >
              Save color
            </button>
            <button
              type="button"
              className="text-link"
              onClick={() => runCommand("reset-color")}
            >
              Reset color
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Terminal;
