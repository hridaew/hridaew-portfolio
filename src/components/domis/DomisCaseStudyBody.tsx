"use client";

import "./domis-case-study.css";
import { Reveal } from "@/components/Reveal";
import { DomisMoreCards } from "@/components/domis/DomisMoreCards";
import {
  DomisLadder,
  DomisOrderList,
  DomisPrincipleTable,
  DomisShots,
  DomisStats,
  DomisUsers,
} from "@/components/domis/DomisDeckFigures";
import "@/components/domis/domis-ux-diagrams.css";
import {
  ApplianceCaptureDemo,
  ConsensusRunsPanel,
  DomisLiveFonts,
  HeroProductShot,
  WebCreateHomeDemo,
} from "@/components/domis/live";
import { SITE_COLUMN } from "@/components/home/homeGrid";

export function DomisCaseStudyBody() {
  return (
    <DomisLiveFonts className={`domis-cs ${SITE_COLUMN} pb-16 md:pb-24`}>
      {/* Intro — top padding mirrors hero pb-16/md:pb-24 for even spacing around the divider */}
      <section id="overview" className="dcs-col dcs-block pt-16 md:pt-24">
        <Reveal>
          <div className="dcs-overview-stack">
            <div>
              <p className="dcs-heading site-chapter-heading text-ink">
                What is Domis
              </p>
              <figure className="dcs-img-block">
                <div className="dcs-media dcs-media-hero-shot">
                  <HeroProductShot />
                </div>
              </figure>
              <div className="site-body text-ink-muted">
                <p>
                  Domis is home and property maintenance with consumer-grade
                  design. It keeps track of what needs fixing, what&rsquo;s
                  about to break, and what is in the home.
                </p>
                <p>
                  Homeowners use the mobile app. Property managers use Domis+ on
                  the web, and their tenants report issues from their phones.
                </p>
              </div>
            </div>

            <div>
              <p className="dcs-heading site-chapter-heading text-ink">
                My role
              </p>
              <p className="site-body text-ink-muted">
                I joined as the Founding Product Designer and work on 0&rarr;1
                design across mobile and web.
              </p>
            </div>

            <div id="role">
              <p className="dcs-heading site-chapter-heading text-ink">
                My responsibilities
              </p>
              <ul className="dcs-roles">
                <li className="dcs-role-card">
                  <span className="dcs-role-icon dcs-role-icon-layers" aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path
                        className="dcs-role-layer dcs-role-layer-1"
                        d="M14 3.5 L24.5 9 L14 14.5 L3.5 9 Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                      <path
                        className="dcs-role-layer dcs-role-layer-2"
                        d="M3.5 14 L14 19.5 L24.5 14"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                      <path
                        className="dcs-role-layer dcs-role-layer-3"
                        d="M3.5 18.5 L14 24 L24.5 18.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="site-body text-ink-muted">
                    Own product design end to end, along with the design system it
                    ships on.
                  </span>
                </li>
                <li className="dcs-role-card">
                  <span className="dcs-role-icon dcs-role-icon-phases" aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path
                        className="dcs-role-axis"
                        d="M4 24 V4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                      <rect
                        className="dcs-role-bar dcs-role-bar-1"
                        x="8"
                        y="5"
                        width="7"
                        height="5.5"
                        rx="1.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <rect
                        className="dcs-role-bar dcs-role-bar-2"
                        x="14"
                        y="15.5"
                        width="10"
                        height="5.5"
                        rx="1.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <path
                        className="dcs-role-tick dcs-role-tick-1"
                        d="M15 7.75 H24"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                      <path
                        className="dcs-role-tick dcs-role-tick-2"
                        d="M4 18.25 H14"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <span className="site-body text-ink-muted">
                    Define the phases of design and development, and what gets built
                    when.
                  </span>
                </li>
                <li className="dcs-role-card">
                  <span className="dcs-role-icon dcs-role-icon-collab" aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <circle
                        className="dcs-role-node dcs-role-node-1"
                        cx="14"
                        cy="6"
                        r="3"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <circle
                        className="dcs-role-node dcs-role-node-2"
                        cx="6"
                        cy="21"
                        r="3"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <circle
                        className="dcs-role-node dcs-role-node-3"
                        cx="22"
                        cy="21"
                        r="3"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <path
                        className="dcs-role-link dcs-role-link-1"
                        d="M11.8 8.4 L7.8 18.2"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                      <path
                        className="dcs-role-link dcs-role-link-2"
                        d="M16.2 8.4 L20.2 18.2"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                      <path
                        className="dcs-role-link dcs-role-link-3"
                        d="M9 21 H19"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <span className="site-body text-ink-muted">
                    Work directly with leadership and engineering on how the product
                    takes shape.
                  </span>
                </li>
                <li className="dcs-role-card">
                  <span className="dcs-role-icon dcs-role-icon-spark" aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path
                        className="dcs-role-spark dcs-role-spark-1"
                        d="M10.5 3.5 L12.4 9 L17.5 10.9 L12.4 12.8 L10.5 18.3 L8.6 12.8 L3.5 10.9 L8.6 9 Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                      <path
                        className="dcs-role-spark dcs-role-spark-2"
                        d="M20.5 15 L21.7 18.2 L25 19.4 L21.7 20.6 L20.5 23.8 L19.3 20.6 L16 19.4 L19.3 18.2 Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="site-body text-ink-muted">
                    Define how Domis uses AI, and design and prototype those
                    implementations myself.
                  </span>
                </li>
              </ul>
            </div>

          </div>
        </Reveal>
      </section>


      <Reveal>
        <DomisShots
          variant="mixed"
          caption="Domis on mobile, and Domis+ on the web."
          shots={[
            { src: "mobile-home.webp", alt: "Domis mobile home tab: tasks for one home and Domis Recommends", width: 858, height: 1752 },
            { src: "web-triage.webp", alt: "Domis+ web: tasks across all properties with a calendar and activity", width: 2522, height: 1518 },
          ]}
        />
      </Reveal>

      <hr className="dcs-rule" />

      <section id="users" className="dcs-col dcs-block">
        <Reveal>
          <p className="dcs-heading site-chapter-heading text-ink">
            Who uses Domis
          </p>
          <div className="site-body text-ink-muted">
            <p>
              Three people with three different problems. Each one has a part of
              Domis built for them.
            </p>
          </div>
          <DomisUsers />
        </Reveal>
      </section>

      <hr className="dcs-rule" />

      <section id="challenge" className="dcs-col dcs-block">
        <Reveal>
          <p className="dcs-heading site-chapter-heading text-ink">
            Principle
          </p>
          <div className="site-body text-ink-muted">
            <p>
              Domis only works if it knows the home, and nobody wants to type
              their whole house into an app. Every part of Domis follows one
              principle:
            </p>
            <p className="font-medium text-ink">
              Extract the most value from the smallest action someone is willing
              to take.
            </p>
          </div>
          <DomisPrincipleTable />
          <div className="site-body text-ink-muted">
            <p>
              One small action, and Domis fills in the rest. Every detail stays
              editable.
            </p>
          </div>
        </Reveal>
      </section>

      {/* ─── Home setup ─── */}
      <hr className="dcs-rule" />

      <section id="setup" className="dcs-col dcs-block">
        <Reveal>
          <p className="dcs-heading site-chapter-heading text-ink">
            Home setup
          </p>
          <div className="site-body text-ink-muted">
            <p>
              Setup is the first thing anyone does in Domis. The first version
              started from the one record most owners have, the inspection
              report from when they bought the home. Domis read it, and people
              reviewed what it found.
            </p>
            <p>
              The report was often years out of date, so it couldn&rsquo;t be
              the main way in.{" "}
              <strong className="text-ink">
                Now setup starts from an address.
              </strong>{" "}
              Five required steps became one.
            </p>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <figure className="dcs-figure">
          <div className="dcs-media">
            <WebCreateHomeDemo />
          </div>
          <figcaption className="dcs-caption site-body">
            Search for the address and finish. Domis fills in the rest.
          </figcaption>
        </figure>
      </Reveal>

      <section className="dcs-col dcs-block">
        <Reveal>
          <p className="dcs-heading site-subheading text-ink">
            Missing is better than wrong
          </p>
          <div className="site-body text-ink-muted">
            <p>
              Three searches run separately, and a reviewer keeps what repeats.
              A value shows, with its source, when at least two of three agree.
              With no agreement, the field stays blank.
            </p>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <figure className="dcs-ux-figure">
          <div className="dud dud-board crp-board">
            <ConsensusRunsPanel />
          </div>
          <figcaption className="dcs-caption site-body">
            Two of three runs agree, so the value shows. No agreement leaves the
            field blank.
          </figcaption>
        </figure>
      </Reveal>

      <section className="dcs-col dcs-block">
        <Reveal>
          <div className="site-body text-ink-muted">
            <p>
              The same rule applies to files people upload. Each detail links to
              where it came from. When sources disagree, Domis asks instead of
              guessing.
            </p>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <DomisShots
          variant="wide"
          caption="The roof invoice says 2019 and public records say 2012, so Domis asks, with one-tap answers."
          shots={[
            { src: "setup-ambiguous.webp", alt: "Domis+ setup asks when the roof was replaced, 2019 or 2012, and whether a bill belongs to this home", width: 2522, height: 1518 },
          ]}
        />
      </Reveal>

      {/* ─── Item capture ─── */}
      <hr className="dcs-rule" />

      <section id="items" className="dcs-col dcs-block">
        <Reveal>
          <p className="dcs-heading site-chapter-heading text-ink">
            Item capture
          </p>
          <div className="site-body text-ink-muted">
            <p>
              Once a home exists, the next job is the things in it. The first
              version asked people to scan the appliance label.
            </p>
            <p>
              <strong className="text-ink">
                In-home visits showed that people could not find the label, or had to move
                the appliance to reach it.
              </strong>{" "}
              They expected to point the camera at the object and have Domis do
              the rest.
            </p>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <DomisShots
          variant="phone"
          caption="Version one: the scanner sketch, and the label scan."
          shots={[
            { src: "item-sketch.jpg", alt: "Pencil sketch of the item scanner with capture prompts and a review step", width: 1648, height: 1704, basis: "52%" },
            { src: "item-v1-label.webp", alt: "Label scanner asking the person to find the model number tag", width: 858, height: 1752, basis: "26%" },
          ]}
        />
      </Reveal>

      <section className="dcs-col dcs-block">
        <Reveal>
          <div className="site-body text-ink-muted">
            <p>
              So the second version reads any photo of the appliance. No label
              needed.
            </p>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <figure className="dcs-figure">
          <div className="dcs-media dcs-media-fit">
            <ApplianceCaptureDemo />
          </div>
          <figcaption className="dcs-caption site-body">
            Point at any appliance. Domis fills what it can read.
          </figcaption>
        </figure>
      </Reveal>

      <section className="dcs-col dcs-block">
        <Reveal>
          <div className="site-body text-ink-muted">
            <p>
              <strong className="text-ink">
                Completion over accuracy.
              </strong>{" "}
              A plain photo fills 20 to 80 percent of details correctly. A label
              nobody can find fills none.
            </p>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <DomisShots
          variant="phone"
          caption="A refrigerator logged from a kitchen photo, with brand, model, category and room filled in."
          shots={[
            { src: "user-homeowner.webp", alt: "Photo of a cream refrigerator with the item name filled in", width: 858, height: 1752 },
            { src: "item-filled.webp", alt: "Item sheet with brand, model, SKU and room filled in from the photo", width: 780, height: 2432 },
          ]}
        />
      </Reveal>

      {/* ─── Task creation ─── */}
      <hr className="dcs-rule" />

      <section id="tasks" className="dcs-col dcs-block">
        <Reveal>
          <p className="dcs-heading site-chapter-heading text-ink">
            Video to task
          </p>
          <div className="site-body text-ink-muted">
            <p>
              With the home and its items in place, the next input is problems.
              For rentals, problems come from tenants, usually as a text that
              leads to back and forth with the manager.
            </p>
            <p>
              <strong className="text-ink">
                Tenants film the problem and talk it through. Domis writes the
                task.
              </strong>{" "}
              I built a working prototype to test the idea, then designed the
              tenant and manager flows.
            </p>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <DomisShots
          variant="phone"
          caption="The prototype, and the tenant flow: a short video becomes a task with a title, category, room and note."
          shots={[
            { src: "video-prototype.webp", alt: "Video to task prototype: Show Domis the problem, record a video", width: 738, height: 1520 },
            { src: "user-tenant.webp", alt: "Tenant report: video of a leak under the sink, with the task Water leaking under kitchen sink written by Domis", width: 858, height: 1752 },
          ]}
        />
      </Reveal>

      <section className="dcs-col dcs-block">
        <Reveal>
          <div className="site-body text-ink-muted">
            <p>
              The manager reviews the report before it becomes a task. Domis
              marks the key moments in the video, so nobody has to watch all of
              it, and every line it wrote can be edited or removed.
            </p>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <DomisShots
          variant="wide"
          caption="Manager review: the tenant’s video, its key moments, and a note linked to each moment."
          shots={[
            { src: "manager-review.webp", alt: "Task review with the tenant video, key moment thumbnails and timestamped notes", width: 2522, height: 1518 },
          ]}
        />
      </Reveal>

      {/* ─── Triage ─── */}
      <hr className="dcs-rule" />

      <section id="triage" className="dcs-col dcs-block">
        <Reveal>
          <p className="dcs-heading site-chapter-heading text-ink">
            Triage
          </p>
          <div className="site-body text-ink-muted">
            <p>
              Everything so far gets reliable information in. Triage is where it
              pays off, across many homes.
            </p>
            <p className="font-medium text-ink">
              &ldquo;I want to see what needs attention across all my places in
              one view, so I&rsquo;m not the one keeping it all in my
              head.&rdquo;
            </p>
            <p>I explored three layouts.</p>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <DomisShots
          variant="row"
          caption="One home at a time hides problems in other homes. Widgets show the health of each home, but not what to do next. One list of tasks across homes, ordered by time, is built for getting the day’s work done, so it won."
          shots={[
            { src: "layout-single.webp", alt: "Layout exploration: one home at a time", width: 1088, height: 683, label: "One home at a time" },
            { src: "layout-widgets.webp", alt: "Layout exploration: widgets per property", width: 1088, height: 683, label: "Widgets per property" },
            { src: "layout-list.webp", alt: "Layout exploration: one list of tasks across homes", width: 1088, height: 683, label: "One list of tasks" },
          ]}
        />
      </Reveal>

      <section className="dcs-col dcs-block">
        <Reveal>
          <p className="dcs-heading site-subheading text-ink">
            At 100 properties
          </p>
          <div className="site-body text-ink-muted">
            <p>
              What comes first depends on the home and the people involved, so
              Domis orders the list and gives managers the tools to change it.
            </p>
          </div>
          <DomisOrderList
            items={[
              "Time-sensitive",
              "Involves another person",
              "Core and emergency systems",
              "Stars and filters",
            ]}
          />
          <div className="site-body text-ink-muted">
            <p>
              Each earlier part feeds this view. Setup gives every home its core
              systems, item capture lets a task name the exact appliance, and
              tenant reports arrive with video instead of a vague text.
            </p>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <DomisShots
          variant="wide"
          caption="Triage across 100 properties."
          shots={[
            { src: "triage-100.webp", alt: "Domis+ all properties view with 100 homes, grouped in the sidebar, and one ordered task list", width: 2522, height: 1518 },
          ]}
        />
      </Reveal>

      {/* ─── Results ─── */}
      <hr className="dcs-rule" />

      <section id="results" className="dcs-col dcs-block">
        <Reveal>
          <p className="dcs-heading site-chapter-heading text-ink">
            Results
          </p>
          <DomisStats
            stats={[
              { n: "5 → 1", label: "Setup steps" },
              { n: "200+", label: "Homes set up" },
            ]}
          />
        </Reveal>
      </section>

      {/* ─── What's next ─── */}
      <hr className="dcs-rule" />

      <section id="next" className="dcs-col dcs-block">
        <Reveal>
          <p className="dcs-heading site-chapter-heading text-ink">
            What&rsquo;s next
          </p>
          <div className="site-body text-ink-muted">
            <p>
              Each layer of Domis rests on the one below. The next layer, such
              as scanning a whole room or booking the fix, is left open on
              purpose. It is worth shipping only when it is reliable enough not
              to create cleanup work.
            </p>
          </div>
          <DomisLadder
            title="Layers of Domis"
            steps={[
              { name: "Manual", text: "Type in every field. Still the fallback that always works.", state: "past" },
              { name: "Semi-manual", text: "Scan a label, or start from an address.", state: "past" },
              { name: "AI-accelerated smart flows", text: "A photo, an address or a video fills in what it can.", state: "now" },
              { name: "Fully automated", text: "Open until it is reliable.", state: "future" },
            ]}
          />
        </Reveal>
      </section>

      <Reveal>
        <DomisMoreCards />
      </Reveal>
    </DomisLiveFonts>
  );
}
