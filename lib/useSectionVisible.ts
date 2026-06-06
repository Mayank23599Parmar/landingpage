"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";

/** Scroll-triggered visibility; always true in PDF mode so every section prints. */
export function useSectionVisible(pdfMode?: boolean) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return { ref, visible: pdfMode || inView };
}
