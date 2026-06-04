"use client";

import { useCallback } from "react";

export function useSmoothScroll(offset = 80) {
  const scrollTo = useCallback(
    (href: string) => {
      const id = href.replace("#", "");
      const element = document.getElementById(id);
      if (!element) return;

      const top = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    },
    [offset]
  );

  return scrollTo;
}
