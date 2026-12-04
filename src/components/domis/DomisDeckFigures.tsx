"use client";

import { LightboxImage } from "@/components/virdio/Lightbox";
import { cn } from "@/lib/utils";
import "./domis-deck-figures.css";

const BASE = "/assets/domis/case-study";

/* ─── Screens on the coral stage ─── */

type Shot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  label?: string;
};

export function DomisShots({
  shots,
  caption,
  variant = "phone",
  hoverScale = 0.98,
}: {
  shots: Shot[];
  caption?: string;
  /** phone: tall screens side by side. wide: laptop or desktop captures. mixed: phones beside one wide screen. */
  variant?: "phone" | "wide" | "mixed";
  hoverScale?: number;
}) {
  return (
    <figure className="dcs-figure">
      <div className={cn("dcs-media ddf-stage", `ddf-stage-${variant}`)}>
        <div className="ddf-row">
          {shots.map((s) => (
            <div
              key={s.src}
              className={cn(
                "ddf-shot",
                s.height > s.width ? "ddf-shot-tall" : "ddf-shot-wide"
              )}
            >
              <LightboxImage
                src={`${BASE}/${s.src}`}
                alt={s.alt}
                width={s.width}
                height={s.height}
                loading="lazy"
                draggable={false}
                hoverScale={hoverScale}
              />
              {s.label ? (
                <span className="ddf-shot-label site-label">{s.label}</span>
              ) : null}
            </div>
          ))}
        </div>
      </div>
      {caption ? (
        <figcaption className="dcs-caption site-body">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

/* ─── Three people ─── */

export function DomisUsers() {
  const users = [
    {
      who: "Homeowner",
      story: "I want to keep up with my home without knowing where to start.",
      need: "Does not know what a home needs or when. Setup has to pay off before they will put time into it.",
    },
    {
      who: "Tenant",
      story: "When something breaks, I want to show it, not describe it.",
      need: "A text message leads to back and forth with the manager. Tenants only report issues and never see the home’s tasks or items.",
    },
    {
      who: "Property manager",
      story: "I want to see what needs attention across all my places in one view.",
      need: "Information is spread across texts and spreadsheets, for several homes at a distance.",
    },
  ];
  return (
    <ul className="ddf-users">
      {users.map((u) => (
        <li key={u.who} className="ddf-user">
          <span className="site-label text-ink-subtle">{u.who}</span>
          <p className="type-headline text-ink">&ldquo;{u.story}&rdquo;</p>
          <p className="site-body text-ink-muted">{u.need}</p>
        </li>
      ))}
    </ul>
  );
}

/* ─── One small action, many fields ─── */

export function DomisPrincipleTable() {
  const rows = [
    { input: "A photo", out: ["Brand", "Model", "Category", "Room"] },
    { input: "An address", out: ["Year built", "Size", "Rooms", "Core systems"] },
    { input: "A video", out: ["Title", "Category", "Room", "Context"] },
  ];
  return (
    <div className="ddf-principle" role="table" aria-label="What Domis fills in from one action">
      {rows.map((r) => (
        <div key={r.input} className="ddf-principle-row" role="row">
          <span className="ddf-principle-in type-body-medium" role="rowheader">
            {r.input}
          </span>
          <span className="ddf-principle-arrow" aria-hidden>
            &rarr;
          </span>
          <span className="ddf-principle-outs" role="cell">
            {r.out.map((o) => (
              <span key={o} className="ddf-chip type-body-medium">
                {o}
              </span>
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ─── Questions from engineering, and the answers in the design ─── */

export function DomisQA({
  items,
}: {
  items: { q: string; a: string }[];
}) {
  return (
    <dl className="ddf-qa">
      {items.map((it) => (
        <div key={it.q} className="ddf-qa-item">
          <dt className="site-body text-ink">{it.q}</dt>
          <dd className="site-body text-ink-muted">{it.a}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ─── How much should Domis do? ─── */

export function DomisLadder({
  title,
  steps,
}: {
  title: string;
  steps: { name: string; text: string; state: "past" | "now" | "future" }[];
}) {
  return (
    <figure className="ddf-ladder-wrap">
      <figcaption className="site-label text-ink-subtle ddf-ladder-title">
        {title}
      </figcaption>
      <ol className="ddf-ladder">
        {steps.map((s, i) => (
          <li key={s.name} className={cn("ddf-step", `ddf-step-${s.state}`)}>
            <span className="ddf-step-num type-body-medium">{i + 1}</span>
            <span className="ddf-step-body">
              <span className="type-headline text-ink">
                {s.name}
                {s.state === "now" ? (
                  <span className="ddf-step-tag site-label">Shipped</span>
                ) : null}
                {s.state === "future" ? (
                  <span className="ddf-step-tag ddf-step-tag-muted site-label">
                    Not built
                  </span>
                ) : null}
              </span>
              <span className="site-body text-ink-muted">{s.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

/* ─── Results ─── */

export function DomisStats() {
  const stats = [
    { n: "5 → 1", label: "Required setup steps" },
    { n: "200+", label: "Homes set up" },
    { n: "3×", label: "More detail per task" },
  ];
  return (
    <ul className="ddf-stats">
      {stats.map((s) => (
        <li key={s.label} className="ddf-stat">
          <span className="type-h1 text-ink">{s.n}</span>
          <span className="site-label text-ink-subtle">{s.label}</span>
        </li>
      ))}
    </ul>
  );
}

/* ─── What the team said ─── */

export function DomisQuotes() {
  const quotes = [
    "100% an a-ha moment type feature… for both tenant and landlord.",
    "Honestly really cool and really useful! I’m really impressed how much it was able to figure out.",
    "This is also something that would be cool to spotlight in an ad.",
  ];
  return (
    <ul className="ddf-quotes">
      {quotes.map((q) => (
        <li key={q} className="ddf-quote">
          <p className="type-body-lg text-ink">&ldquo;{q}&rdquo;</p>
        </li>
      ))}
    </ul>
  );
}
