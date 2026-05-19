"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";

type Ctx = {
  activeId: string | null;
  register: (id: string, el: HTMLElement | null) => () => void;
};

const ProgressCtx = createContext<Ctx | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const elementsRef = useRef<Map<string, HTMLElement>>(new Map());

  const ensureObserver = useCallback(() => {
    if (observerRef.current || typeof window === "undefined") return;
    observerRef.current = new IntersectionObserver(
      (entries) => {
        // Choose the entry closest to the upper third of the viewport.
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length === 0) return;
        visible.sort(
          (a, b) =>
            Math.abs(a.boundingClientRect.top - window.innerHeight * 0.33) -
            Math.abs(b.boundingClientRect.top - window.innerHeight * 0.33),
        );
        const id = visible[0]?.target.getAttribute("data-section-id");
        if (id) setActiveId(id);
      },
      {
        // Trigger zone weighted to the top half of the viewport.
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );
  }, []);

  const register = useCallback(
    (id: string, el: HTMLElement | null) => {
      if (!el) return () => undefined;
      ensureObserver();
      elementsRef.current.set(id, el);
      observerRef.current?.observe(el);
      return () => {
        observerRef.current?.unobserve(el);
        elementsRef.current.delete(id);
      };
    },
    [ensureObserver],
  );

  const value = useMemo(() => ({ activeId, register }), [activeId, register]);

  return <ProgressCtx.Provider value={value}>{children}</ProgressCtx.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressCtx);
  if (!ctx) {
    throw new Error("useProgress must be used inside <ProgressProvider>");
  }
  return ctx;
}
