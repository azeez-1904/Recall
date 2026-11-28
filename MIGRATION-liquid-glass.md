# Liquid Glass UI migration plan for Recall

What it would take to use the real `bilalgursen/liquid-glass` components on `/new`,
instead of the hand built approximation. Written so you can decide before committing.
Nothing in here has been applied to the app.

## Where things stand today (verified)

From Recall's own `package.json` and the library repo:

- Recall runs **React 18.2** and **Tailwind CSS 3.4**, as a Base44 app on the **free tier**,
  with `.jsx` files and shadcn / Radix components. It already has `three` 0.171 and an `@/` alias.
- The library needs **React 19**, **Tailwind CSS v4**, a TSX setup, and an `@/` alias.
  Its components are drawn in **WebGL2**. Most of them also need the `@ui-sdk/core` and
  `@ui-sdk/react` beta packages, and the slider, switch and checkbox need `three` as well.
  A handful (`GlassCard`, `GlassBadge`, `GlassButtonGroup`, `GlassActionButton`,
  `GlassSlideToConfirm`) have no npm dependencies beyond the copied files.
- The author's first rule is to copy the component files exactly and never port, simplify
  or rename them, because the look depends on exact constants.

## The one hard prerequisite

Installing npm packages (the `@ui-sdk` beta, plus the version bumps) is blocked on the
Base44 free tier. The sandbox and dependency tools require the **Base44 Builder plan** or
above. So before any step below, the app has to move to a Builder plan, or the build has to
run somewhere packages can be installed and then be deployed. Everything else depends on this.

## The work, in phases

**Phase 0. Safety net.** Work on a branch, leave the live `/welcome` and `main` untouched,
take a Base44 checkpoint first.

**Phase 1. React 18 to 19.** Bump `react`, `react-dom` and their types to 19. The stack's
main libraries already support 19: Radix UI, framer-motion 11, and react-router-dom 7 all run
on it, and shadcn updated its components for 19 (they dropped `forwardRef` and adjusted types).
Expect small fixes around ref handling and any removed React APIs. Lowest risk of the three.

**Phase 2. Tailwind 3 to 4.** The biggest and riskiest step, because it touches every page,
not just `/new`. Tailwind v4 is a major version: configuration moves out of `tailwind.config.js`
into CSS (`@import "tailwindcss"` and `@theme`), the default ring width changes from 3px to 1px,
borders need an explicit color, `tailwindcss-animate` is replaced by `tw-animate-css`, and
colors move to OKLCH. The official codemod (`npx @tailwindcss/upgrade`) handles most of it and
shadcn has a v4 path, but teams report visual regressions in rings, borders, radius and colors
that need a manual pass. Plan to recheck all 26 pages, not only the landing.

**Phase 3. Install the library's dependencies.** Add `@ui-sdk/core` and `@ui-sdk/react` at the
exact beta versions the install pins, and bump `three` to the version the controls want. These
are beta packages: pin them and expect occasional churn.

**Phase 4. Add the glass.** Copy the component files byte for byte into
`components/liquid-glass/`, keep them as TSX, and wire `GlassButton`, `GlassCard` and the
`Switch` into `/new`. Styling stays through props, `className` and the `--glass-tint` variable,
per the author's rule.

**Phase 5. QA.** The effect is WebGL2: full refraction in Chrome and Chromium, a frosted
fallback in Safari and Firefox. Test desktop and mobile, watch performance since the glass
samples the DOM behind it, and confirm the rest of the app still looks right after the Tailwind
change.

## Risks, honestly

- **Tailwind v4 is the real risk.** It is an app wide change and the most likely source of
  regressions far from `/new`. Mitigation: branch, lean on the codemod, then eyeball every page.
- **`@ui-sdk` is in beta.** Pin versions. A later release may change behaviour.
- **A Base44 build cannot be fully tested here.** The loop is deploy, then check the live URL,
  which is slower and less safe than a local build. Doing the migration in the GitHub repo with
  a real local build first, then bringing it to Base44, reduces this.
- **React 19** is the safest of the three, since the stack already supports it.

## Rough effort (estimate, not sourced)

- Phase 0: under an hour.
- Phase 1 (React 19): about half a day, mostly testing.
- Phase 2 (Tailwind v4): one to two days including a full visual pass across all pages. This
  dominates the estimate.
- Phases 3 and 4 (install and wire the glass): about half a day.
- Phase 5 (QA): about half a day.

Call it three to four focused days, plus the Builder plan cost, with Tailwind v4 as the swing
factor.

## A smaller alternative

If the goal is mainly the look on `/new` and not the exact engine, the vendored SVG glass
already rendered gives real refraction and a chromatic rim in Chrome, a frost elsewhere, with no
migration, no new dependencies, and an on / off toggle. It ships today. The real library is the
right call if you want the exact components, across the whole app, over time.

## Recommended path

1. Decide on the Builder plan, since nothing else can start without it.
2. Run the migration in the GitHub repo first, where the build can be tested, in the phase order
   above.
3. Bring the upgraded app to Base44 and wire the glass into `/new` last.
