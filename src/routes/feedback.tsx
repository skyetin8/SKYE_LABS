import { useEffect, useRef, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, ChevronDown, Loader2, Send } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Signup } from "@/components/site/Signup";
import { STUDIO_PRODUCTS } from "@/data/products";

const FEEDBACK_ENDPOINT = "https://formsubmit.co/ajax/devteam@skyelabs.app";

const PRODUCT_OPTIONS = [
  ...STUDIO_PRODUCTS.map((product) => ({
    value: product.name,
    label: product.name,
    code: product.index,
  })),
  {
    value: "General / Multiple Products",
    label: "General / Multiple Products",
    code: "ALL",
  },
];

export const Route = createFileRoute("/feedback")({
  head: () => ({
    meta: [
      { title: "Feedback | SKYE_LABS" },
      {
        name: "description",
        content: "Share a quick note on how any SKYE_LABS product is working for you.",
      },
      { property: "og:title", content: "Feedback | SKYE_LABS" },
      {
        property: "og:description",
        content: "Leave a note on how any SKYE_LABS app or web tool is working.",
      },
    ],
  }),
  component: FeedbackPage,
});

function FeedbackPage() {
  const [selectedProduct, setSelectedProduct] = useState(
    PRODUCT_OPTIONS[0]?.value ?? "General / Multiple Products",
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [comment, setComment] = useState("");
  const [replyEmail, setReplyEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handlePointerDown(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    const trimmedComment = comment.trim();
    const trimmedEmail = replyEmail.trim();

    if (!trimmedComment) {
      setError("Please add a quick note before sending.");
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address, or leave it blank.");
      return;
    }

    setError("");
    setMenuOpen(false);
    setSubmitting(true);

    try {
      const payload: Record<string, string> = {
        Product: selectedProduct,
        Note: trimmedComment,
        _subject: `Product Feedback: ${selectedProduct}`,
        _template: "table",
        _captcha: "false",
        _honey: honeypot,
      };

      if (trimmedEmail) {
        payload["From Email"] = trimmedEmail;
        payload._replyto = trimmedEmail;
      }

      const response = await fetch(FEEDBACK_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;

      const isSuccess =
        data?.success === true ||
        data?.success === "true" ||
        String(data?.message ?? "")
          .toLowerCase()
          .includes("activation");

      if (!response.ok && !isSuccess) {
        throw new Error(data?.message || "Submission failed");
      }

      if (!isSuccess) {
        throw new Error(data?.message || "Submission failed");
      }

      setSent(true);
    } catch {
      setError("Could not send right now. Please try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleReset() {
    setComment("");
    setReplyEmail("");
    setError("");
    setSent(false);
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        <section className="mx-auto max-w-[1400px] px-6 pt-12 pb-20 md:px-10 md:pt-16 md:pb-28">
          <Link
            to="/products"
            className="group inline-flex items-center gap-2 label-mono text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>Back to Products</span>
          </Link>

          <div className="mt-10 grid gap-12 md:grid-cols-12 md:gap-14">
            <div className="md:col-span-5">
              <p className="label-mono text-muted-foreground">Products / Feedback</p>
              <h1 className="mt-5 text-5xl leading-[0.94] font-bold tracking-[-0.03em] md:text-6xl">
                LEAVE A NOTE
              </h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
                Used one of our apps or web tools? Tell us how it is working, anything that felt
                rough, or what you would like to see next.
              </p>
            </div>

            <div className="md:col-span-7">
              {sent ? (
                <div className="border border-ink bg-background p-6 md:p-8">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink bg-background text-foreground">
                      <Check className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="label-mono text-foreground">Note Sent</p>
                      <p className="mt-0.5 text-sm text-muted-foreground">{selectedProduct}</p>
                    </div>
                  </div>

                  <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
                    Thanks for sharing! Your note has been sent to our team.
                  </p>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="cursor-pointer border-b border-ink pb-0.5 label-mono text-foreground transition-opacity hover:opacity-70"
                    >
                      Write Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit} className="space-y-5">
                  <input
                    type="text"
                    name="_honey"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div ref={dropdownRef} className="relative">
                      <label
                        htmlFor="feedback-product-trigger"
                        className="block label-mono text-muted-foreground"
                      >
                        Product
                      </label>
                      <button
                        id="feedback-product-trigger"
                        type="button"
                        disabled={submitting}
                        aria-haspopup="listbox"
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen((prev) => !prev)}
                        className="mt-2 flex w-full cursor-pointer items-center justify-between gap-3 border border-ink bg-background px-4 py-3 text-left text-sm text-foreground outline-none transition-colors hover:bg-secondary/40 focus:ring-1 focus:ring-ink disabled:opacity-60"
                      >
                        <span className="truncate">{selectedProduct}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-foreground transition-transform duration-200 ${
                            menuOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {menuOpen && (
                        <ul
                          role="listbox"
                          aria-label="Select a product"
                          className="absolute right-0 left-0 z-30 mt-1 max-h-72 overflow-y-auto divide-y divide-hairline border border-ink bg-background shadow-[0_14px_36px_rgba(0,0,0,0.12)]"
                        >
                          {PRODUCT_OPTIONS.map((option) => {
                            const active = selectedProduct === option.value;
                            return (
                              <li key={option.value} role="option" aria-selected={active}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedProduct(option.value);
                                    setMenuOpen(false);
                                  }}
                                  className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left text-sm transition-colors duration-150 ${
                                    active
                                      ? "bg-primary font-medium text-primary-foreground"
                                      : "bg-background text-foreground hover:bg-primary hover:text-primary-foreground"
                                  }`}
                                >
                                  <span className="flex items-center gap-3 truncate">
                                    <span
                                      className={`label-mono tabular-nums ${
                                        active ? "text-primary-foreground/70" : "opacity-50"
                                      }`}
                                    >
                                      {option.code}
                                    </span>
                                    <span className="truncate">{option.label}</span>
                                  </span>
                                  {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="feedback-email"
                        className="block label-mono text-muted-foreground"
                      >
                        Your Email (Optional)
                      </label>
                      <input
                        id="feedback-email"
                        type="email"
                        disabled={submitting}
                        value={replyEmail}
                        onChange={(e) => {
                          setReplyEmail(e.target.value);
                          if (error) setError("");
                        }}
                        placeholder="you@email.com"
                        className="mt-2 w-full border border-ink bg-background px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:ring-1 focus:ring-ink disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="feedback-comment"
                      className="block label-mono text-muted-foreground"
                    >
                      Note
                    </label>
                    <textarea
                      id="feedback-comment"
                      rows={5}
                      disabled={submitting}
                      value={comment}
                      onChange={(e) => {
                        setComment(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="How is the product working for you?"
                      className="mt-2 w-full resize-y border border-ink bg-background px-4 py-3 text-sm leading-relaxed text-foreground outline-none placeholder:text-muted-foreground focus:ring-1 focus:ring-ink disabled:opacity-60"
                    />
                  </div>

                  {error && <p className="text-xs text-foreground">{error}</p>}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-muted-foreground">
                      For other inquiries{" "}
                      <a
                        href="mailto:hello@skyelabs.app"
                        className="border-b border-ink pb-0.5 text-foreground transition-opacity hover:opacity-70"
                      >
                        hello@skyelabs.app
                      </a>
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="group inline-flex cursor-pointer items-center gap-3.5 disabled:cursor-not-allowed disabled:opacity-70"
                      aria-label="Send feedback note"
                    >
                      <span className="label-mono text-foreground transition-opacity group-hover:opacity-70">
                        {submitting ? "Sending..." : "Send Note"}
                      </span>
                      <span className="studio-ease flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-ink bg-background text-foreground transition-all duration-200 group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-foreground">
                        {submitting ? (
                          <Loader2 className="h-5 w-5 animate-spin" />
                        ) : (
                          <Send className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        )}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <Signup />
      <Footer />
    </div>
  );
}
