"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type TocItem = { id: string; title: string };

const TocContext = createContext<{
  toc: TocItem[];
  setToc: (items: TocItem[]) => void;
} | null>(null);

export function TocProvider({ children }: { children: ReactNode }) {
  const [toc, setToc] = useState<TocItem[]>([]);
  return <TocContext.Provider value={{ toc, setToc }}>{children}</TocContext.Provider>;
}

function useTocContext() {
  const ctx = useContext(TocContext);
  if (!ctx) throw new Error("useTocContext must be used within TocProvider");
  return ctx;
}

export function useToc() {
  return useTocContext().toc;
}

export function useRegisterToc(items: TocItem[]) {
  const { setToc } = useTocContext();
  const key = items.map((i) => `${i.id}:${i.title}`).join("|");
  useEffect(() => {
    setToc(items);
    return () => setToc([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}
