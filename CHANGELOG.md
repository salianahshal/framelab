# Changelog

All notable changes to Framelab. Versions are released together across the four
packages, so one entry covers `framelab`, `@framelab/server`,
`@framelab/babel-plugin` and `@framelab/canvas`.

## 0.5.0

### Attribute editing

Select an image and the inspector shows its `src` and `alt`; a link shows
`href` and `target`; an input shows its `placeholder`. Typing a new value
lands in the source like any other edit, clearing the field removes the
attribute, and `⌘Z` restores it — the write replaces the value's bytes and
nothing else.

The same refusal posture as classNames applies. Only attributes that carry
content or destination are on the allowlist (`src`, `href`, `alt`, `title`,
`placeholder`, `aria-label`, `target`, `rel`); `onClick`, `value`, `id` and
the rest of the behaviour-carrying surface are refused by name, and an
expression value like `src={heroImage}` is shown locked instead of being
overwritten, because that is an import, not a string.

- Over MCP this is `update_attribute`, with the current values reported by
  `get_element` and `get_selection` under `attrs`, so an agent can swap an
  image or retarget a link without touching anything else on the line.
- `/update` takes an `attributes` patch (`{ "src": "/new.png", "alt": null }`)
  alongside `edits` and `textContent`, and the element payloads in snapshots
  and `/selection` carry `attrs`.

Found by the landscape research: no competing tool documents attribute
editing at all — their element-to-source loops stop at styles and text.

### Typed and dragged values land on your tokens

The README opens on `28px` being written as `gutter`. `fix_drift` did that; the
canvas did not. Typing `28px` wrote `p-[28px]`, and dragging went from `p-6` to
`p-7`, because a named token sorted before every number instead of by its size.

- A size, radius or colour typed into the inspector is written as the token it
  belongs to, with the same matching `fix_drift` uses. `[28px]` in brackets
  stays literal. When two project tokens share the value, neither is picked.
  Font sizes stay as typed, because a Tailwind size token also sets the line
  height.
- Dragging and the arrow keys step through tokens in order of size. Where your
  token and a stock step are the same size, the step is yours.
- A radius typed as `14px` used to write `rounded-14px`, which is not a class.

### Nothing leaves your machine

The canvas loaded its typeface from Google Fonts, so opening it made a request
to a third party — from a tool that says "local only". Geist now ships inside
`@framelab/canvas` under the SIL Open Font License, and the canvas looks the
same offline. A browser check fails if the canvas ever contacts another host.

### Docs

The README now shows the product before it explains it: it opens on the diff
a padding drag produces, walks the quick start and the editing loop step by
step, and draws the architecture and the MCP handshake as diagrams GitHub
renders instead of ASCII art. The editable surfaces (styles, text,
attributes, structure, drift) each have their own section, the MCP tools are
grouped by what they're for, and the development/fixture detail is folded
away for people who aren't working on Framelab itself.

One correction: the README opened on dragging a padding "handle". What you
drag is the padding value in the inspector, which steps through your own
spacing scale.

### Fixed

- `fix_drift` ignored transparency, so `bg-[#6e56cf80]` was rewritten to a solid
  `bg-brand`. A see-through colour no longer matches a solid token.
- `fix_drift` rewrote `rounded-[4px]` as `rounded-DEFAULT`, which Tailwind does
  not generate. It now writes `rounded`.

Found by running Framelab against a real Next.js + Tailwind v4 + shadcn/ui
application for the first time, rather than against its own fixtures:

- The startup diagnostic reported a fully tagged app as having nothing to
  edit, whenever the app redirected. Auth middleware, locale prefixes and
  trailing-slash normalisation all redirect, so this affected a large share of
  real projects: the probe treated the 307 as the page, read an empty body,
  and concluded the Babel plugin had not run. It now follows redirects, gives
  up on a loop, and resolves script URLs against the page it actually landed
  on rather than the one it asked for.
- `framelab init` printed CommonJS wrapping instructions at projects whose
  `next.config` is TypeScript or ESM, where `require()` is not available. It
  now matches the file's own module syntax.

## 0.4.0

### App Router

Framelab works on the App Router, on Next.js 16.3 and later. Server components
are editable too — the plugin already tagged their JSX, and the tags reach the
streamed HTML; what was missing was only a way to get the click runtime into
the browser, since the runtime was inlined into `pages/_app` and App Router
projects have no such file.

Next.js 16.3 added `instrumentationClientInject`, a list of modules imported
on the client before hydration, which its docs describe as intended for
`next.config.js` plugins. `framelab init` now wraps your config:

```js
const { withFramelab } = require('@framelab/babel-plugin/next');
module.exports = withFramelab({});
```

The wrapper appends rather than replaces, so it composes with other config
wrappers in any order, and it is inert outside development.

- The runtime is now a real module (`@framelab/babel-plugin/client`) rather
  than only a string. The Babel path reads that same file back off disk, so
  the two delivery paths cannot drift apart.
- `init` no longer tells you to install `@babel/runtime` on Next.js 16, which
  does not need it.
- The startup diagnostic no longer missed a runtime that Turbopack had placed
  in a `node_modules_<hash>` chunk — it was preferring chunks whose names
  contain "client", which on Next.js 16 matches several framework chunks and
  not the one that matters. It now checks every script, in parallel.

### Saying what it does

The pitch described implementations rather than consequences. Nobody asks for
a "byte-clean diff"; people ask to see a change before keeping it, and for a
spacing nudge to land as `p-gutter` instead of a pixel value. Both already
worked. The README and the site now lead with those, and say plainly that
clicking a swatch is a deterministic edit with no model in the loop.

### Fixed

- Turbopack works, and 0.3.0's notes said it didn't. Next.js 16 configures
  `babel-loader` automatically when it finds a Babel config and runs Babel
  alongside SWC rather than instead of it, so `framelab init` does not cost
  you Turbopack. The claim that it did described Next.js 15.

### Internal

- A browser suite drives the canvas against a Tailwind v4 project
  (`npm run test:v4 --workspace @framelab/canvas`). Everything about v4 was
  covered at the unit level; nothing proved the resolved tokens reached the
  inspector.
- Element ids are derived from each node's own position, so the two transform
  passes the App Router performs over a shared module agree — verified on
  Next.js 16.4, and pinned with tests. A per-file counter would have diverged
  and selected the wrong element after hydration.

## 0.3.0

### Tailwind v4

Framelab reads the design system from `@theme` blocks in CSS, not just
`tailwind.config.{js,ts}`. v4 deleted the config file, so on a v4 project every
theme-aware feature used to fall back to stock Tailwind without saying so: the
inspector showed a generic palette, `update_styles` validated against the wrong
tokens, and `find_drift` had nothing to match against.

The v3 and v4 readers return the same token shape, so nothing downstream
branches on the Tailwind major.

- `@theme inline` is resolved through `:root`, which is what shadcn/ui
  generates — tokens there are `var()` references, useless as a swatch until
  resolved. `.dark` overrides are kept separate.
- `calc()` is evaluated, so shadcn's `calc(var(--radius) - 4px)` radius scale
  produces real values instead of none.
- The numeric spacing scale is derived from the `--spacing` multiplier, so
  `p-[16px]` is recognised as `p-4` on a project that never declares
  `--spacing-4`.
- oklch and hsl are converted to hex, so `text-[oklch(0.145_0_0)]` — the shape
  people write on v4 — matches a token instead of being ignored.
- Editing any stylesheet that fed the theme reloads it, `@import`s included,
  the way editing `tailwind.config.js` does on v3.

### Diagnosing a dead canvas

`framelab start` now says which half of the setup is missing when nothing is
clickable. Tagging and runtime injection fail independently and used to look
identical from the outside: the app serves, the canvas connects, elements
render, nothing responds.

It names the missing half — an absent Babel config, a config that doesn't list
the plugin, an unset `NEXT_PUBLIC_FRAMELAB`, or an App Router project with no
`pages/_app` for the runtime to live in — and stays silent on a healthy app.

### Fixed

- An unresolvable `tailwindcss` install no longer hides a v4 theme. The
  version check gated the CSS path, so under pnpm, Yarn PnP, or a monorepo
  that hoists `tailwindcss`, framelab reported no design system for a project
  that plainly had one.
- `loadTheme` silently returned no tokens for a relative root directory,
  because `require()` reads a relative path as a module specifier.

### Docs

- Corrected why App Router elements aren't clickable. Server components are
  not skipped by the plugin — every file's JSX is tagged; what's missing is a
  `pages/_app` for the click runtime.

### Internal

- `examples/test-next-app-v4` is a Tailwind v4 fixture app, and the CLI package
  has a test suite for the first time.

## 0.2.0

### Duplicating

Select an element and press `⌘D`, or use the copy button in the inspector
header. The element and everything inside it are copied in as the next sibling,
indented to match, and the copy becomes the selection so the next edit lands on
it. `⌘Z` removes it again.

It is the quickest way to add a card to a grid or a row to a list: duplicate,
then retype the text. Over MCP it is `duplicate_element`, which hands back the
copy's id so an agent's next edit is unambiguous.

### Design-system drift detection

`bg-[#6e56cf]` and `bg-brand` render the same pixels. Only one of them moves
when the token does.

Every hardcoded value is compared against `tailwind.config` and reported when a
token already covers it. Units are normalised, so `p-[16px]` matches a `4` that
resolves to `1rem`, and a token you named yourself wins over a stock Tailwind
step of the same value. Genuine one-offs are left alone.

- This needed the theme reader to expose resolved token *values*, not just
  their names — the question is the reverse of the usual one: not "what is
  `gutter`?" but "is this `1.75rem` something I already have a name for?"
- Over MCP, `find_drift` reports and `fix_drift` applies, so an agent can clean
  a whole codebase in one pass.

The MCP server went from thirteen tools to sixteen.

## 0.1.0

Initial release. Click an element in your running Next.js + Tailwind app and
restyle it, rewrite its text, reorder or delete it — with the change written
back into your source file rather than into a stylesheet or a cloud sandbox.

### Editing

- **Order-preserving class engine.** Only the tokens you actually changed are
  rewritten. Class order, unrecognised utilities, variants and comments all
  survive, so `git diff` stays reviewable.
- **Template-literal `className`s.** `` `p-4 ${ring}` `` is editable and the
  `${…}` keeps its exact position. `cn()`, `clsx()`, `twMerge()` and `cva()`
  are handled through their first string argument.
- **Responsive and state styles are values, not strings.** Pick `md` or
  `hover` in the inspector and edit that variant directly; base styles stay
  put.
- **Theme-aware.** Colours, spacing and radii come from your own
  `tailwind.config`, so you edit in `brand` and `card`.
- Reorder siblings, delete an element and its subtree, and undo or redo any of
  it. Every write is re-parsed before it lands: a change that would break the
  file is refused and the file left untouched.

### For agents

An MCP server with thirteen tools, so Claude Code, Cursor, Continue or Windsurf
get the same token-aware editing the canvas uses. `get_selection` answers "what
is the user pointing at?", and `update_styles` validates against your
`tailwind.config` rather than emitting a class Tailwind silently drops.

### Local only

The sync server binds to loopback, refuses cross-origin requests, and rejects
paths outside your project. No account, no upload, no sandbox — changes land as
ordinary working-tree edits.

### Fixed

- The selection outline stayed glued to its element during scroll and resize.
