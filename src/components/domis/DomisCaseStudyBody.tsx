"use client";

import "./domis-case-study.css";
import { Reveal } from "@/components/Reveal";
import { DomisMoreCards } from "@/components/domis/DomisMoreCards";
import { DomisValueMultiply } from "@/components/domis/DomisValueMultiply";
import {
  DomisLadder,
  DomisPrincipleTable,
  DomisQA,
  DomisQuotes,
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
  InspectionToTasksDemo,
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
                  design. It helps people keep track of what needs fixing,
                  what&rsquo;s about to break, and what is in their home.
                </p>
                <p>
                  Homeowners use the mobile app. Property managers use Domis+,
                  the web app for more than one property, and their tenants
                  report issues from their phones.
                </p>
              </div>
            </div>

            <div>
              <p className="dcs-heading site-chapter-heading text-ink">
                My role
              </p>
              <p className="site-body text-ink-muted">
                I&rsquo;m the founding and only product designer at Domis, a
                bootstrapped startup that works with an outsourced engineering
                team. I lead the product side of the features I own, from first
                prototype to production.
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
          caption="Domis on mobile for homeowners, and Domis+ on web for property managers."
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
              Three people, with three different problems. Each one has a part
              of Domis built for them.
            </p>
          </div>
          <DomisUsers />
          <div className="site-body text-ink-muted">
            <p>
              For Domis as a business, Domis+ has to earn its price by handling
              everything that comes with more than one property. None of that
              works without reliable information going in.
            </p>
          </div>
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
              Domis only works if it knows the home, but people don&rsquo;t
              document their homes, and listing every room and appliance by hand
              is tedious. So I designed every part of Domis around one
              principle:
            </p>
            <p className="font-medium text-ink">
              Extract the most value from the smallest action someone is willing
              to take.
            </p>
          </div>
          <figure className="dcs-ux-figure">
            <div className="dud dud-board dvm-board">
              <DomisValueMultiply />
            </div>
          </figure>
          <DomisPrincipleTable />
          <div className="site-body text-ink-muted">
            <p>
              One small action from the person, and Domis fills in the rest. A
              photo becomes a logged item, an address becomes a set-up home, and
              a video becomes a task a manager can act on. Every detail stays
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
              Setup is the first thing anyone does in Domis, and the first
              place the principle gets tested.
            </p>
            <p>
              <strong className="text-ink">
                Most owners have one record of their home: the inspection report
                from when they bought it.
              </strong>{" "}
              The first version of setup started there. Upload the report,
              Domis reads it, and you review what it found.
            </p>
            <p>
              In interviews, people had lived in their homes long enough that
              the report no longer described the house. The reader still pulls
              useful structure, like spaces and core systems, so it stayed. It
              just couldn&rsquo;t be the main way in.
            </p>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <figure className="dcs-figure">
          <div className="dcs-media">
            <InspectionToTasksDemo />
          </div>
          <figcaption className="dcs-caption site-body">
            The report reader turns a long inspection report into spaces,
            systems and tasks.
          </figcaption>
        </figure>
      </Reveal>

      <section className="dcs-col dcs-block">
        <Reveal>
          <p className="dcs-heading site-subheading text-ink">
            Setup from an address
          </p>
          <div className="site-body text-ink-muted">
            <p>
              The new way in is the one thing every owner knows: their address.
              I built a coded prototype in the Domis test lab that researches a
              home from its address and records the source of each fact. Then I
              worked through engineering&rsquo;s questions, and the answers
              became the production design.
            </p>
          </div>
          <DomisQA
            items={[
              {
                q: "How will people know where each detail came from?",
                a: "Each detail shows its source: a public record, a warranty or a file.",
              },
              {
                q: "What if public records and their files disagree?",
                a: "Domis asks instead of guessing, with one-tap answers.",
              },
              {
                q: "Do people have to wait while the research runs?",
                a: "No. The home saves right away and research continues in the background.",
              },
            ]}
          />
        </Reveal>
      </section>

      <Reveal>
        <figure className="dcs-figure">
          <div className="dcs-media">
            <WebCreateHomeDemo />
          </div>
          <figcaption className="dcs-caption site-body">
            Search for the address and finish. Domis fills in what it can.
          </figcaption>
        </figure>
      </Reveal>

      <section className="dcs-col dcs-block">
        <Reveal>
          <div className="site-body text-ink-muted">
            <p>
              Setup used to be five separate steps: name, address, rooms, core
              systems and basic info. Now only the address is required. In
              testing, the reaction was mostly positive, with some inaccuracies
              because different homes pull data from different sources. That is
              why everything is easy to edit.
            </p>
            <p>
              <strong className="text-ink">
                Missing is better than wrong.
              </strong>{" "}
              Three searches run separately, and a reviewer keeps only what
              repeats. A value shows when at least two of three agree. With no
              agreement, the field stays blank. The cost is a less complete
              profile on day one.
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
            Agreement is a consistency check, not proof. Three runs can agree on
            the same old listing, so every value shows its source and can be
            edited.
          </figcaption>
        </figure>
      </Reveal>

      <section className="dcs-col dcs-block">
        <Reveal>
          <p className="dcs-heading site-subheading text-ink">
            When Domis is not sure
          </p>
          <div className="site-body text-ink-muted">
            <p>
              The next version extends the same model to files people already
              have. Instead of a confidence score, each detail is tied to where
              it came from, so people can judge it themselves. When sources
              disagree, Domis asks. Here the roof invoice says 2019 and public
              records say 2012, and a water bill is addressed to a different
              property. Anything left unanswered is not added.
            </p>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <DomisShots
          variant="wide"
          caption="Setup from files, in development. Two things to check, each with one-tap answers."
          shots={[
            { src: "setup-ambiguous.webp", alt: "Domis+ setup asks when the roof was replaced, 2019 or 2012, and whether a bill belongs to this home", width: 2522, height: 1518 },
          ]}
        />
      </Reveal>

      <section className="dcs-col dcs-block">
        <Reveal>
          <DomisLadder
            title="How far can setup go?"
            steps={[
              { name: "Manual", text: "Five required steps, all typed by hand.", state: "past" },
              { name: "Assisted", text: "The inspection report helped, but was often out of date.", state: "past" },
              { name: "Semi-automated", text: "The address is the one required step. Research fills the rest when sources agree.", state: "now" },
              { name: "Fully automated", text: "Domis builds rooms, systems and items with no input. That means guessing at things people cannot easily check.", state: "future" },
            ]}
          />
        </Reveal>
      </section>

      {/* ─── Item capture ─── */}
      <hr className="dcs-rule" />

      <section id="items" className="dcs-col dcs-block">
        <Reveal>
          <p className="dcs-heading site-chapter-heading text-ink">
            Item capture
          </p>
          <div className="site-body text-ink-muted">
            <p>
              Once a home exists, the next job is the things in it. Logged
              appliances can be tagged in tasks and shared with pros.
            </p>
            <p>
              The first version asked people to scan the appliance label. People
              liked taking a photo and logging an item, but they stopped after
              three or four attempts.{" "}
              <strong className="text-ink">
                In-home sessions showed why: people could not find the label, or
                had to move the appliance to reach it.
              </strong>{" "}
              They expected to point at the object and have Domis do the rest.
            </p>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <DomisShots
          variant="phone"
          caption="Version one: a sketch of the scanner, and the label scan that shipped in the soft launch."
          shots={[
            { src: "item-sketch.jpg", alt: "Pencil sketch of the item scanner with capture prompts and a review step", width: 1648, height: 1704 },
            { src: "item-v1-label.webp", alt: "Label scanner asking the person to find the model number tag", width: 858, height: 1752 },
          ]}
        />
      </Reveal>

      <section className="dcs-col dcs-block">
        <Reveal>
          <p className="dcs-heading site-subheading text-ink">
            Any photo works
          </p>
          <div className="site-body text-ink-muted">
            <p>
              I built a second prototype that reads the brand and model from a
              plain photo and gathers manuals, maintenance and parts. These were
              engineering&rsquo;s questions, and the answers in the design:
            </p>
          </div>
          <DomisQA
            items={[
              {
                q: "What if people can’t find the label?",
                a: "No label is needed. Any photo of the appliance works.",
              },
              {
                q: "What if there’s more than one thing in the shot?",
                a: "Domis scans the main object and ignores the background.",
              },
              {
                q: "What if it reads the brand or model wrong?",
                a: "Every detail it fills stays editable.",
              },
            ]}
          />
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
                Accuracy against completion, and completion won.
              </strong>{" "}
              In informal testing, Domis filled about 60 to 80 percent of
              details correctly from a regular photo. The label was more
              accurate, but it gave 0 percent when people could not find it.
            </p>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <DomisShots
          variant="phone"
          caption="A Smeg refrigerator logged from a kitchen photo, with brand, model, category and room filled in."
          shots={[
            { src: "user-homeowner.webp", alt: "Photo of a cream refrigerator with the item name filled in", width: 858, height: 1752 },
            { src: "item-filled.webp", alt: "Item sheet with brand, model, SKU and room filled in from the photo", width: 780, height: 2432 },
          ]}
        />
      </Reveal>

      <section className="dcs-col dcs-block">
        <Reveal>
          <DomisLadder
            title="How much should Domis do?"
            steps={[
              { name: "Manual", text: "Type it in. The fallback that always works.", state: "past" },
              { name: "Assisted", text: "Read the label. Most accurate, but people could not find it.", state: "past" },
              { name: "Semi-automated", text: "Read any photo, one object at a time.", state: "now" },
              { name: "Fully automated", text: "Scan a whole room from one panoramic photo and add every item.", state: "future" },
            ]}
          />
        </Reveal>
      </section>

      {/* ─── Task creation ─── */}
      <hr className="dcs-rule" />

      <section id="tasks" className="dcs-col dcs-block">
        <Reveal>
          <p className="dcs-heading site-chapter-heading text-ink">
            Task creation
          </p>
          <div className="site-body text-ink-muted">
            <p>
              The home and its items now exist. The next input is problems, and
              for rentals, problems come from tenants. Before Domis, tenants
              texted their manager, and the manager typed the task by hand.
            </p>
            <p>
              Tasks also build the home. Mention the fridge and the kitchen in a
              task, and Domis creates the item and the space, linked to the
              task. A sparse profile that grows with use is better than an empty
              one nobody fills in.
            </p>
            <p>
              <strong className="text-ink">
                To make the case for video to task, I built a working prototype.
              </strong>{" "}
              A tenant films the problem and talks it through. Domis watches the
              video, writes the title, picks key frames, tags the category and
              room, and adds safety notes. It was an unstyled technical build,
              and it got the feature approved, designed and into QA.
            </p>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <DomisShots
          variant="phone"
          caption="The working prototype, and the shipped tenant design."
          shots={[
            { src: "video-prototype.jpg", alt: "Video to task prototype: Show Domis the problem, record a video", width: 848, height: 1608 },
            { src: "user-tenant.webp", alt: "Tenant report: video of a leak under the sink, with the task Water leaking under kitchen sink written by Domis", width: 858, height: 1752 },
          ]}
        />
      </Reveal>

      <section className="dcs-col dcs-block">
        <Reveal>
          <p className="dcs-heading site-subheading text-ink">
            What the team said
          </p>
          <DomisQuotes />
          <div className="site-body text-ink-muted">
            <p>
              From the design thread on the prototype, November 2026. Before
              launch, the team also asked for safeguards on suggested steps,
              such as no DIY steps for electrical work.
            </p>
          </div>
          <p className="dcs-heading site-subheading text-ink ddf-subhead-gap">
            From prototype to production
          </p>
          <DomisQA
            items={[
              {
                q: "Does the manager have to watch the whole video?",
                a: "No. Domis marks the key moments, and tapping one jumps the video there.",
              },
              {
                q: "How long can a video be?",
                a: "A 90-second cap keeps uploads fast and processing costs down. Recording stops itself at 1:30.",
              },
              {
                q: "What if the tenant has no signal?",
                a: "Send works offline. The report waits in the list and sends on its own.",
              },
              {
                q: "Can people edit what Domis writes?",
                a: "Yes. Everything lands in the regular task fields, so any of it can change before saving.",
              },
            ]}
          />
        </Reveal>
      </section>

      <Reveal>
        <DomisShots
          variant="wide"
          caption="The report lands in the manager’s list with the sender on the first line. Review opens the task with the video, its key moments and an editable note."
          shots={[
            { src: "manager-inbox.webp", alt: "Domis+ task list with a new task from a tenant waiting for review", width: 2522, height: 1518 },
            { src: "manager-review.webp", alt: "Task review with the tenant video, key moment thumbnails and timestamped notes", width: 2522, height: 1518 },
          ]}
        />
      </Reveal>

      <section className="dcs-col dcs-block">
        <Reveal>
          <DomisLadder
            title="How much should Domis decide?"
            steps={[
              { name: "Manual", text: "Tenants text, and the manager types the task. Typing stays as the fallback under the camera.", state: "past" },
              { name: "Assisted", text: "Video to task writes the task, and the manager reviews it.", state: "now" },
              { name: "Fully automated", text: "Domis diagnoses and sends a pro on its own. It is only as good as the diagnosis, and a wrong one sends the wrong pro.", state: "future" },
            ]}
          />
        </Reveal>
      </section>

      {/* ─── Triage ─── */}
      <hr className="dcs-rule" />

      <section id="triage" className="dcs-col dcs-block">
        <Reveal>
          <p className="dcs-heading site-chapter-heading text-ink">
            Triage
          </p>
          <div className="site-body text-ink-muted">
            <p>
              Everything so far is about getting reliable information in.
              Triage is where it pays off across many homes, and where the
              complexity is.
            </p>
            <p className="font-medium text-ink">
              &ldquo;I want to see what needs attention across all my places in
              one view, so I&rsquo;m not the one keeping it all in my
              head.&rdquo;
            </p>
            <p>
              Our Domis+ research was with landlords who own a few homes, often
              their own plus long-term rentals. They text their tenants, keep a
              spreadsheet they find daunting, and handle maintenance at a
              distance. They want one place for all of it.
            </p>
            <p>I explored three layouts.</p>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <DomisShots
          variant="wide"
          caption="One home at a time hides problems in other homes. Widgets per property are good for monitoring, but weaker for deciding what to do next. One list of tasks across homes, ordered by time, is built for getting today’s work done, so it won."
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
              Reviews with property managers, owners and a handyman showed that
              what comes first depends on each home and the people involved. So
              Domis gives context and tools, and managers decide. The list puts
              time-sensitive tasks first, then tasks that involve another
              person, then core and emergency systems. Stars and filters let
              managers change the view.
            </p>
            <p>
              Each earlier part feeds this view. Setup means every property and
              its systems exist from the address alone, so triage can sort by
              core systems. Item capture means a task can name the actual
              appliance. Tenant tasks arrive with frames and timestamps instead
              of a vague text.
            </p>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <DomisShots
          variant="wide"
          caption="Triage across 100 properties: the leak reported today is at the top, with the tenant’s video ready to review."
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
          <DomisStats />
          <div className="site-body text-ink-muted">
            <p>
              Required setup steps went from five to one. More than 200 homes
              have been set up. Tasks created from video carry three times the
              detail of typed ones. Each number shows something different: less
              effort, early adoption, and richer tasks.
            </p>
          </div>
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
              Each layer of Domis rests on the one below. Manual fields are
              still the fallback that always works. Label scanning and a basic
              address setup were the first steps toward less typing. Today&rsquo;s
              flows read a photo, an address or a video and fill in what they
              can.
            </p>
            <p>
              <strong className="text-ink">
                The top is open on purpose.
              </strong>{" "}
              Scanning a whole room, building the whole home, or booking the fix
              only become worth shipping when they are reliable enough not to
              create cleanup work.
            </p>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <DomisMoreCards />
      </Reveal>
    </DomisLiveFonts>
  );
}
