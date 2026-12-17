"use client";

import {
  createContext,
  CSSProperties,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import chroma from "chroma-js";
import Cookies from "js-cookie";

export const DEFAULT_COLOR = "#dc2626";
const COLOR_COOKIE = "userToken";

interface ColorContextProps {
  screenColor: string;
  setScreenColor: (color: string) => void;
  saveColor: () => void;
  resetColor: () => void;
}

const ColorContext = createContext<ColorContextProps | undefined>(undefined);

const buildTheme = (accent: string) => {
  const arena = chroma.mix("#0b0b0b", accent, 0.11, "rgb");
  const ringside = chroma.mix("#0b0b0b", accent, 0.22, "rgb");

  // Lighten the accent until it is readable as text on the lightest dark background.
  let accentText = chroma(accent);
  for (let i = 0; i < 20 && chroma.contrast(accentText, ringside) < 4.6; i++) {
    accentText = chroma.mix(accentText, "#ffffff", 0.1, "rgb");
  }

  const onAccent =
    chroma.contrast(accent, "#ffffff") >= chroma.contrast(accent, "#000000")
      ? "#ffffff"
      : "#000000";

  return {
    "--accent": accent,
    "--on-accent": onAccent,
    "--accent-text": accentText.hex(),
    "--arena": arena.hex(),
    "--ringside": ringside.hex(),
  } as CSSProperties;
};

export const ColorProvider = ({ children }: { children: ReactNode }) => {
  const [screenColor, setScreenColor] = useState(DEFAULT_COLOR);

  useEffect(() => {
    const saved = Cookies.get(COLOR_COOKIE);
    if (saved && chroma.valid(saved)) setScreenColor(chroma(saved).hex());
  }, []);

  const saveColor = () =>
    Cookies.set(COLOR_COOKIE, screenColor, { expires: 7, path: "/" });

  const resetColor = () => {
    Cookies.remove(COLOR_COOKIE, { path: "/" });
    setScreenColor(DEFAULT_COLOR);
  };

  return (
    <ColorContext.Provider
      value={{ screenColor, setScreenColor, saveColor, resetColor }}
    >
      <div
        style={buildTheme(screenColor)}
        className="flex min-h-dvh flex-col bg-arena"
      >
        {children}
      </div>
    </ColorContext.Provider>
  );
};

export const useColor = () => {
  const context = useContext(ColorContext);
  if (!context) {
    throw new Error("useColor must be used within a ColorProvider");
  }
  return context;
};
