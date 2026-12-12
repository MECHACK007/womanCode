"use client";

import { useEffect, useRef, useState } from "react";

const fmt = (n: number) => n.toLocaleString("fr-FR");

// Chiffre qui défile de 0 à sa valeur quand il apparaît à l'écran
// (et seulement une fois l'écran de chargement effacé).
// Le HTML du serveur contient la vraie valeur : lisible sans JavaScript et par Google.
// Les lecteurs d'écran lisent toujours la valeur finale, jamais le défilement.
export default function AnimatedNumber({
  value,
  suffix = "",
  duration = 2200,
  className = "",
}: {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let started = false;
    let visible = false;
    const html = document.documentElement;

    const start = () => {
      if (started || !visible || !html.hasAttribute("data-loaded")) return;
      started = true;
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / duration);
        const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p); // easeOutExpo
        setShown(Math.round(value * eased));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    // Remise à zéro dans une frame, pour partir de 0 une fois visible.
    raf = requestAnimationFrame(() => setShown(0));

    const io = new IntersectionObserver(
      ([entry]) => {
        // Visible, ou déjà dépassé vers le haut (défilement rapide) : on lance.
        visible = !!entry && (entry.isIntersecting || entry.boundingClientRect.top < 0);
        start();
      },
      { threshold: 0, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    const mo = new MutationObserver(start);
    mo.observe(html, { attributes: true, attributeFilter: ["data-loaded"] });

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      <span aria-hidden="true">
        {fmt(shown)}
        {suffix}
      </span>
      <span className="sr-only">
        {fmt(value)}
        {suffix}
      </span>
    </span>
  );
}
