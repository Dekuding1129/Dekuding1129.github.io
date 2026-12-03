import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "../case-study.module.css";

export const metadata: Metadata = {
  title: "Empower Everywhere — Campaign Site Case Study — John Gulliver",
  description:
    "Case study: Empower Everywhere, a single-file campaign site for Filipino youth online learning, built with HTML, CSS, inline SVG, and a Filipino-first editorial system.",
  alternates: { canonical: "/work/empower-everywhere/" },
};

export default function EmpowerEverywhereCaseStudy() {
  return (
    <main className={styles.page} id="top">
      <a className={styles.skip} href="#empower-brief">
        Skip to case study
      </a>

      <header className={styles.topbar}>
        <Link className={styles.brand} href="/" aria-label="John Gulliver, home">
          JG<span>.</span>
        </Link>
        <div className={styles.topbarActions}>
          <span className={styles.topbarNote}>Case study / 2026</span>
          <Link className={styles.topbarLink} href="/#work">
            All work <span aria-hidden="true">↖</span>
          </Link>
        </div>
      </header>

      <article className={styles.shell}>
        <header>
          <p className={styles.eyebrow}>Case study 02 / Campaign site</p>
          <h1 className={styles.title}>
            <span className={styles.titleLine}>Empower</span>{" "}
            <span className={styles.titleLine}>Everywhere</span>{" "}
            <span className={styles.titleAccent}>para sa lahat.</span>
          </h1>
          <p className={styles.summary}>
            A single-file campaign page for Filipino youth online learning, built
            around a loud editorial system, a Filipino-first voice, and content that
            admits what it is.
          </p>
        </header>

        <dl className={styles.meta}>
          <div className={styles.metaItem}>
            <dt>Role</dt>
            <dd>Design, copy &amp; frontend, solo</dd>
          </div>
          <div className={styles.metaItem}>
            <dt>Stack</dt>
            <dd>HTML, CSS, vanilla JS, inline SVG</dd>
          </div>
          <div className={styles.metaItem}>
            <dt>Year</dt>
            <dd>2026</dd>
          </div>
          <div className={styles.metaItem}>
            <dt>Status</dt>
            <dd>Live concept</dd>
          </div>
        </dl>

        <div className={styles.actions}>
          <a
            className={`${styles.action} ${styles.actionPrimary}`}
            href="https://dekuding1129.github.io/empower-everywhere/"
            target="_blank"
            rel="noreferrer"
          >
            View live site <span aria-hidden="true">↗</span>
          </a>
          <a
            className={styles.action}
            href="https://github.com/Dekuding1129/empower-everywhere"
            target="_blank"
            rel="noreferrer"
          >
            Source on GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>

        <figure className={styles.figure}>
          <div className={styles.frame}>
            <Image
              className={styles.image}
              src="/project-previews/empower-everywhere.webp"
              alt="Screenshot of the Empower Everywhere homepage with a butter-yellow hero, oversized uppercase headline, and student spotlight card."
              width={1440}
              height={1000}
              sizes="(max-width: 1100px) 100vw, 1012px"
              priority
            />
          </div>
          <figcaption className={styles.caption}>
            <span>Empower Everywhere / hero and student spotlight</span>
            <span>1440 × 1000</span>
          </figcaption>
        </figure>

        <div className={styles.content}>
          <section className={styles.section} aria-labelledby="empower-brief">
            <p className={styles.sectionLabel}>
              <span>01</span> The brief
            </p>
            <div className={styles.sectionBody}>
              <h2 className={styles.sectionTitle} id="empower-brief">
                A campaign, not a product tour.
              </h2>
              <p className={styles.lead}>
                Make online learning feel possible on a borrowed phone, not like an
                aspiration written for people who already have one.
              </p>
              <p>
                I built Empower Everywhere as a self-directed concept for Filipino
                youth. The page had to do several jobs at once: explain why online
                learning can work, show what it looks like in practice, map five
                possible roles from student to community leader, answer objections, and
                give someone a clear next step. The audience included students,
                teachers, parents, and barangay leaders, so the tone had to stay plain
                and local rather than corporate.
              </p>
              <p>
                Because it is a concept, the hardest part was not layout. It was
                writing with conviction without inventing evidence.
              </p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="empower-decisions">
            <p className={styles.sectionLabel}>
              <span>02</span> Constraints &amp; decisions
            </p>
            <div className={styles.sectionBody}>
              <h2 className={styles.sectionTitle} id="empower-decisions">
                Four decisions that shaped the page.
              </h2>
              <div className={styles.decisionGrid}>
                <article className={styles.decision}>
                  <span className={styles.decisionNum}>01</span>
                  <h3>One document, no build</h3>
                  <p>
                    The entire site is a single <strong>index.html</strong>: inline
                    CSS, inline JavaScript, inline SVG illustrations, two embedded
                    portraits, and no framework or package manager. That makes it
                    trivially deployable and easy to archive. The trade-off is that the
                    document is roughly 2,350 lines and 760 KB; CSS and JavaScript
                    cannot be cached separately, and content edits happen in HTML.
                  </p>
                </article>

                <article className={styles.decision}>
                  <span className={styles.decisionNum}>02</span>
                  <h3>A system, not a pile of sections</h3>
                  <p>
                    The palette is four colors: butter <strong>#FFD84D</strong>,
                    cobalt <strong>#2544F5</strong>, pink{" "}
                    <strong>#FF5A78</strong>, and ink{" "}
                    <strong>#14120F</strong> on paper <strong>#FFF8EA</strong>.
                    Archivo Black carries the display type, Space Grotesk the body,
                    Space Mono the labels. Thick 3px borders, hard offset shadows,
                    rotated stickers, and repeating dot grids give every section the
                    same physical grammar.
                  </p>
                </article>

                <article className={styles.decision}>
                  <span className={styles.decisionNum}>03</span>
                  <h3>Filipino first, English for depth</h3>
                  <p>
                    The hero, primary calls to action, and key lines are in Filipino:
                    &ldquo;Student ngayon. Leader bukas.&rdquo; and &ldquo;Simulan ang
                    landas.&rdquo; English carries the longer explanations. This is not
                    a translation layer bolted on at the end; it is the reading order.
                    A Filipino student should recognize the page before they have to
                    parse it.
                  </p>
                </article>

                <article className={styles.decision}>
                  <span className={styles.decisionNum}>04</span>
                  <h3>Honesty as a content constraint</h3>
                  <p>
                    The three path stories are labeled in the UI as sample stories for
                    this concept. The footer calls the page a concept campaign. There
                    are no fake partner logos, no invented enrollment numbers, and no
                    testimonial presented as real. The design is loud; the claims are
                    not.
                  </p>
                </article>
              </div>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="empower-built">
            <p className={styles.sectionLabel}>
              <span>03</span> How it was built
            </p>
            <div className={styles.sectionBody}>
              <h2 className={styles.sectionTitle} id="empower-built">
                A sequence of arguments, not a stack of features.
              </h2>
              <p className={styles.lead}>
                Nine sections, one visual system, and enough repetition to make the
                page feel like a campaign rather than a brochure.
              </p>
              <p>
                The order is deliberate: hero and student spotlight, a marquee, five
                benefits, a manifesto with a promise card, three collaboration demos,
                three Learn Anywhere scenes, five roles plus a &ldquo;you are
                next&rdquo; card, three sample stories, five FAQs, a closing call to
                action, and the footer. Each section is labeled with{" "}
                <strong>aria-labelledby</strong> and uses a real heading, so the page
                has a navigable outline even though it is visually dense.
              </p>
              <p>
                The place scenes, avatars, icons, underlines, and badge marks are
                inline SVG, so they scale without image requests. The two student
                portraits are embedded as base64 JPEGs, which keeps the page
                self-contained but adds weight to the document. The mobile menu is a
                native <strong>details</strong> element; the script only closes it on
                link click, Escape, or an outside click, and returns focus to the
                summary when Escape is used.
              </p>
              <p>
                The rest of the JavaScript is deliberately small. It updates a
                scroll-progress line with <strong>requestAnimationFrame</strong>, and
                it contains an optional count-up routine that only runs if a{" "}
                <strong>[data-count]</strong> element exists. On this page none do, so
                there are no animated statistics to misread.
              </p>
              <p>
                Responsive behavior is a set of real layout changes, not just scaling:
                the navigation collapses to a details menu, the bento grids stack, the
                role cards go from three columns to two to one, and sticker rotations
                are removed below 640px. The smallest explicit breakpoint is 349px,
                and the type scales with clamp() so the layout is designed to hold at
                360px without horizontal scrolling.
              </p>
              <p>
                There is no test suite. The repository contains the page and a README.
                That is a gap, not a hidden strength.
              </p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="empower-access">
            <p className={styles.sectionLabel}>
              <span>04</span> Accessibility &amp; performance
            </p>
            <div className={styles.sectionBody}>
              <h2 className={styles.sectionTitle} id="empower-access">
                A solid baseline, with unmeasured edges.
              </h2>
              <p className={styles.lead}>
                The page has the structural pieces. It has not been through a formal
                audit.
              </p>
              <ul className={styles.checkList}>
                <li>
                  <span className={styles.tick} aria-hidden="true">
                    +
                  </span>
                  <span>
                    A skip link, a main landmark with <strong>tabindex=&quot;-1&quot;</strong>,
                    labelled sections, decorative SVGs marked{" "}
                    <strong>aria-hidden</strong>, and a visible focus outline.
                  </span>
                </li>
                <li>
                  <span className={styles.tick} aria-hidden="true">
                    +
                  </span>
                  <span>
                    Primary links and buttons use minimum heights of 44px or more, and
                    the mobile menu supports Escape, outside click, and focus return.
                  </span>
                </li>
                <li>
                  <span className={styles.tick} aria-hidden="true">
                    +
                  </span>
                  <span>
                    <strong>prefers-reduced-motion</strong> removes smooth scrolling,
                    the marquee, the spinning badge, and sticker movement.
                  </span>
                </li>
                <li>
                  <span className={styles.tick} aria-hidden="true">
                    +
                  </span>
                  <span>
                    One document means one request for markup, CSS, JavaScript, and
                    most artwork. The only third-party request is Google Fonts.
                  </span>
                </li>
              </ul>
              <p>
                That last point is also the performance trade-off. A single file is
                simple to ship, but it is a large initial HTML payload with no separate
                caching. I have not measured LCP, CLS, or INP, and I have not run a
                contrast audit on the pink-on-paper and cobalt-on-paper combinations.
              </p>
              <p className={styles.asideNote}>
                Next audit: Lighthouse on a throttled mobile profile, a screen-reader
                pass through the mobile menu and FAQ, and a manual contrast check on
                every badge, sticker, and body-copy pairing.
              </p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="empower-status">
            <p className={styles.sectionLabel}>
              <span>05</span> Honest status
            </p>
            <div className={styles.sectionBody}>
              <h2 className={styles.sectionTitle} id="empower-status">
                What this page is, and what it is not.
              </h2>
              <div className={styles.honest}>
                <p className={styles.honestLabel}>Status / 2026</p>
                <h3 className={styles.honestTitle}>
                  A concept campaign, not a school.
                </h3>
                <p>
                  <strong>
                    There is no enrollment system, no form backend, no CMS, and no
                    analytics.
                  </strong>{" "}
                  The calls to action scroll to sections or open a mailto link. I
                  cannot claim signups, completion rates, or learning outcomes,
                  because none of those things exist here.
                </p>
                <p>
                  The three path stories are written scenarios, explicitly labeled as
                  samples. They are not testimonials. The two student portraits in the
                  spotlight are part of the concept presentation, not customer
                  evidence.
                </p>
                <p>
                  The page is also not a finished content system: every edit is an HTML
                  edit, and the document is large enough that a real editorial team
                  would want a CMS and a component layer.
                </p>
                <p className={styles.nextTitle}>What I would do next</p>
                <ol className={styles.nextList}>
                  <li>
                    <span className={styles.nextNum}>01</span>
                    <span>
                      Measure before adding: run Lighthouse and WebPageTest on a
                      mid-range Android over throttled 3G, then decide whether to
                      subset fonts, split the CSS, or move the portraits to responsive
                      images.
                    </span>
                  </li>
                  <li>
                    <span className={styles.nextNum}>02</span>
                    <span>
                      Do an accessibility pass with a screen reader and keyboard only;
                      verify contrast on every color pairing and make sure no
                      decorative <strong>aria-hidden</strong> is hiding meaningful
                      content.
                    </span>
                  </li>
                  <li>
                    <span className={styles.nextNum}>03</span>
                    <span>
                      If the campaign becomes real, add a proper intake flow with a
                      privacy policy and consented, attributed stories &mdash; then wire
                      privacy-friendly analytics to CTA and FAQ interactions.
                    </span>
                  </li>
                </ol>
              </div>
            </div>
          </section>
        </div>

        <footer className={styles.footer}>
          <div>
            <Link className={styles.backLink} href="/#work">
              <span aria-hidden="true">←</span> Back to all work
            </Link>
            <p className={styles.footerNote}>
              Written in 2026. All claims on this page are limited to the public repo
              and the live demo. No client, usage, or outcome data is claimed.
            </p>
          </div>
          <a className={styles.topLink} href="#top">
            Back to top ↑
          </a>
        </footer>
      </article>
    </main>
  );
}
