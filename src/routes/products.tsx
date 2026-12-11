import { useEffect, useRef, useState, type MouseEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MessageSquareText } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Signup } from "@/components/site/Signup";
import { ProductTiltCard } from "@/components/site/ProductTiltCard";
import { STUDIO_PRODUCTS, type ProductCategory, type StudioProduct } from "@/data/products";
import { useScrollColorReveal } from "@/lib/use-in-view-color";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products | SKYE_LABS" },
      {
        name: "description",
        content: "Apps, websites, and upcoming inventions from SKYE_LABS in New York City.",
      },
      { property: "og:title", content: "Products | SKYE_LABS" },
      {
        property: "og:description",
        content:
          "Explore FrameFlow, ScriptSymphony, Madam Melody, Glide Departures, Wink Blink Bang Mafia, Pitchify, BurnOut Tracking, Lazy Llama Health, BabyBarista, and Ebenezer.",
      },
    ],
  }),
  component: ProductsPage,
});

type FilterValue = "All" | ProductCategory;

const MIN_HOVER_TILT = 5;
const MAX_HOVER_TILT = 16;

function CatalogIndexRow({ item }: { item: StudioProduct }) {
  const { ref, inViewColor } = useScrollColorReveal<HTMLElement>();
  const planeRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const animRef = useRef({
    angle: 0,
    vangle: 0,
    targetAngle: 0,
    lastTime: 0,
  });

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const startLoop = () => {
    if (rafRef.current !== null) return;
    animRef.current.lastTime = performance.now();

    const tick = (now: number) => {
      const state = animRef.current;
      const dt = Math.min(0.05, Math.max(0.001, (now - state.lastTime) / 1000));
      state.lastTime = now;

      const omega = 16;
      const zeta = 0.86;
      const steps = Math.max(1, Math.ceil(dt / (1 / 240)));
      const h = dt / steps;

      for (let i = 0; i < steps; i++) {
        state.vangle +=
          (omega * omega * (state.targetAngle - state.angle) - 2 * zeta * omega * state.vangle) * h;
        state.angle += state.vangle * h;
      }

      const settled =
        Math.abs(state.targetAngle - state.angle) < 0.01 && Math.abs(state.vangle) < 0.01;
      if (settled) {
        state.angle = state.targetAngle;
        state.vangle = 0;
      }

      const angle = Math.max(0, state.angle);
      const t = Math.min(1, angle / MAX_HOVER_TILT);

      const plane = planeRef.current;
      if (plane) {
        if (angle < 0.01) {
          plane.style.transform = "";
        } else {
          plane.style.transform = `perspective(900px) rotateX(${(-angle).toFixed(3)}deg)`;
        }
      }

      const bottomShadow = shadowRef.current;
      if (bottomShadow) {
        if (t < 0.005) {
          bottomShadow.style.opacity = "0";
          bottomShadow.style.height = "0px";
        } else {
          bottomShadow.style.opacity = (t * 0.95).toFixed(3);
          bottomShadow.style.height = `${(18 + t * 54).toFixed(1)}px`;
        }
      }

      if (settled) {
        rafRef.current = null;
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const canTilt = () => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return false;
    return true;
  };

  const handleMouseMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!canTilt()) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.height) return;
    const progress = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    animRef.current.targetAngle = MIN_HOVER_TILT + progress * (MAX_HOVER_TILT - MIN_HOVER_TILT);
    startLoop();
  };

  const handleMouseLeave = () => {
    animRef.current.targetAngle = 0;
    startLoop();
  };

  return (
    <article ref={ref} className="border-t border-hairline">
      <Link
        to="/products/$slug"
        params={{ slug: item.slug }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative block overflow-hidden bg-background transition-colors duration-200 hover:bg-secondary/50"
      >
        <div
          ref={planeRef}
          className="mx-auto grid max-w-[1400px] origin-top items-center gap-6 px-6 py-11 will-change-transform md:grid-cols-12 md:px-10 md:py-14"
        >
          <div className="flex items-center gap-6 md:col-span-3 md:gap-8">
            <p className="w-7 shrink-0 label-mono text-muted-foreground tabular-nums">
              {item.index}
            </p>
            {item.logo && (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center bg-primary p-3 md:h-20 md:w-20 md:p-3.5">
                <img
                  src={item.logo.src}
                  alt={item.logo.alt}
                  className={`studio-ease h-full w-full object-contain transition-all duration-500 ${
                    inViewColor
                      ? "grayscale-0 contrast-100"
                      : "grayscale contrast-125 group-hover:grayscale-0 group-hover:contrast-100"
                  } ${item.logo.blendScreen ? "mix-blend-screen" : ""}`}
                />
              </div>
            )}
          </div>

          <div className="md:col-span-5">
            <div className="flex flex-wrap items-center gap-3 label-mono text-muted-foreground">
              <span>{item.category}</span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  item.status === "Live Beta"
                    ? "border border-ink/45 px-2 py-0.5 font-medium text-foreground"
                    : "text-foreground"
                }
              >
                {item.status === "Live Beta" ? "Live Beta · Open Testing" : item.status}
              </span>
            </div>
            <h3 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              {item.name.toUpperCase()}
            </h3>
            <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{item.tagline}</p>
          </div>

          <div className="flex items-center justify-between gap-6 md:col-span-4 md:justify-end">
            <span className="label-mono text-muted-foreground">{item.platform}</span>
            <span className="inline-flex items-center gap-2 border-b border-ink pb-0.5 label-mono text-foreground">
              <span>Open</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1.5" />
            </span>
          </div>
        </div>

        <div
          ref={shadowRef}
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/14 via-black/5 to-transparent opacity-0"
        />
      </Link>
    </article>
  );
}

function ProductsPage() {
  const [filter, setFilter] = useState<FilterValue>("All");

  const filteredProducts =
    filter === "All" ? STUDIO_PRODUCTS : STUDIO_PRODUCTS.filter((item) => item.category === filter);

  const flagship = STUDIO_PRODUCTS[0];
  const categories = (["All", "Web App", "Website", "Physical Invention"] as const).filter(
    (tab) => tab === "All" || STUDIO_PRODUCTS.some((p) => p.category === tab),
  );

  const countFor = (tab: FilterValue) =>
    tab === "All"
      ? STUDIO_PRODUCTS.length
      : STUDIO_PRODUCTS.filter((p) => p.category === tab).length;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        {/* ── Page Hero & Filter Bar ─────────────────────────────── */}
        <section className="mx-auto max-w-[1400px] px-6 pt-16 pb-12 md:px-10 md:pt-24 md:pb-16">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <p className="label-mono text-muted-foreground">Products / What We Make</p>
              <h1 className="mt-5 max-w-4xl text-5xl leading-[0.94] font-bold tracking-[-0.03em] md:text-7xl">
                APPS & WEB TOOLS
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                SKYE_LABS builds focused software, websites, and future physical tools. Every
                product has its own dedicated page with screenshots, details, and direct testing
                links where live.
              </p>
            </div>

            <Link
              to="/feedback"
              aria-label="Leave product feedback"
              className="group inline-flex shrink-0 items-center gap-4 self-start lg:self-end lg:pb-1"
            >
              <span className="label-mono text-muted-foreground transition-colors duration-200 group-hover:text-foreground">
                Leave Feedback
              </span>
              <span className="studio-ease flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-ink bg-background text-foreground transition-all duration-200 group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-foreground md:h-[72px] md:w-[72px]">
                <MessageSquareText className="h-6 w-6" />
              </span>
            </Link>
          </div>

          <div
            className="mt-12 flex flex-wrap items-center gap-2 border-t border-hairline pt-8"
            role="tablist"
            aria-label="Filter products by category"
          >
            {categories.map((tab) => {
              const active = filter === tab;
              const label =
                tab === "All"
                  ? "All Releases"
                  : tab === "Physical Invention"
                    ? "Physical"
                    : `${tab}s`;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`min-h-[40px] cursor-pointer px-4 py-2 label-mono whitespace-nowrap transition-colors duration-200 ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "border border-hairline bg-transparent text-muted-foreground hover:border-ink hover:text-foreground"
                  }`}
                >
                  {label} ({countFor(tab)})
                </button>
              );
            })}
          </div>
        </section>

        {/* ── Flagship App Spotlight ─────────────────────────────── */}
        {flagship && (filter === "All" || filter === flagship.category) && (
          <section className="border-t border-hairline bg-secondary/40">
            <div className="group/row mx-auto grid max-w-[1400px] items-stretch gap-10 px-6 py-14 md:grid-cols-12 md:gap-12 md:px-10 md:py-20">
              <div className="flex flex-col justify-between md:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3 label-mono text-muted-foreground">
                    <span>Featured Release</span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        flagship.status === "Live Beta"
                          ? "border border-ink/45 px-2 py-0.5 font-medium text-foreground"
                          : "font-medium text-foreground"
                      }
                    >
                      {flagship.status === "Live Beta"
                        ? "Live Beta · Open Testing"
                        : flagship.status}
                    </span>
                  </div>
                  <h2 className="mt-5 text-4xl font-bold tracking-[-0.03em] md:text-5xl">
                    {flagship.name.toUpperCase()}
                  </h2>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground">
                    {flagship.tagline}
                  </p>
                  <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
                    {flagship.problem}
                  </p>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Link
                    to="/products/$slug"
                    params={{ slug: flagship.slug }}
                    className="group studio-ease inline-flex min-h-[44px] items-center gap-3 bg-primary px-6 py-3 label-mono text-primary-foreground transition-opacity duration-200 hover:opacity-85"
                  >
                    <span>Open Product Page</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  {flagship.liveUrl && (
                    <a
                      href={flagship.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 border border-ink px-6 py-3 label-mono text-foreground transition-colors duration-200 hover:bg-primary hover:text-primary-foreground"
                    >
                      <span>{flagship.liveCtaLabel ?? "Launch Web App"}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>

              <Link
                to="/products/$slug"
                params={{ slug: flagship.slug }}
                className="group relative block md:col-span-6"
              >
                <ProductTiltCard product={flagship} variant="flagship" />
              </Link>
            </div>
          </section>
        )}

        {/* ── Full Catalog Index ─────────────────────────────────── */}
        <section className="border-t border-hairline">
          <div className="mx-auto max-w-[1400px] px-6 py-6 md:px-10">
            <p className="label-mono text-muted-foreground">
              Studio Index · {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "Entry" : "Entries"}
            </p>
          </div>

          {filteredProducts.map((item) => (
            <CatalogIndexRow key={item.slug} item={item} />
          ))}
        </section>
      </main>

      <Signup />
      <Footer />
    </div>
  );
}
