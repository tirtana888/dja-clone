"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  id: string;
  slides: ReactNode[];
  interval?: number;
  indicators?: boolean;
  /** Source renders hidden indicators on the hero slider. */
  hiddenIndicators?: boolean;
  className?: string;
};

type Transition = { to: number; dir: "left" | "right"; phase: 0 | 1 } | null;

const DURATION = 600;

/**
 * Reproduces Bootstrap 3's carousel state machine (item / next / prev / left /
 * right classes) so the original Bootstrap CSS drives the slide animation.
 */
export function Carousel({ id, slides, interval = 5000, indicators, hiddenIndicators, className }: Props) {
  const [active, setActive] = useState(0);
  const [transition, setTransition] = useState<Transition>(null);
  const [paused, setPaused] = useState(false);
  const innerRef = useRef<HTMLDivElement>(null);
  const count = slides.length;

  const go = useCallback(
    (to: number, dir?: "left" | "right") => {
      if (transition || to === active) return;
      const direction = dir ?? (to > active ? "left" : "right");
      setTransition({ to, dir: direction, phase: 0 });
    },
    [active, transition],
  );

  const next = useCallback(() => go((active + 1) % count, "left"), [active, count, go]);
  const prev = useCallback(() => go((active - 1 + count) % count, "right"), [active, count, go]);

  useEffect(() => {
    if (transition?.phase !== 0) return;
    const id = window.requestAnimationFrame(() => {
      void innerRef.current?.offsetWidth;
      setTransition((prev) => (prev && prev.phase === 0 ? { ...prev, phase: 1 } : prev));
    });
    return () => window.cancelAnimationFrame(id);
  }, [transition]);

  useEffect(() => {
    if (transition?.phase !== 1) return;
    const t = window.setTimeout(() => {
      setActive(transition.to);
      setTransition(null);
    }, DURATION);
    return () => window.clearTimeout(t);
  }, [transition]);

  useEffect(() => {
    if (paused || transition || count < 2) return;
    const t = window.setTimeout(next, interval);
    return () => window.clearTimeout(t);
  }, [paused, transition, next, interval, count]);

  const itemClass = (i: number) => {
    if (transition && i === transition.to) {
      const type = transition.dir === "left" ? "next" : "prev";
      return `item ${type}${transition.phase === 1 ? ` ${transition.dir}` : ""}`;
    }
    if (i === active) {
      return `item active${transition?.phase === 1 ? ` ${transition.dir}` : ""}`;
    }
    return "item";
  };

  const current = transition ? transition.to : active;

  return (
    <div
      id={id}
      className={`carousel slide${className ? ` ${className}` : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {indicators && !hiddenIndicators ? (
        <ol className="carousel-indicators">
          {slides.map((_, i) => (
            <li key={i} className={i === current ? "active" : undefined} onClick={() => go(i)} />
          ))}
        </ol>
      ) : null}
      <div className="carousel-inner" role="listbox" ref={innerRef}>
        {slides.map((slide, i) => (
          <div key={i} className={itemClass(i)}>
            {slide}
          </div>
        ))}
      </div>
      {hiddenIndicators ? (
        <ol className="carousel-indicators" style={{ display: "none" }}>
          {slides.map((_, i) => (
            <li key={i} className={i === current ? "active" : undefined} />
          ))}
        </ol>
      ) : null}
      <a
        className="left carousel-control"
        href={`#${id}`}
        role="button"
        onClick={(e) => {
          e.preventDefault();
          prev();
        }}
      >
        <span className="glyphicon glyphicon-chevron-left" aria-hidden="true" />
        <span className="sr-only">Previous</span>
      </a>
      <a
        className="right carousel-control"
        href={`#${id}`}
        role="button"
        onClick={(e) => {
          e.preventDefault();
          next();
        }}
      >
        <span className="glyphicon glyphicon-chevron-right" aria-hidden="true" />
        <span className="sr-only">Next</span>
      </a>
    </div>
  );
}
