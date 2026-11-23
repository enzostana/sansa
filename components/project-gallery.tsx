"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Children, type ReactNode, useRef, useState } from "react";

export function ProjectGallery({ children, label = "Fotos do projeto" }: { children: ReactNode; label?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const count = Children.count(children);

  function goTo(index: number) {
    const viewport = track.current;
    if (!viewport) return;
    const target = Math.min(count - 1, Math.max(0, index));
    viewport.scrollTo({ left: target * viewport.clientWidth });
  }

  return (
    <section className="project-gallery" aria-label={label}>
      <div
        className="gallery-track"
        ref={track}
        tabIndex={0}
        role="group"
        aria-label={`${label}. Use as setas para navegar.`}
        onScroll={({ currentTarget }) => {
          if (currentTarget.clientWidth) {
            setCurrent(Math.round(currentTarget.scrollLeft / currentTarget.clientWidth));
          }
        }}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          const target = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: count - 1 }[event.key];
          if (target === undefined) return;
          event.preventDefault();
          goTo(target);
        }}
      >
        {Children.map(children, (child) => <div className="gallery-slide">{child}</div>)}
      </div>
      <div className="gallery-controls">
        <p role="status">Foto {current + 1} de {count}</p>
        <div>
          <button type="button" aria-label="Foto anterior" disabled={current === 0} onClick={() => goTo(current - 1)}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Próxima foto" disabled={current === count - 1} onClick={() => goTo(current + 1)}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
