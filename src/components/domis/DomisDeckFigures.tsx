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
  /** Flex basis override, e.g. "48%" for a wide sketch beside a phone. */
  basis?: string;
};

export function DomisShots({
  shots,
  caption,
  variant = "phone",
  hoverScale = 0.98,
}: {
  shots: Shot[];
  caption?: string;
  /**
   * phone: tall screens side by side.
   * wide: one laptop or desktop capture.
   * mixed: a phone beside a wide screen.
   * row: wide captures side by side (stacks on small screens).
   */
  variant?: "phone" | "wide" | "mixed" | "row";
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
              style={s.basis ? { flexBasis: s.basis } : undefined}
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
    },
    {
      who: "Tenant",
      story: "When something breaks, I want to show it, not describe it.",
    },
    {
      who: "Property manager",
      story: "I want to see what needs attention across all my places in one view.",
    },
  ];
  return (
    <ul className="ddf-users">
      {users.map((u) => (
        <li key={u.who} className="ddf-user">
          <span className="site-label text-ink-subtle">{u.who}</span>
          <p className="type-headline text-ink">&ldquo;{u.story}&rdquo;</p>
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

/* ─── Numbered list (triage order) ─── */

export function DomisOrderList({ items }: { items: string[] }) {
  return (
    <ol className="ddf-order">
      {items.map((it, i) => (
        <li key={it} className="ddf-order-item">
          <span className="ddf-step-num type-body-medium">{i + 1}</span>
          <span className="site-body text-ink">{it}</span>
        </li>
      ))}
    </ol>
  );
}

/* ─── Layers of automation ─── */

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
            <span className="ddf-step-num type-body-medium">
              {s.state === "future" ? "?" : i + 1}
            </span>
            <span className="ddf-step-body">
              <span className="type-headline text-ink">
                {s.name}
                {s.state === "now" ? (
                  <span className="ddf-step-tag site-label">Today</span>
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

export function DomisStats({ stats }: { stats: { n: string; label: string }[] }) {
  return (
    <ul className="ddf-stats" style={{ ["--ddf-cols" as string]: stats.length }}>
      {stats.map((s) => (
        <li key={s.label} className="ddf-stat">
          <span className="type-h1 text-ink">{s.n}</span>
          <span className="site-label text-ink-subtle">{s.label}</span>
        </li>
      ))}
    </ul>
  );
}
