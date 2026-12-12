"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { HeirloomIcon } from "@/components/Motifs";
import type { ModelKey } from "@/components/models/registry";

// three.js (~600 KB) is only downloaded when a vitrine approaches the viewport.
const Scene = dynamic(() => import("@/components/models/Scene"), {
  ssr: false,
  loading: () => <span className="model-loading">Duke ngarkuar…</span>,
});

export function ModelStage({ name, label }: { name: ModelKey; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false); // mount once, never unmount on scroll
  const [visible, setVisible] = useState(false); // pause rendering when hidden

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const fallback = <HeirloomIcon name={name} className="vitrine-icon" />;

  return (
    <div ref={ref} className="model-stage" role="img" aria-label={`${label} — model 3D që mund ta rrotulloni`}>
      {near ? <Scene name={name} active={visible} fallback={fallback} /> : fallback}
      <span className="model-hint" aria-hidden="true">
        Rrotullo · Zmadho
      </span>
    </div>
  );
}
