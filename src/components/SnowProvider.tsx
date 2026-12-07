"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
} from "react";

const STORAGE_KEY = "benjie-code-camp-snow";
const SNOW_EVENT = "benjie-snow-change";

function getClientSnowSnapshot(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "false") return false;
    if (saved === "true") return true;
  } catch {
    // Ignore storage access errors
  }
  return true;
}

function getServerSnowSnapshot(): boolean {
  return true;
}

function subscribeSnow(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(SNOW_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(SNOW_EVENT, callback);
  };
}

interface SnowContextValue {
  snowEnabled: boolean;
  toggleSnow: () => void;
}

const SnowContext = createContext<SnowContextValue>({
  snowEnabled: true,
  toggleSnow: () => {},
});

export function SnowProvider({ children }: { children: React.ReactNode }) {
  const snowEnabled = useSyncExternalStore(
    subscribeSnow,
    getClientSnowSnapshot,
    getServerSnowSnapshot
  );

  const toggleSnow = useCallback(() => {
    const next = !getClientSnowSnapshot();
    try {
      window.localStorage.setItem(STORAGE_KEY, String(next));
    } catch {
      // Ignore storage access errors
    }
    window.dispatchEvent(new Event(SNOW_EVENT));
  }, []);

  return (
    <SnowContext.Provider value={{ snowEnabled, toggleSnow }}>
      {children}
    </SnowContext.Provider>
  );
}

export function useSnow() {
  return useContext(SnowContext);
}
