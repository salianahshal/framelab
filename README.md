<div align="center">

<img src="packages/canvas/logo.svg" alt="Framelab" width="84" height="84">

# Framelab

**Edit your running Next.js app by clicking it.**<br>
The change lands in your source as your own design tokens —<br>
and you see the diff before you keep it.

[![npm](https://img.shields.io/npm/v/framelab?color=e0490d&label=npm)](https://www.npmjs.com/package/framelab)
[![node](https://img.shields.io/node/v/framelab?color=e0490d)](https://nodejs.org)
[![license](https://img.shields.io/badge/license-MIT-e0490d)](LICENSE)

<p>
  <a href="#quick-start"><b>Quick start</b></a> ·
  <a href="#what-you-can-edit"><b>What you can edit</b></a> ·
  <a href="#use-it-from-your-ai-editor-mcp"><b>MCP</b></a> ·
  <a href="#how-it-works"><b>How it works</b></a> ·
  <a href="#commands"><b>Commands</b></a>
</p>

</div>

---

You drag the padding value until the hero looks right. Framelab doesn't write
the pixel value you landed on — it recognises `28px` as your `gutter` token
and edits the real file:

```diff
  <section className="mx-auto max-w-3xl">
-   <h1 className="p-[28px] text-4xl font-semibold">
+   <h1 className="p-gutter text-5xl font-semibold">
      Ship the change
    </h1>
  </section>
```

No cloud, no sandbox, no export step. Click any element, restyle it, rewrite
its text, swap its `src`, delete it, or hand it to your coding agent — the
edit is an ordinary working-tree change you review in a diff panel, and
nothing you didn't touch moves.

## Why Framelab

Nudging a value in dev tools is easy. Getting that nudge into the codebase as
`p-gutter` instead of `padding: 28px` is the part that goes wrong — whether a
person does it by hand or an agent does it for you. Framelab is the last mile.

<table>
<tr>
<td width="33%" valign="top">

**🔍 See it before you keep it**

Every edit lands as a working-tree change, listed in a diff panel in the
canvas. Revert a hunk, revert a file, undo byte-for-byte, or commit — nothing
is applied behind your back.

</td>
<td width="33%" valign="top">

**🎨 Your tokens, not pixels**

Framelab reads your design system — `tailwind.config` on v3, `@theme` blocks
on v4, resolved through `var()`, `calc()` and out of oklch — and writes the
token a value belongs to.

</td>
<td width="33%" valign="top">

**🧬 Surgical diffs**

Only the values you changed are rewritten. Class order, unrecognised
utilities, variants, comments and import order survive, so the diff is small
enough to actually read.

</td>
</tr>
<tr>
<td width="33%" valign="top">

**🔒 Refuses rather than guesses**

A `className` built from a ternary is marked locked, with the reason, instead
of being rewritten into something that happens to parse. Every write is
re-parsed first; a change that would break the file is not made.

</td>
<td width="33%" valign="top">

**🤖 No model in the loop — unless you want one**

Clicking a swatch is a deterministic edit, not a prompt. When you do want an
agent, it gets the same validated path over MCP, so it cannot invent
`bg-embr` or reorder your classes.

</td>
<td width="33%" valign="top">

**🏠 Local only**

No account, no upload, no telemetry. Framelab contacts nothing outside your
machine. The sync server binds to loopback and refuses cross-origin requests
and paths outside your project.

</td>
</tr>
</table>

## Quick start

Framelab attaches to a dev server you're already running.

**1 · Wire up the project** — detects Next.js + Tailwind, writes the Babel
config and `.env` wiring:

```sh
cd your-next-app
npx framelab init
npm install --save-dev @framelab/babel-plugin
```

**2 · Start your app** as you always do:

```sh
npm run dev          # terminal 1 — your app
```

**3 · Start the canvas** in a second terminal:

```sh
npx framelab         # terminal 2 — the canvas
```

**4 · Click something.** The canvas opens on **http://localhost:3133** with
your app inside it. Select any element and the inspector shows its styles,
text and attributes — every change writes straight to your source, and the
diff panel shows exactly what changed.

> [!TIP]
> `framelab` finds your dev server automatically: it probes the port in your
> `dev` script, then 3000–3003, 4000, 5173, 5174 and 8080. Pass
> `--app-url` if yours lives somewhere else.

## What you can edit

If you can see it on the canvas, you can generally edit it. The exception is
anything built from an expression Framelab cannot rewrite without guessing at
behaviour it can't see — those are marked with a lock and the reason, never a
silent failure.

### Styles

Every inspector control is a token edit validated against your theme, written
back into the `className` shape your code already uses:

| className shape | Editable |
| --- | :---: |
| `className="p-4 flex"` | ✅ |
| ``className={`p-4 ${ring}`}`` | ✅ the `${…}` keeps its exact position |
| `className={cn('p-4', active && 'bg-red')}` | ✅ the first string argument |
| `className={clsx(…)}` / `twMerge(…)` / `cva(…)` | ✅ |
| `className={a ? 'p-2' : 'p-4'}` | 🔒 refused, not guessed at |
| `className={styles.root}` | 🔒 |

Type a size or a colour and Framelab writes the token it belongs to: `28px`
becomes `gutter`, `#6e56cf` becomes `brand`. Put it in brackets (`[28px]`) to
keep it literal. If two of your tokens share the value, it is left as you typed
it rather than guessed at.

Responsive and state styles are first-class: pick `md:` or `hover:` in the
inspector and the edit lands on that variant, leaving base styles alone.

### Text

Editable whenever an element's children are plain text. Dynamic children
(`{user.name}`) are reported as such instead of being overwritten.

### Attributes

Select an `img` and the inspector shows its `src` and `alt`; a link shows
`href` and `target`; an input shows its `placeholder`. Type a new value and it
lands in the source like any other edit — swap an image, retarget a link, fix
alt text — and clearing the field removes the attribute. <kbd>⌘Z</kbd> works.

| | |
| --- | --- |
| ✅ Content & destination | `src` `href` `alt` `title` `placeholder` `aria-label` `target` `rel` |
| 🔒 Behaviour — refused by name | `onClick` `value` `id` `ref` … |
| 🔒 Expressions — shown locked | `src={heroImage}` is someone's import, not a string |

### Structure

- **Duplicate** — <kbd>⌘D</kbd> or the copy button. The element and everything
  inside it are copied in as the next sibling, indented to match, and the copy
  becomes the selection so your next edit lands on it. The quickest way to add
  a card to a grid: duplicate, then retype the text.
- **Reorder** — drag an element past a sibling in the preview; a leading
  `{/* comment */}` moves with the element it labels.
- **Delete** — <kbd>Del</kbd> or the trash button. The element goes along with
  the line break and indentation that introduced it, so no blank line is left
  behind. Always recoverable: <kbd>⌘Z</kbd> puts it back byte for byte, and the
  toast offers the same undo. Deleting is refused on the outermost element of
  a component, which would leave it returning nothing.

> [!IMPORTANT]
> Every write is re-parsed before it lands. If a change would break the file,
> it is refused and the file is left untouched.

### Design-system drift

`bg-[#6e56cf]` and `bg-brand` render the same pixels. Only one of them moves
when the token does. Framelab compares every hardcoded value against your
design system and reports the ones a token already covers — then fixes them:

```
bg-[#6e56cf]   is #6e56cf, which is the "brand" colour  — use bg-brand
p-[1.75rem]    is 1.75rem, which is the "gutter" token  — use p-gutter
rounded-[14px] is 14px,    which is the "card" token    — use rounded-card
```

Units are normalised, so `p-[16px]` matches a `4` that resolves to `1rem`, and
a token you named yourself wins over a stock Tailwind step of the same value.
Genuine one-offs are left alone. Over MCP this is `find_drift` to see it and
`fix_drift` to apply it, so an agent can clean a whole codebase in one pass.

## Keyboard

| Key | Action |
| --- | --- |
| <kbd>Esc</kbd> | Deselect |
| <kbd>↑</kbd> / <kbd>↓</kbd> | Select parent / first child |
| <kbd>←</kbd> / <kbd>→</kbd> | Select previous / next sibling |
| <kbd>⌘D</kbd> | Duplicate the selected element |
| <kbd>Del</kbd> / <kbd>⌫</kbd> | Delete the selected element |
| <kbd>⌘Z</kbd> / <kbd>⌘⇧Z</kbd> | Undo / redo any edit, reorder, duplicate or delete |
| <kbd>⌘B</kbd> / <kbd>⌘J</kbd> | Toggle the left and right panels |

Shortcuts work whether focus is in the canvas or in the preview.

## Use it from your AI editor (MCP)

Framelab ships an MCP server, so Claude Code, Cursor, Continue or Windsurf get
the same token-aware, surgical editing the canvas uses — instead of guessing
at class strings.

```json
{
  "mcpServers": {
    "framelab": {
      "command": "npx",
      "args": ["framelab", "mcp", "--root", "/absolute/path/to/your/project"]
    }
  }
}
```

Framelab knows two things a coding agent cannot work out on its own: **which
element you are looking at**, and **what your design system actually
contains**.

```mermaid
sequenceDiagram
    actor You
    participant Canvas
    participant Server as Sync server
    participant Agent as Claude Code / Cursor

    You->>Canvas: click a button, say "make this brand-coloured"
    Canvas->>Server: selection published
    Agent->>Server: get_selection
    Server-->>Agent: file + line, parsed props, open breakpoint
    Agent->>Server: update_styles({ background: "brand" })
    Server->>Server: validate against your design system
    Server-->>You: surgical write — the canvas updates live
```

- **`get_selection`** answers *"what is the user pointing at?"*. Click an
  element, then say "make this bigger" — no file paths, no grepping, no
  guessing which of the four buttons you meant. The agent gets the exact
  source line, the parsed Tailwind values, the ancestor chain, and which
  breakpoint you have open in the inspector.
- **`update_styles` validates against your design system.** A model that
  writes `bg-embr` gets *"not in this project's colour palette. Did you mean
  ember?"* rather than a class Tailwind silently drops. Edits are structured
  (`{prop, value, variants}`), so the model chooses values while Framelab
  renders the class string — it cannot reorder your classes or emit one that
  fails to parse.

### The 17 tools

| | Tools |
| --- | --- |
| **See** | `get_selection` · `list_files` · `find_elements` · `get_element` · `list_design_tokens` · `snapshot` |
| **Edit** | `update_styles` · `update_text` · `update_attribute` · `move_sibling` · `duplicate_element` · `delete_element` · `restore_element` |
| **Design system** | `find_drift` · `fix_drift` |
| **Review** | `get_diff` · `commit` |

Run the canvas at the same time and you'll watch the model's edits land live.
If you'd rather paste into a chat window than wire up MCP, the inspector
header has a copy button that puts the same context on your clipboard.

See **[MCP.md](packages/cli/MCP.md)** for client-by-client setup and the full
tool reference.

## How it works

```mermaid
flowchart LR
    SRC[("your source<br/>files")]
    DEV["next dev"]
    PREVIEW["browser preview"]
    CANVAS["@framelab/canvas<br/>:3133"]
    SERVER["@framelab/server<br/>:3131"]

    SRC -->|"@framelab/babel-plugin tags JSX<br/>with data-framelab-id (dev only)"| DEV
    DEV --> PREVIEW
    PREVIEW -->|click| CANVAS
    CANVAS <-->|"REST + WebSocket"| SERVER
    SERVER -->|"byte-surgical AST edit"| SRC
```

The Babel plugin runs in development only and tags each JSX element with a
stable id, which is what lets a click in the browser resolve back to a file
and line. The server parses that file, edits the `className` node in the AST,
and writes it back — touching nothing else.

**Step by step, one edit:**

1. **Click.** The element you clicked carries a `data-framelab-id`; the canvas
   resolves it to a file, a line and an AST node.
2. **Edit.** An inspector control emits a structured `{prop, value, variant}`
   edit — never a raw string. Framelab validates it against your resolved
   theme and renders the class.
3. **Write.** Only the affected byte range changes. The result is re-parsed;
   if it wouldn't parse, the write is refused.
4. **Review.** The change shows up in the diff panel like any other
   working-tree edit: revert a hunk, undo byte-for-byte, or commit.

## Commands

| Command | Description |
| --- | --- |
| `framelab` | Start the canvas — same as `framelab start` |
| `framelab init` | Detect the project and write `babel.config.js` + `.env.development` |
| `framelab start` | Start the canvas and sync server explicitly |
| `framelab mcp` | Run the MCP server over stdio for AI clients |
| `framelab help` | Show usage |
| `framelab --version` | Print the version |

### Options for `start`

| Flag | Default | Description |
| --- | --- | --- |
| `--app-url <url>` | auto-detect | Your dev server URL |
| `--port <n>` | `3133` | Canvas port |
| `--api-port <n>` | `3131` | Sync server port |
| `--root <dir>` | `cwd` | Directory to watch |
| `--no-open` | — | Don't open the browser |

Any of these keys can be set per project in a `.framelabrc.json` file, so you
don't have to retype flags.

## When nothing is clickable

Two separate things have to happen before the canvas can talk to your app: the
Babel plugin has to tag your JSX with `data-framelab-id`, and the click
runtime has to reach your app bundle. Either can fail alone, and both failures
look the same from the outside — the app serves, the canvas connects, elements
render, and nothing responds.

So `framelab start` checks the app it's pointing at and says which half is
missing:

```
! Elements are tagged, but the click runtime isn't in your app bundle.
  The canvas will render your app and nothing will respond to a click.

  NEXT_PUBLIC_FRAMELAB=true is not set in any .env file here.
    echo 'NEXT_PUBLIC_FRAMELAB=true' >> .env.development
```

It's advisory — a setup that trips the heuristic gets a warning it can ignore,
never a refusal to start — and it stays quiet when the app is wired correctly.

## Requirements & current limits

- **Node.js >= 18**
- **Next.js + Tailwind CSS.** `framelab init` refuses to run on anything else.
  Both Tailwind majors are read: `tailwind.config.{js,ts,cjs,mjs}` on v3, and
  `@theme` blocks (including `@theme inline` over `:root`, as shadcn/ui
  generates) on v4. On v4 the tokens are resolved through `var()` and `calc()`
  and oklch is converted, so drift detection and the inspector see real values.
- **Turbopack is fine.** Next.js 16 configures `babel-loader` automatically
  when it finds a Babel config, so `framelab init` does not take Turbopack
  away from you — verified on 16.4.0 with Turbopack as the default bundler.
  Babel runs *in addition to* SWC rather than replacing it. The plugin
  `init` writes is gated on `NODE_ENV === 'development'`, so nothing Framelab
  does reaches your production bundle; the Babel pass itself still runs during
  a production build, which costs build time you can avoid by scoping the
  config to dev.
- **App Router works on Next.js 16.3+.** The runtime reaches the browser
  through `instrumentationClientInject`, which `framelab init` wires up by
  wrapping your `next.config`. Server components are editable too: the plugin
  tags their JSX, the tags survive into the streamed HTML, and an edit to a
  server component round-trips through HMR. Verified on Next.js 16.4 with
  React 19 and Turbopack.
- **Below Next.js 16.3, the App Router can't be supported.** The runtime has
  to be inlined into `pages/_app`, which those projects don't have, so
  elements are tagged but nothing responds to a click. `framelab start` says
  so rather than leaving you guessing.
- Framelab configures Babel, which means Next falls back from SWC to Babel in
  development. Your production build is unaffected.
- Editing an element inside a reused component edits its **definition**, so the
  change applies to every instance. The layer tree shows you where you are.

## Packages

| Package | Description |
| --- | --- |
| [`framelab`](packages/cli) | The CLI — `init`, `start`, and the MCP server |
| [`@framelab/server`](packages/server) | File watcher, AST writer, Tailwind theme/class parsing, git hunk revert, REST + WebSocket bridge |
| [`@framelab/babel-plugin`](packages/babel-plugin) | Tags JSX elements with `data-framelab-id`; optionally injects the click runtime |
| [`@framelab/canvas`](packages/canvas) | The browser canvas UI, served by the sync server |

<details>
<summary><b>Development</b> — tests, fixture apps, the website</summary>

<br>

The four packages are an npm workspace. Each one also installs and tests on
its own:

```sh
cd packages/babel-plugin && npm install && npm test
cd packages/server       && npm install && npm test
```

Or run both suites from the root:

```sh
npm test
```

`npm test` covers the Tailwind class model, the AST writer, the sync server's
path and origin guards, and the babel plugin — no browser required.

Two browser-level suites run separately (they need Chrome, or `CHROME_PATH`):

```sh
npm run test:e2e   --workspace @framelab/canvas  # canvas against a real sync server
npm run test:v4    --workspace @framelab/canvas  # the same, on a Tailwind v4 project
npm run test:live  --workspace @framelab/canvas  # plus a real Next.js dev server
npm run test:agent --workspace @framelab/canvas  # canvas click -> MCP process -> source edit
```

`test:live` copies `examples/fixture-app` to a temp directory with its own
dist dir, so it never collides with a dev server you already have running.

### The fixture apps

[`examples/fixture-app`](examples/fixture-app) is what the integration suites
drive, and the first thing to point Framelab at to see what it does. It is a
real interface rather than a wireframe, and it contains the awkward cases on
purpose: a component used three times (edit the definition, all three change),
a template-literal `className`, a ternary `className` Framelab refuses to
rewrite and shows as locked, responsive and hover variants, and a card styled
with hardcoded values that tokens already cover so drift detection has
something to find.

Four things in it are a contract with `packages/canvas/test/live.js`, listed in
a comment at the top of its `pages/index.tsx`. Change anything else freely.

Its `tailwind.config.js` custom theme is asserted by the server's themeEngine
tests — if you change the `brand`, `surface`, or `accent` tokens, the `card`
radius, the `gutter` spacing, or the `card` shadow, update
`packages/server/test/run.js` to match.

[`examples/test-next-app-v4`](examples/test-next-app-v4) is the Tailwind v4
counterpart: no `tailwind.config.js`, tokens in `@theme` blocks, and a page
written half in tokens and half in hardcoded values. Nothing boots it in CI, so
`packages/server/test/themeV4.js` asserts its stylesheet still parses — that is
what stops it rotting. `npm run dev` there serves on port 3135.

[`packages/server/test/fixtures/v4-app`](packages/server/test/fixtures/v4-app)
is the Tailwind v4 counterpart at the unit level: a shadcn-shaped
`@theme inline` stylesheet over `:root`, a split `@import`, and a stubbed
`tailwindcss` install so the loader resolves real v4 defaults. It is read,
never built.

[`examples/click-test-harness.html`](examples/click-test-harness.html)
exercises the click runtime in isolation.

### The website

[`site`](site) is [getframelab.vercel.app](https://getframelab.vercel.app). It
is an ordinary Next.js app and not part of the npm workspace, so it needs its
own install on top of the root one (the Babel plugin it loads from `packages/`
gets its dependencies from the root):

```sh
npm install                             # once, at the root
cd site && npm install && npm run dev   # port 3134
```

It is wired for Framelab itself, so you can edit the site with the tool it
advertises.

</details>

## License

[MIT](LICENSE) © salianahshal
