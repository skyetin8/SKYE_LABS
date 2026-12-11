import { useEffect, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { STUDIO_PRODUCTS } from "@/data/products";
import { Signup } from "@/components/site/Signup";
import { Footer } from "@/components/site/Footer";
import { GridDistortion } from "@/components/site/GridDistortion";
import { MetallicPaint } from "@/components/site/MetallicPaint";
import { ProductTiltCard } from "@/components/site/ProductTiltCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SKYE_LABS | Invention Studio, NYC" },
      {
        name: "description",
        content:
          "An independent New York City invention studio creating original products that resolve real-life friction. Intelligent Design · Urban Mission · Limitless Impact.",
      },
      { property: "og:title", content: "SKYE_LABS | Never Impossible" },
      {
        property: "og:description",
        content:
          "An independent New York City invention studio creating original products that resolve real-life friction.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const featuredProducts = STUDIO_PRODUCTS.filter((p) => p.featured).sort(
    (a, b) => (a.homepagePriority ?? 99) - (b.homepagePriority ?? 99),
  );
  const flagship = featuredProducts[0] ?? STUDIO_PRODUCTS[0];
  const showcaseRows = featuredProducts.slice(0, 4);
  const gridProducts = featuredProducts.slice(4);

  const statementPanelRef = useRef<HTMLElement | null>(null);
  const statementContentRef = useRef<HTMLDivElement | null>(null);
  const statementImageRef = useRef<HTMLDivElement | null>(null);
  const productsSheetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const panel = statementPanelRef.current;
      const content = statementContentRef.current;
      const image = statementImageRef.current;
      const sheet = productsSheetRef.current;
      if (!panel || !content || !image || !sheet) return;

      if (window.innerWidth < 768) {
        content.style.transform = "";
        content.style.opacity = "";
        image.style.transform = "";
        image.style.opacity = "";
        return;
      }

      const vh = window.innerHeight || 1;
      const panelRect = panel.getBoundingClientRect();
      const sheetRect = sheet.getBoundingClientRect();
      const panelHeight = Math.max(panelRect.height, 1);

      // Phase 1: entering from underneath the dark hero (1 -> 0)
      const enterT = Math.min(1, Math.max(0, panelRect.top / vh));
      // Phase 2: being smoothly covered by the rising Featured Products sheet (0 -> 1)
      const coverT = Math.min(1, Math.max(0, 1 - sheetRect.top / panelHeight));

      const contentY = -enterT * 52 + coverT * 34;
      const contentScale = 1 - coverT * 0.025;
      const contentOpacity = 1 - coverT * 0.55;

      const imageY = -enterT * 92 + coverT * 58;
      const imageScale = 1.14 - coverT * 0.04;
      const imageOpacity = 1 - coverT * 0.35;

      content.style.transform = `translate3d(0, ${contentY.toFixed(2)}px, 0) scale(${contentScale.toFixed(4)})`;
      content.style.opacity = contentOpacity.toFixed(3);
      image.style.transform = `translate3d(0, ${imageY.toFixed(2)}px, 0) scale(${imageScale.toFixed(4)})`;
      image.style.opacity = imageOpacity.toFixed(3);
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* ── Above-the-fold Dark Hero ───────────────────────────── */}
      <section
        className="dark relative z-20 flex min-h-screen flex-col overflow-hidden bg-background text-foreground shadow-[0_24px_64px_rgba(0,0,0,0.28)]"
        style={{ ["--hairline" as string]: "oklch(1 0 0 / 13%)" }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 z-0 h-[72vh] w-[70vw] max-w-[820px] md:h-[82vh] md:w-[60vw] md:max-w-[900px]"
          style={{
            maskImage:
              "radial-gradient(ellipse 115% 105% at 100% 0%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.75) 32%, rgba(0,0,0,0.4) 58%, rgba(0,0,0,0.12) 80%, rgba(0,0,0,0) 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 115% 105% at 100% 0%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.75) 32%, rgba(0,0,0,0.4) 58%, rgba(0,0,0,0.12) 80%, rgba(0,0,0,0) 100%)",
          }}
        >
          <GridDistortion
            imageSrc="/hero-poster.jpg"
            videoSrc="/hero.mp4"
            grid={15}
            radius={0.18}
            strength={0.15}
            relaxation={0.96}
            mode="drag"
            softness={0}
            chroma={0}
            idle={0.3}
            clickRipple={true}
            intro={true}
            className="opacity-85"
          />
        </div>

        <div
          aria-hidden="true"
          className="studio-grain pointer-events-none absolute inset-0 z-0 opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-between px-6 py-10 md:px-10 md:py-12">
          <div className="flex items-center justify-between gap-4">
            <p className="label-mono text-muted-foreground">New York City</p>
            <p className="label-mono font-bold text-white">Est. 2026</p>
          </div>

          <div className="flex flex-1 flex-col justify-center py-10 md:py-12">
            <h1 className="text-[13vw] leading-[0.88] font-bold tracking-[-0.04em] text-white sm:text-[11vw] md:text-[8.75vw]">
              SKYE_LABS
            </h1>
            <p className="mt-5 text-lg font-medium tracking-[0.22em] text-white/90 uppercase sm:text-xl md:mt-6 md:text-2xl">
              Never Impossible
            </p>
          </div>

          <div className="pb-8 md:pb-10">
            <div className="flex flex-wrap items-center gap-3.5 md:gap-4">
              <a
                href="#featured-products"
                className="group studio-ease inline-flex min-h-[44px] items-center gap-2.5 bg-white px-5 py-3 label-mono font-medium text-black transition-all duration-200 hover:bg-white/85"
              >
                <span>Explore Featured Products</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              {flagship && (
                <Link
                  to="/products/$slug"
                  params={{ slug: flagship.slug }}
                  className="group studio-ease inline-flex min-h-[44px] items-center gap-2.5 border border-white/35 px-5 py-3 label-mono font-medium text-white transition-colors duration-200 hover:border-white hover:bg-white/10"
                >
                  <span>Explore {flagship.name}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              )}
            </div>
          </div>

          <nav
            className="grid grid-cols-1 border-t border-hairline sm:grid-cols-3"
            aria-label="Primary studio sections"
          >
            {[
              { to: "/vision" as const, label: "Vision", note: "Where we are going" },
              { to: "/products" as const, label: "Products", note: "What we make" },
              { to: "/join-us" as const, label: "Join Us", note: "How to participate" },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group studio-ease flex items-center justify-between border-b border-hairline px-1 py-7 transition-colors duration-200 hover:bg-secondary/70 sm:border-r sm:border-b-0 sm:px-6 sm:last:border-r-0"
              >
                <span>
                  <span className="block text-2xl font-bold tracking-tight text-white md:text-3xl">
                    {item.label.toUpperCase()}
                  </span>
                  <span className="mt-2 block label-mono text-muted-foreground">{item.note}</span>
                </span>
                <ArrowRight className="h-5 w-5 text-white transition-transform duration-200 group-hover:translate-x-1.5" />
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <main className="relative flex-1 bg-background text-foreground">
        {/* ── Recessed Studio Statement Panel (parallax beneath Hero & Products) ── */}
        <section
          ref={statementPanelRef}
          className="relative z-10 overflow-hidden bg-background md:sticky md:top-0"
        >
          <div
            ref={statementImageRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 will-change-transform"
          >
            <img
              src="/assets/aistudio/plasmanica-generator-1nTvDzQpSHY-unsplash_161803a9.jpg"
              alt=""
              draggable={false}
              className="h-full w-full object-cover object-center opacity-[0.15] grayscale select-none"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 78% 72% at 50% 48%, transparent 0%, color-mix(in oklch, var(--color-background) 78%, transparent) 58%, var(--color-background) 92%)",
              }}
            />
          </div>

          <div
            ref={statementContentRef}
            className="relative z-10 mx-auto max-w-[1400px] px-6 py-20 will-change-transform md:px-10 md:py-28 lg:py-32"
          >
            <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
              <div
                aria-label="SKYE_LABS brand emblem"
                className="h-[208px] w-[222px] shrink-0 sm:h-[240px] sm:w-[256px] md:h-[276px] md:w-[294px]"
              >
                <MetallicPaint
                  imageSrc="/assets/aistudio/skye_labs-2026logo_e3bd3a18.svg"
                  softness={0.37}
                  edgeBend={0.27}
                  scale={0.82}
                  mouseTilt={0.65}
                  lightMode={true}
                />
              </div>

              <div className="-mt-3 flex flex-col items-center md:-mt-5">
                <p className="label-mono text-muted-foreground">Invention Studio · New York City</p>
                <p className="mt-5 text-2xl leading-[1.18] font-semibold tracking-[-0.025em] text-foreground sm:text-3xl md:text-4xl lg:text-[2.65rem]">
                  Skye_Labs is a solutions-focused invention studio in New York City. We build
                  self-sustaining systems that resolve real-life friction.
                </p>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                  Explore our featured products below and discover our community-driven vision.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Rising Foreground Sheet: Featured Products & Architecture ── */}
        <div
          ref={productsSheetRef}
          className="relative z-20 bg-background shadow-[0_-28px_72px_-18px_rgba(0,0,0,0.09)]"
        >
          {/* ── Featured Products Showcase ─────────────────────────── */}
          <section
            id="featured-products"
            className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28"
          >
            <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
              <div>
                <p className="label-mono text-muted-foreground">Featured Products</p>
                <h2 className="mt-4 text-4xl leading-none font-bold tracking-[-0.03em] md:text-6xl">
                  WHAT WE ARE BUILDING NOW
                </h2>
              </div>
              <Link
                to="/products"
                className="group inline-flex items-center gap-2 border-b border-ink pb-1 label-mono whitespace-nowrap transition-opacity hover:opacity-70"
              >
                <span>All Products ({STUDIO_PRODUCTS.length})</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            {showcaseRows.map((product, idx) => {
              const flipLayout = idx % 2 === 1;
              return (
                <div
                  key={product.slug}
                  className="group/row grid items-stretch gap-10 border-b border-hairline py-14 md:grid-cols-12 md:gap-12 md:py-20"
                >
                  <div
                    className={`flex flex-col justify-between md:col-span-6 ${
                      flipLayout ? "md:order-2" : "md:order-1"
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-3 label-mono text-muted-foreground">
                        <span className="tabular-nums">{product.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.category}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            product.status === "Live Beta"
                              ? "border border-ink/45 px-2 py-0.5 font-medium text-foreground"
                              : "font-medium text-foreground"
                          }
                        >
                          {product.status === "Live Beta"
                            ? "Live Beta · Open Testing"
                            : product.status}
                        </span>
                      </div>

                      <h3 className="mt-6 text-4xl leading-[0.98] font-bold tracking-[-0.03em] md:text-5xl">
                        {product.name.toUpperCase()}
                      </h3>
                      <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground">
                        {product.tagline}
                      </p>
                      <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
                        {product.summary}
                      </p>
                    </div>

                    <div className="mt-10 flex flex-wrap items-center gap-4">
                      <Link
                        to="/products/$slug"
                        params={{ slug: product.slug }}
                        className="group studio-ease inline-flex min-h-[44px] items-center gap-3 bg-primary px-6 py-3 label-mono text-primary-foreground transition-opacity duration-200 hover:opacity-85"
                      >
                        <span>Open Product Page</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                      {product.liveUrl && (
                        <a
                          href={product.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex min-h-[44px] items-center gap-2 border border-ink px-6 py-3 label-mono text-foreground transition-colors duration-200 hover:bg-primary hover:text-primary-foreground"
                        >
                          <span>{product.liveCtaLabel ?? "Test Web App"}</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <Link
                    to="/products/$slug"
                    params={{ slug: product.slug }}
                    className={`group relative block md:col-span-6 ${
                      flipLayout ? "md:order-1" : "md:order-2"
                    }`}
                  >
                    <ProductTiltCard product={product} variant="flagship" />
                  </Link>
                </div>
              );
            })}

            {gridProducts.length > 0 && (
              <div className="grid gap-12 pt-14 md:grid-cols-2">
                {gridProducts.map((product) => (
                  <Link
                    key={product.slug}
                    to="/products/$slug"
                    params={{ slug: product.slug }}
                    className="group block border-b border-hairline pb-10 transition-colors duration-200"
                  >
                    <ProductTiltCard product={product} variant="grid" />

                    <div className="mt-6 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3 label-mono text-muted-foreground">
                        <span className="tabular-nums">{product.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.category}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            product.status === "Live Beta"
                              ? "border border-ink/45 px-2 py-0.5 font-medium text-foreground"
                              : ""
                          }
                        >
                          {product.status === "Live Beta"
                            ? "Live Beta · Open Testing"
                            : product.status}
                        </span>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-foreground transition-transform duration-200 group-hover:translate-x-1.5" />
                    </div>

                    <h3 className="mt-4 text-2xl font-bold tracking-tight md:text-3xl">
                      {product.name.toUpperCase()}
                    </h3>
                    <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">
                      {product.tagline}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </section>

          {/* ── Studio Architecture: Now → Next → Long-Term ────────── */}
          <section className="border-t border-hairline bg-secondary/45">
            <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-24">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <p className="label-mono text-muted-foreground">Studio Architecture</p>
                  <h2 className="mt-4 max-w-2xl text-3xl leading-tight font-bold tracking-tight md:text-4xl">
                    Digital apps and web tools today. Physical inventions and community initiatives
                    next.
                  </h2>
                </div>
                <Link
                  to="/vision"
                  className="group inline-flex items-center gap-2 border-b border-ink pb-1 label-mono whitespace-nowrap transition-opacity hover:opacity-70"
                >
                  <span>Read the Vision</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>

              <div className="mt-14 grid gap-10 md:grid-cols-3">
                {[
                  {
                    step: "01",
                    horizon: "Now · Software & Web",
                    title: "Apps & Web Platforms",
                    body: "Designing and shipping focused digital tools like FrameFlow, ScriptSymphony, BabyBarista, Pitchify, and Ebenezer, open for browser use and testing.",
                  },
                  {
                    step: "02",
                    horizon: "Next · Objects",
                    title: "Physical Inventions",
                    body: "Expanding into tactile, everyday physical objects engineered with honest materials and brought directly to customers.",
                  },
                  {
                    step: "03",
                    horizon: "Long-Term · Community",
                    title: "Community & Institutional Initiatives",
                    body: "Channeling product growth into long-term community support, housing stability, and church-connected initiatives.",
                  },
                ].map((pillar) => (
                  <div key={pillar.step} className="border-t border-ink/25 pt-6">
                    <div className="flex items-center gap-3 label-mono text-muted-foreground">
                      <span className="tabular-nums">{pillar.step}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pillar.horizon}</span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold tracking-tight md:text-2xl">
                      {pillar.title.toUpperCase()}
                    </h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{pillar.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>

      <div className="relative z-20 bg-background">
        <Signup showEmblem />
        <Footer />
      </div>
    </div>
  );
}
