import { useEffect, useMemo, useRef, type CSSProperties } from "react";

const STIFFNESS = 180;
const DAMPING = 19;

type SplitTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";

export interface SplitTextProps {
  text: string;
  tag?: SplitTag;
  className?: string;
  hoverEffect?: "none" | "lift";
  liftScale?: number;
  radiusScale?: number;
  textAlign?: CSSProperties["textAlign"];
  color?: string;
}

export function SplitText({
  text,
  tag = "p",
  className = "",
  hoverEffect = "lift",
  liftScale = 0.24,
  radiusScale = 1.15,
  textAlign = "center",
  color,
}: SplitTextProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const charRefs = useRef<Array<HTMLSpanElement | null>>([]);

  // Preserve word boundaries while splitting into individual characters
  const tokens = useMemo(() => {
    const parts = text.split(/(\s+)/);
    let charIndex = 0;
    return parts.map((part, tokenIdx) => {
      if (/^\s+$/.test(part)) {
        return { key: `ws-${tokenIdx}`, isSpace: true as const, value: part, chars: [] };
      }
      const chars = Array.from(part).map((ch) => ({
        char: ch,
        index: charIndex++,
      }));
      return { key: `word-${tokenIdx}`, isSpace: false as const, value: part, chars };
    });
  }, [text]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || hoverEffect !== "lift") return undefined;

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reduceMotion) return undefined;

    const nodes = charRefs.current.filter((n): n is HTMLSpanElement => n !== null);
    if (!nodes.length) return undefined;

    const springs = nodes.map(() => ({ y: 0, v: 0 }));
    let centers: Array<{ x: number; y: number }> | null = null;
    let em = parseFloat(getComputedStyle(el).fontSize) || 16;
    let raf = 0;
    let last = 0;
    const pointer = { x: 0, y: 0, inside: false };

    const measure = () => {
      em = parseFloat(getComputedStyle(el).fontSize) || 16;
      const box = el.getBoundingClientRect();
      centers = nodes.map((node, i) => {
        const rect = node.getBoundingClientRect();
        return {
          x: rect.left + rect.width / 2 - box.left,
          y: rect.top + rect.height / 2 - box.top - (springs[i]?.y ?? 0),
        };
      });
    };

    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(0.032, Math.max(0.001, (now - last) / 1000));
      last = now;

      const spots = pointer.inside ? centers : null;
      const lift = em * liftScale;
      const radius = em * radiusScale;
      let moving = false;

      for (let i = 0; i < nodes.length; i++) {
        const spring = springs[i];
        const spot = spots?.[i];
        let target = 0;

        if (spot) {
          const dx = (spot.x - pointer.x) / radius;
          const dy = (spot.y - pointer.y) / (radius * 1.4);
          target = -lift * Math.exp(-(dx * dx + dy * dy) * 0.5);
        }

        spring.v += (STIFFNESS * (target - spring.y) - DAMPING * spring.v) * dt;
        spring.y += spring.v * dt;

        if (Math.abs(target - spring.y) < 0.02 && Math.abs(spring.v) < 0.05) {
          spring.y = target;
          spring.v = 0;
        } else {
          moving = true;
        }

        nodes[i].style.translate = Math.abs(spring.y) > 0.01 ? `0 ${spring.y.toFixed(2)}px` : "";
      }

      if (moving) {
        raf = requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const locate = (event: PointerEvent) => {
      const box = el.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    };

    const onEnter = (event: PointerEvent) => {
      locate(event);
      pointer.inside = true;
      measure();
      wake();
    };

    const onMove = (event: PointerEvent) => {
      locate(event);
      pointer.inside = true;
      if (!centers) measure();
      wake();
    };

    const onLeave = () => {
      pointer.inside = false;
      wake();
    };

    const onResize = () => {
      centers = null;
    };

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      nodes.forEach((node) => {
        node.style.translate = "";
      });
    };
  }, [text, hoverEffect, liftScale, radiusScale]);

  const Tag = tag;

  return (
    <Tag
      ref={(node) => {
        containerRef.current = node;
      }}
      className={className}
      style={{ textAlign, color }}
      aria-label={text}
    >
      {tokens.map((token) =>
        token.isSpace ? (
          <span key={token.key} aria-hidden="true">
            {token.value}
          </span>
        ) : (
          <span key={token.key} className="inline-block whitespace-nowrap" aria-hidden="true">
            {token.chars.map(({ char, index }) => (
              <span
                key={index}
                ref={(node) => {
                  charRefs.current[index] = node;
                }}
                className="inline-block will-change-transform"
              >
                {char}
              </span>
            ))}
          </span>
        ),
      )}
    </Tag>
  );
}

export default SplitText;
