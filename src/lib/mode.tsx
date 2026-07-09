"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type ProfileMode = "learner" | "business";

type ModeContextValue = {
  mode: ProfileMode;
  setMode: (mode: ProfileMode) => void;
  toggleMode: () => void;
};

const ModeContext = createContext<ModeContextValue | null>(null);
const STORAGE_KEY = "ash-profile-mode";
const MODE_EVENT = "ash-mode-change";

function isMode(value: string | null): value is ProfileMode {
  return value === "learner" || value === "business";
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(MODE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(MODE_EVENT, onStoreChange);
  };
}

function getSnapshot(): ProfileMode {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return isMode(saved) ? saved : "learner";
}

function getServerSnapshot(): ProfileMode {
  return "learner";
}

export function ModeProvider({ children }: { children: ReactNode }) {
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setMode = useCallback((next: ProfileMode) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    window.dispatchEvent(new Event(MODE_EVENT));
  }, []);

  const toggleMode = useCallback(() => {
    setMode(mode === "learner" ? "business" : "learner");
  }, [mode, setMode]);

  return (
    <ModeContext.Provider value={{ mode, setMode, toggleMode }}>
      {children}
    </ModeContext.Provider>
  );
}

export function useMode() {
  const ctx = useContext(ModeContext);
  if (!ctx) {
    throw new Error("useMode must be used within ModeProvider");
  }
  return ctx;
}
