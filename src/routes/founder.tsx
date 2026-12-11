import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Signup } from "@/components/site/Signup";

export const Route = createFileRoute("/founder")({
  head: () => ({
    meta: [
      { title: "TIANNA_SKYE | Founder, SKYE_LABS" },
      {
        name: "description",
        content:
          "Meet Tianna Skye, founder of SKYE_LABS in New York City. Creating inviting digital tools like FrameFlow, ScriptSymphony, and Ebenezer while building toward cities that nourish the people in them.",
      },
      { property: "og:title", content: "TIANNA_SKYE | Founder, SKYE_LABS" },
      {
        property: "og:description",
        content:
          "Meet Tianna Skye, founder of SKYE_LABS, an independent invention studio in New York City.",
      },
    ],
  }),
  component: FounderPage,
});

const workPillars = [
  {
    code: "01",
    title: "Joy Through the Process",
    detail:
      "Drawing from her training in dramatic writing at NYU Tisch, short films, off-Broadway directing, and public media networks, she is building ScriptSymphony and FrameFlow to redesign the feel of creative work with a lower barrier to entry.",
  },
  {
    code: "02",
    title: "Developing Daily Rhythms",
    detail:
      "Creating tools like Ebenezer, Glide Departures, Pitchify, and BabyBarista around real everyday moments: slowing down with scripture, staying connected to loved ones in the air, practicing music, and mastering daily routines.",
  },
  {
    code: "03",
    title: "Nourishing Our Cities",
    detail:
      "Rooted in her urban design and architecture studies and love for New York City, she launched SKYE_LABS to work toward human-centered cities, infrastructure-level connection, and a physical space bringing mentorship and resources to marginalized builders.",
  },
];

const featuredCreations = [
  {
    slug: "script-symphony",
    name: "ScriptSymphony",
    note: "A warm writing space built so creators can explore stories freely, without industry pressure.",
  },
  {
    slug: "ebenezer",
    name: "Ebenezer",
    note: "A quiet daily verse journal dedicated to slowing down, remembering, and seeking God.",
  },
  {
    slug: "frameflow",
    name: "FrameFlow",
    note: "A live browser workspace helping filmmakers and creators bring stories together with ease.",
  },
];

const FOUNDER_EMAIL = "tianna.skye.studio@gmail.com";

function FounderPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(FOUNDER_EMAIL);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = FOUNDER_EMAIL;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  }

  return (
    <div className="dark flex min-h-screen flex-col bg-background text-foreground">
      <Header theme="dark" />

      <main className="flex-1 overflow-x-clip">
        {/* ── Atmospheric Dark Hero with Crisp Sliver Between Name & Photo ── */}
        <section className="relative mx-auto max-w-[1200px] px-6 pt-12 pb-24 md:px-10 md:pt-16 md:pb-36">
          <Link
            to="/problem"
            className="group inline-flex items-center gap-2 label-mono text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>Back to The Problem</span>
          </Link>

          <div className="relative mt-10 flex flex-col gap-10 md:flex-row md:items-center md:gap-6 lg:gap-8 xl:gap-9">
            {/* Title + Intro Column */}
            <div className="relative z-20 md:shrink-0 md:py-6">
              <p className="label-mono text-foreground/65">Founder · New York City</p>
              <h1 className="mt-4 text-5xl leading-[0.9] font-bold tracking-[-0.04em] whitespace-nowrap text-foreground sm:text-6xl md:text-[3.25rem] lg:text-[4.45rem] xl:text-[5.15rem]">
                TIANNA_SKYE
              </h1>
              <p className="mt-4 label-mono text-foreground/60">
                Founder, SKYE_LABS · Tianna Skye Gonzales
              </p>

              <p className="mt-9 max-w-[26rem] text-lg leading-relaxed text-foreground/85 md:text-xl md:leading-relaxed">
                Building thoughtful products that bring clarity and connection to everyday life.
                Working to design cities that nourish the people who live and create in them.
              </p>

              <dl className="mt-12 flex flex-wrap gap-x-9 gap-y-5">
                {[
                  { label: "Title", value: "Founder" },
                  { label: "Studio", value: "SKYE_LABS" },
                  { label: "Based In", value: "New York City" },
                  { label: "Est.", value: "2026" },
                ].map((item) => (
                  <div key={item.label}>
                    <dt className="label-mono text-muted-foreground">{item.label}</dt>
                    <dd className="mt-1.5 text-sm font-semibold tracking-tight text-foreground md:text-base">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Lifted, Warm-Lit Portrait Column */}
            <div className="relative z-10 min-w-0 flex-1">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-10 -z-10 bg-[radial-gradient(ellipse_at_55%_45%,rgba(222,184,135,0.16),transparent_68%)]"
              />
              <div className="group overflow-hidden">
                <img
                  src="/assets/aistudio/DSCF6615_3809b3c8.JPG"
                  alt="Tianna Skye, founder of SKYE_LABS"
                  draggable={false}
                  className="block h-auto w-full brightness-[1.18] contrast-[1.04] saturate-[1.14] transition-transform duration-700 ease-out select-none group-hover:scale-[1.015]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── 01 / Tianna's Story — Left Story Over Flatiron + Right Offset Why SKYE_LABS ─ */}
        <section className="mx-auto max-w-[1160px] px-6 py-24 md:px-10 md:py-36">
          <p className="label-mono text-muted-foreground">01 / The Story</p>
          <h2 className="mt-4 text-3xl leading-tight font-bold tracking-tight md:text-5xl">
            TIANNA'S STORY
          </h2>

          {/* Left side: Origin & experience layered over the Flatiron photo */}
          <div className="relative mt-10">
            <div
              aria-hidden="true"
              className="pointer-events-none relative mx-auto mb-10 max-w-[540px] overflow-hidden md:absolute md:top-4 md:right-0 md:mb-0 md:w-[52%] md:max-w-[560px]"
            >
              <img
                src="/assets/aistudio/dark-narrative-tWY9AZ63iVY-unsplash_d9a5130e.jpg"
                alt=""
                draggable={false}
                className="block aspect-[3/2] w-full object-cover object-center opacity-[0.42] brightness-[1.28] contrast-[0.94] select-none"
              />
            </div>

            <div className="relative z-10 max-w-2xl space-y-7 text-lg leading-relaxed text-foreground/80 md:pt-4 md:pb-10 md:text-xl md:leading-relaxed">
              <p className="text-foreground">
                Founder Tianna Skye created SKYE_LABS in 2026 in New York City. The studio grew out
                of years of noticing everyday problems with little meaningful progress, from chronic
                online disconnection to housing insecurity. An NYU alum, she studied dramatic
                writing at NYU Tisch alongside a dual focus in urban design and architecture,
                bringing storytelling and spatial thinking together in everything she builds.
              </p>
              <p>
                Mentored by industry professionals from a young age, she attended The Cinema School
                in partnership with the Ghetto Film School and took part in Disney Dreamers Academy,
                connecting early on with an inspiring network of people. She went on to create
                numerous short works and films, train in and direct off-Broadway short plays, and
                work with public media networks.
              </p>
              <p>
                Through the Drama League, she was mentored under the late Nilan Johnson, whose
                guidance left a lasting impression on her craft. Together, those years provoked a
                spirit of creative resilience and a conviction that visions are never truly as
                impossible as they may first impress.
              </p>
            </div>
          </div>

          {/* Right side offset: WHY SKYE_LABS? with silent looping NYC skyline video set lower behind */}
          <div className="relative mt-20 md:mt-28">
            <div
              aria-hidden="true"
              className="pointer-events-none relative mx-auto mb-10 max-w-[580px] overflow-hidden md:absolute md:bottom-0 md:left-0 md:mb-0 md:w-[56%] md:max-w-[620px]"
            >
              <video
                src="/assets/aistudio/nyc-skyline-loop.mp4?v=3"
                autoPlay
                loop
                muted
                playsInline
                disablePictureInPicture
                preload="auto"
                className="block aspect-[16/9] w-full object-cover object-center opacity-[0.72] brightness-[1.16] contrast-[1.05] select-none"
              />
            </div>

            <div className="relative z-10 md:ml-auto md:max-w-2xl md:pt-2 md:pb-12">
              <h3 className="text-2xl font-bold tracking-tight text-foreground drop-shadow-[0_2px_16px_rgba(0,0,0,0.85)] md:text-3xl">
                WHY SKYE_LABS?
              </h3>
              <div className="mt-7 space-y-7 text-lg leading-relaxed text-foreground/85 drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)] md:text-xl md:leading-relaxed">
                <p>
                  Having spent countless hours inside script documents herself, Tianna is building
                  ScriptSymphony to redesign the feel of the writing process. It offers a
                  low-pressure doorway and a lower barrier to entry so new writers and creatives
                  feel motivated to write. She is also actively building Glide Departures to make
                  flying more accessible and understandable, helping frequent flyers and loved ones
                  stay connected while in the air.
                </p>
                <p>
                  Tianna deeply loves New York City and watching how people come alive inside
                  well-designed places. She endeavors to shape human-centered cities built around
                  connection first, pushing for thoughtful changes at the infrastructure and policy
                  level for the next generation rather than repeating the disconnected patterns of
                  the past century.
                </p>
                <p>
                  Alongside her digital work, she carries a dream for a physical space where people
                  can build and create. She especially wants to welcome creators from heavily
                  marginalized backgrounds who have lacked access to mentorship and resources,
                  giving them room to imagine and spark real change in their own communities.
                </p>
              </div>
            </div>
          </div>

          <blockquote className="mt-20 max-w-2xl text-2xl leading-snug font-semibold tracking-tight text-foreground md:mt-28 md:text-3xl">
            "Some of the most meaningful parts of creating are meant only for yourself at first.
            Every piece of your process deserves to be enjoyed."
          </blockquote>
        </section>

        {/* ── Direct Contact Between Quote & What Tianna Is Building ─ */}
        <section className="mx-auto max-w-[1160px] px-6 py-8 md:px-10 md:py-12">
          <div className="flex flex-col items-end gap-3 text-right">
            <p className="label-mono text-muted-foreground">Direct Contact</p>
            <div className="flex flex-wrap items-center justify-end gap-3 sm:gap-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group inline-flex items-center gap-3 text-right text-xl font-semibold tracking-tight text-foreground transition-opacity duration-200 hover:opacity-75 sm:text-2xl md:text-3xl"
                aria-label={`Copy ${FOUNDER_EMAIL}`}
              >
                <span className="inline-flex items-center gap-1.5 label-mono text-muted-foreground transition-colors group-hover:text-foreground">
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-foreground" />
                      <span className="text-foreground">Copied</span>
                    </>
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </span>
                <span className="break-all">{FOUNDER_EMAIL}</span>
              </button>

              <a
                href={`mailto:${FOUNDER_EMAIL}`}
                aria-label={`Send an email to ${FOUNDER_EMAIL}`}
                title="Open in mail app"
                className="group inline-flex h-10 w-10 items-center justify-center bg-primary text-primary-foreground transition-opacity duration-200 hover:opacity-80"
              >
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </section>

        {/* ── 02 / What Tianna Has Built So Far (Vertical Stagger) ─ */}
        <section className="mx-auto max-w-[1200px] px-6 py-24 md:px-10 md:py-36">
          <div>
            <p className="label-mono text-muted-foreground">02 / The Work So Far</p>
            <h2 className="mt-4 max-w-2xl text-3xl leading-tight font-bold tracking-tight md:text-5xl">
              WHAT TIANNA IS BUILDING
            </h2>
          </div>

          <div className="mt-20 space-y-20 md:mt-24 md:space-y-28">
            {/* Level 1: Joy Through the Process */}
            <div className="grid md:grid-cols-12">
              <div className="md:col-span-6 md:col-start-1">
                <p className="label-mono text-muted-foreground tabular-nums">
                  {workPillars[0].code}
                </p>
                <h3 className="mt-4 text-2xl font-bold tracking-tight md:text-3xl">
                  {workPillars[0].title.toUpperCase()}
                </h3>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-foreground/75 md:text-lg">
                  {workPillars[0].detail}
                </p>
              </div>
            </div>

            {/* Level 2: Green Ribbon Photo Woven Right Beside Developing Daily Rhythms */}
            <div className="grid items-center gap-10 md:grid-cols-12 md:gap-0">
              <div className="md:col-span-6 md:col-start-1 md:row-start-1">
                <div className="overflow-hidden">
                  <img
                    src="/assets/aistudio/ilgmyzin-xyWs4zOs-WE-unsplash_f1736bee.jpg"
                    alt="Deep forest green minimalist curved sculptural ribbon"
                    draggable={false}
                    className="block aspect-[4/3] w-full object-cover object-center brightness-[1.12] contrast-[1.04] select-none"
                  />
                </div>
              </div>

              <div className="relative z-10 md:col-span-6 md:col-start-6 md:row-start-1 md:pl-8 lg:pl-12">
                <p className="label-mono text-foreground/70 tabular-nums">{workPillars[1].code}</p>
                <h3 className="mt-4 text-2xl font-bold tracking-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)] md:text-3xl">
                  {workPillars[1].title.toUpperCase()}
                </h3>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-foreground/85 drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)] md:text-lg">
                  {workPillars[1].detail}
                </p>
              </div>
            </div>

            {/* Level 3: Nourishing Our Cities */}
            <div className="grid md:grid-cols-12">
              <div className="md:col-span-6 md:col-start-3">
                <p className="label-mono text-muted-foreground tabular-nums">
                  {workPillars[2].code}
                </p>
                <h3 className="mt-4 text-2xl font-bold tracking-tight md:text-3xl">
                  {workPillars[2].title.toUpperCase()}
                </h3>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-foreground/75 md:text-lg">
                  {workPillars[2].detail}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 03 / Selected Spaces Built by Tianna ───────────────── */}
        <section className="relative overflow-hidden">
          <img
            src="/assets/aistudio/alef-morais-0qC0Jxyq268-unsplash_7fd9aa1b.jpg"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.15] contrast-125 grayscale select-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background via-background/55 to-background"
          />

          <div className="relative z-10 mx-auto max-w-[1200px] px-6 py-24 md:px-10 md:py-36">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="label-mono text-foreground/65">03 / Selected Work</p>
                <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
                  SPACES BUILT WITH CARE
                </h2>
              </div>
              <Link
                to="/products"
                className="group inline-flex items-center gap-2 pb-1 label-mono text-foreground transition-opacity hover:opacity-65"
              >
                <span>All Products</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-14">
              {featuredCreations.map((work) => (
                <Link
                  key={work.slug}
                  to="/products/$slug"
                  params={{ slug: work.slug }}
                  className="group flex flex-col justify-between transition-opacity hover:opacity-70"
                >
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight">{work.name.toUpperCase()}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/75 md:text-base">
                      {work.note}
                    </p>
                  </div>
                  <span className="mt-7 inline-flex items-center gap-2 label-mono text-foreground">
                    <span>Open Product</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Signup theme="dark" />
      <Footer />
    </div>
  );
}
