import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "../case-study.module.css";

export const metadata: Metadata = {
  title: "LOOT — Interactive 3D Merch Storefront — John Gulliver",
  description:
    "Case study: LOOT, a self-directed 3D merch storefront built with vanilla JavaScript, Three.js, keyboard controls, reduced-motion fallbacks, and a local test checkout.",
  alternates: { canonical: "/work/loot/" },
};

export default function LootCaseStudy() {
  return (
    <main className={styles.page} id="top">
      <a className={styles.skip} href="#loot-brief">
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
          <p className={styles.eyebrow}>Case study 01 / Interactive commerce</p>
          <h1 className={`${styles.title} ${styles.titleLoot}`}>
            <span className={styles.titleLine}>Loot</span>{" "}
            <span className={styles.titleAccent}>the drop is the demo.</span>
          </h1>
          <p className={styles.summary}>
            A game-like merch storefront where one stage holds four products, the
            keyboard is a real way to browse, and every 3D model has a fallback.
          </p>
        </header>

        <dl className={styles.meta}>
          <div className={styles.metaItem}>
            <dt>Role</dt>
            <dd>Design &amp; frontend, solo</dd>
          </div>
          <div className={styles.metaItem}>
            <dt>Stack</dt>
            <dd>HTML, CSS, vanilla JS, Three.js</dd>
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
            href="https://dekuding1129.github.io/merch-game/"
            target="_blank"
            rel="noreferrer"
          >
            View live site <span aria-hidden="true">↗</span>
          </a>
          <a
            className={styles.action}
            href="https://github.com/Dekuding1129/merch-game"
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
              src="/project-previews/loot.webp"
              alt="Screenshot of the LOOT storefront showing a dark product inspection stage with a garment, product navigation, and purchase controls."
              width={1440}
              height={1000}
              sizes="(max-width: 1100px) 100vw, 1012px"
              priority
            />
          </div>
          <figcaption className={styles.caption}>
            <span>LOOT storefront / product inspection stage</span>
            <span>1440 × 1000</span>
          </figcaption>
        </figure>

        <div className={styles.content}>
          <section className={styles.section} aria-labelledby="loot-brief">
            <p className={styles.sectionLabel}>
              <span>01</span> The brief
            </p>
            <div className={styles.sectionBody}>
              <h2 className={styles.sectionTitle} id="loot-brief">
                A storefront that plays like a game.
              </h2>
              <p className={styles.lead}>
                I set this brief for myself: make browsing merch feel like equipping
                gear in a game, not scanning a grid of cards.
              </p>
              <p>
                LOOT is a self-directed concept for a four-piece Mizrach Pinaz drop.
                The catalogue is deliberately small, because the point was not to
                prove I could render a hundred SKUs. It was to make one product
                inspection feel tactile: choose an item, rotate it, look at the top,
                side, and bottom, pick a size, and move it into an inventory.
              </p>
              <p>
                The page also had to end somewhere. Rather than stopping at a
                decorative cart, I built a delivery-details flow and a local test
                checkout so the interaction has a complete shape. No real payment is
                taken, and the interface says so.
              </p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="loot-decisions">
            <p className={styles.sectionLabel}>
              <span>02</span> Constraints &amp; decisions
            </p>
            <div className={styles.sectionBody}>
              <h2 className={styles.sectionTitle} id="loot-decisions">
                Four decisions that shaped the build.
              </h2>
              <div className={styles.decisionGrid}>
                <article className={styles.decision}>
                  <span className={styles.decisionNum}>01</span>
                  <h3>Vanilla JS, local assets</h3>
                  <p>
                    There is no React, no bundler, and no component library. The page
                    is <strong>index.html</strong>, one stylesheet, and a{" "}
                    <strong>viewer.js</strong> state module. Three.js, GLTFLoader, and
                    DecalGeometry are vendored into the repo. That keeps the deploy
                    static, but it means every transition is explicit: selecting a
                    product updates the list, stage number, name, price, specs, size
                    options, inventory affordance, ticker, and mobile dock from one
                    function.
                  </p>
                </article>

                <article className={styles.decision}>
                  <span className={styles.decisionNum}>02</span>
                  <h3>One stage, four renderers</h3>
                  <p>
                    The shirt, tumbler, hoodie, and keychain each have their own local
                    3D module, but they share one canvas stage. The hoodie is the
                    deepest case: it loads a GLB, swaps in a fabric material, projects
                    the front print with DecalGeometry, and splits the drawstrings into
                    pivots with a small spring simulation so they swing when the
                    garment rotates.
                  </p>
                </article>

                <article className={styles.decision}>
                  <span className={styles.decisionNum}>03</span>
                  <h3>Keyboard is not an afterthought</h3>
                  <p>
                    W and S cycle products, the arrow keys rotate the active model in
                    12-degree steps, and E adds the current item. The handler checks
                    whether focus is inside an input, select, button, or editable
                    element first, so typing a delivery address does not spin a hoodie.
                    Top, Side, and Bottom are real buttons with{" "}
                    <strong>aria-pressed</strong>, not decorative hotspots.
                  </p>
                </article>

                <article className={styles.decision}>
                  <span className={styles.decisionNum}>04</span>
                  <h3>Failure is part of the design</h3>
                  <p>
                    If a model fails to load, the stage falls back to a static product
                    image; if that is missing, it falls back to an SVG placeholder.
                    Reduced-motion users skip the inertia and snap animation, and{" "}
                    <strong>?motion=full</strong> gives me a way to demo the full
                    movement without changing the OS setting.
                  </p>
                </article>
              </div>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="loot-built">
            <p className={styles.sectionLabel}>
              <span>03</span> How it was built
            </p>
            <div className={styles.sectionBody}>
              <h2 className={styles.sectionTitle} id="loot-built">
                One small state machine, wrapped around a 3D stage.
              </h2>
              <p className={styles.lead}>
                The architecture is small enough to hold in my head. That was the
                point.
              </p>
              <p>
                <strong>viewer.js</strong> owns the catalogue and the interaction
                state. Each product record carries its price, options, specs, fallback
                image, and renderer key. A single{" "}
                <strong>selectProduct()</strong> function updates the surrounding UI,
                resets orientation, and hands the active product to the matching 3D
                module. Pointer input uses a trackball projection, so dragging feels
                like turning an object rather than scrubbing a slider; releasing the
                pointer passes the remaining velocity into an inertia step.
              </p>
              <p>
                The view controls are a separate path. Pressing Top, Side, or Bottom
                stops inertia, resets physics, and slerps the model to a fixed
                orientation over 520 ms. That sounds like a small detail, but it is the
                difference between a demo and an inspection tool: you can return to the
                same angle every time.
              </p>
              <p>
                The purchase flow is intentionally bounded. BUY requires a size or
                option, opens a delivery form with Philippine region, city, barangay,
                and postal fields, shows an order review, then creates a local test
                payment session. The modal labels the flow as a local test and states
                that no payment will be taken.
              </p>

              <dl className={styles.facts}>
                <div className={styles.fact}>
                  <dt>Shell</dt>
                  <dd>index.html, css/style.css, js/viewer.js</dd>
                </div>
                <div className={styles.fact}>
                  <dt>3D layer</dt>
                  <dd>
                    Four local modules; vendored Three.js, GLTFLoader, DecalGeometry
                  </dd>
                </div>
                <div className={styles.fact}>
                  <dt>State</dt>
                  <dd>
                    Active product, orientation, inventory, delivery details, test
                    payment session
                  </dd>
                </div>
                <div className={styles.fact}>
                  <dt>Verification</dt>
                  <dd>node --test tests/*.test.js</dd>
                </div>
              </dl>

              <p>
                Verification is a Node suite, not a browser E2E framework. Eleven
                test files cover catalogue rules, view-control wiring, drawstring
                physics constants, theme contracts, and the local payment endpoints.
                Some are source-level assertions; the physics and runtime checks also
                ship small HTML harnesses. That is enough to catch regressions in the
                interaction contracts, but it is not a substitute for a real device
                pass.
              </p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="loot-access">
            <p className={styles.sectionLabel}>
              <span>04</span> Accessibility &amp; performance
            </p>
            <div className={styles.sectionBody}>
              <h2 className={styles.sectionTitle} id="loot-access">
                Accessible by construction. Not yet audited.
              </h2>
              <p className={styles.lead}>
                The source has a real accessibility layer. It has not had an expert
                review.
              </p>
              <ul className={styles.checkList}>
                <li>
                  <span className={styles.tick} aria-hidden="true">
                    +
                  </span>
                  <span>
                    Every product action has a keyboard equivalent, and the shortcuts
                    are suppressed inside form controls.
                  </span>
                </li>
                <li>
                  <span className={styles.tick} aria-hidden="true">
                    +
                  </span>
                  <span>
                    The stage reports loading with <strong>aria-busy</strong> and a
                    status message; the inventory and toast use live regions; the view
                    buttons expose their pressed state.
                  </span>
                </li>
                <li>
                  <span className={styles.tick} aria-hidden="true">
                    +
                  </span>
                  <span>
                    Buttons and selects have focus-visible outlines, and the purchase
                    controls and product list meet a 44px minimum height. The three
                    compact view buttons are 34px on desktop, which I would flag in an
                    audit.
                  </span>
                </li>
                <li>
                  <span className={styles.tick} aria-hidden="true">
                    +
                  </span>
                  <span>
                    <strong>prefers-reduced-motion</strong> removes the inertia and
                    snap animation; the CSS also collapses transitions and animations.
                  </span>
                </li>
                <li>
                  <span className={styles.tick} aria-hidden="true">
                    +
                  </span>
                  <span>
                    The layout has explicit breakpoints at 980px and 700px, with a
                    mobile purchase dock that appears when the main BUY control is out
                    of view.
                  </span>
                </li>
              </ul>
              <p>
                The main performance risk is weight, not JavaScript execution. The
                hoodie model data is a roughly 9.5 MB JavaScript asset, and the product
                images are large. I render only the active product and cap{" "}
                <strong>devicePixelRatio</strong> at 2, but I have not measured LCP or
                INP on a mid-range Android. I would also verify WebGL behavior in
                Safari and Firefox, and test whether the canvas label gives a
                screen-reader user enough information without sight.
              </p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="loot-status">
            <p className={styles.sectionLabel}>
              <span>05</span> Honest status
            </p>
            <div className={styles.sectionBody}>
              <h2 className={styles.sectionTitle} id="loot-status">
                What I can and cannot claim.
              </h2>
              <div className={styles.honest}>
                <p className={styles.honestLabel}>Status / 2026</p>
                <h3 className={styles.honestTitle}>
                  It is live. It is not validated.
                </h3>
                <p>
                  <strong>
                    There is no analytics, no event tracking, and no client or user
                    feedback recorded in this repo.
                  </strong>{" "}
                  I cannot tell you conversion rate, drop-off, average inspection
                  time, or whether anyone outside me has completed the checkout flow.
                  The only claims I can make are about what the code does.
                </p>
                <p>
                  The checkout is a demo by design: it records a test order and creates
                  a local payment session. It does not process real money. That is a
                  scope decision, not a finished commerce system.
                </p>
                <p className={styles.nextTitle}>What I would do next</p>
                <ol className={styles.nextList}>
                  <li>
                    <span className={styles.nextNum}>01</span>
                    <span>
                      Add privacy-friendly analytics with a short event list: product
                      selected, view snapped, size chosen, checkout started, checkout
                      completed. No personal data, no session replay.
                    </span>
                  </li>
                  <li>
                    <span className={styles.nextNum}>02</span>
                    <span>
                      Profile the 3D path on a throttled mid-range Android: compress
                      or stream the hoodie asset, lazy-load models on intent, and set a
                      performance budget for LCP and INP.
                    </span>
                  </li>
                  <li>
                    <span className={styles.nextNum}>03</span>
                    <span>
                      Run a keyboard-only and screen-reader pass on the full purchase
                      flow, then publish the results &mdash; including the parts that
                      fail.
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
