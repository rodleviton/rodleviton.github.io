"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/**
 * The live token set. These are the real custom properties the site renders
 * from, lifted into state so anything on the page can move them.
 */
export interface Tokens {
  /** Accent hue in oklch degrees. */
  accentHue: number;
  /** Accent chroma. */
  accentChroma: number;
  /** Multiplier on the spacing scale. */
  density: number;
  /** Corner radius in rem. */
  radius: number;
}

export const DEFAULT_TOKENS: Tokens = {
  accentHue: 6.85,
  accentChroma: 0.2037,
  density: 1,
  radius: 0.625,
};

interface TokenContextValue {
  tokens: Tokens;
  set: (patch: Partial<Tokens>) => void;
  reset: () => void;
  /** True once the visitor has moved anything, so the page can admit it. */
  isDirty: boolean;
}

const TokenContext = createContext<TokenContextValue | null>(null);

export function useTokens() {
  const context = useContext(TokenContext);
  if (!context) {
    throw new Error("useTokens must be used inside TokenProvider");
  }
  return context;
}

export function TokenProvider({ children }: { children: ReactNode }) {
  const [tokens, setTokens] = useState<Tokens>(DEFAULT_TOKENS);

  const set = useCallback((patch: Partial<Tokens>) => {
    setTokens((current) => ({ ...current, ...patch }));
  }, []);

  const reset = useCallback(() => setTokens(DEFAULT_TOKENS), []);

  // Write straight onto the document so every rule that reads these tokens
  // moves at once, including ones nothing on this page knows about.
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty(
      "--accent",
      `oklch(0.6635 ${tokens.accentChroma} ${tokens.accentHue})`
    );
    root.style.setProperty(
      "--accent-foreground",
      `oklch(0.6635 ${tokens.accentChroma} ${tokens.accentHue})`
    );
    root.style.setProperty("--radius", `${tokens.radius}rem`);
    root.style.setProperty("--density", String(tokens.density));
  }, [tokens]);

  const isDirty = useMemo(
    () =>
      (Object.keys(DEFAULT_TOKENS) as (keyof Tokens)[]).some(
        (key) => tokens[key] !== DEFAULT_TOKENS[key]
      ),
    [tokens]
  );

  const value = useMemo(
    () => ({ tokens, set, reset, isDirty }),
    [tokens, set, reset, isDirty]
  );

  return (
    <TokenContext.Provider value={value}>{children}</TokenContext.Provider>
  );
}
