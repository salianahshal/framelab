import Head from 'next/head';
import { useState } from 'react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import NewTabHint from '../components/NewTabHint';
import { focusRing, seam, REPO } from '../lib/ui';

const INSTALL_COMMAND = 'npx framelab';

function CursorIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M5 3.5 18 11l-5.6 1.6L10 18.5 5 3.5Z" />
    </svg>
  );
}

function SlidersIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M5 6h14M5 12h14M5 18h14" />
      <circle cx="9" cy="6" r="2" />
      <circle cx="15" cy="12" r="2" />
      <circle cx="8" cy="18" r="2" />
    </svg>
  );
}

function DiffIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M6 3v10a3 3 0 0 0 3 3h6" />
      <path d="m12 13 3 3-3 3" />
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="5" r="2" />
    </svg>
  );
}

function CopyIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a1 1 0 0 1 1-1h9" />
    </svg>
  );
}

function CheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

/* Brand marks for the MCP clients, inlined so the page stays asset-free.
   Path data from simple-icons; rendered monochrome to sit in the palette. */
function ClaudeMark(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" />
    </svg>
  );
}

function CursorMark(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M11.503.131 1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23" />
    </svg>
  );
}

function WindsurfMark(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M23.55 5.067c-1.2038-.002-2.1806.973-2.1806 2.1765v4.8676c0 .972-.8035 1.7594-1.7597 1.7594-.568 0-1.1352-.286-1.4718-.7659l-4.9713-7.1003c-.4125-.5896-1.0837-.941-1.8103-.941-1.1334 0-2.1533.9635-2.1533 2.153v4.8957c0 .972-.7969 1.7594-1.7596 1.7594-.57 0-1.1363-.286-1.4728-.7658L.4076 5.1598C.2822 4.9798 0 5.0688 0 5.2882v4.2452c0 .2147.0656.4228.1884.599l5.4748 7.8183c.3234.462.8006.8052 1.3509.9298 1.3771.313 2.6446-.747 2.6446-2.0977v-4.893c0-.972.7875-1.7593 1.7596-1.7593h.003a1.798 1.798 0 0 1 1.4718.7658l4.9723 7.0994c.4135.5905 1.05.941 1.8093.941 1.1587 0 2.1515-.9645 2.1515-2.153v-4.8948c0-.972.7875-1.7594 1.7596-1.7594h.194a.22.22 0 0 0 .2204-.2202v-4.622a.22.22 0 0 0-.2203-.2203Z" />
    </svg>
  );
}

function McpMark(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.85 0a4.16 4.16 0 0 0-2.95 1.217L1.456 10.66a.835.835 0 0 0 0 1.18.835.835 0 0 0 1.18 0l9.442-9.442a2.49 2.49 0 0 1 3.541 0 2.49 2.49 0 0 1 0 3.541L8.59 12.97l-.1.1a.835.835 0 0 0 0 1.18.835.835 0 0 0 1.18 0l.1-.098 7.03-7.034a2.49 2.49 0 0 1 3.542 0l.049.05a2.49 2.49 0 0 1 0 3.54l-8.54 8.54a1.96 1.96 0 0 0 0 2.755l1.753 1.753a.835.835 0 0 0 1.18 0 .835.835 0 0 0 0-1.18l-1.753-1.753a.266.266 0 0 1 0-.394l8.54-8.54a4.185 4.185 0 0 0 0-5.9l-.05-.05a4.16 4.16 0 0 0-2.95-1.218c-.2 0-.401.02-.6.048a4.17 4.17 0 0 0-1.17-3.552A4.16 4.16 0 0 0 13.85 0m0 3.333a.84.84 0 0 0-.59.245L6.275 10.56a4.186 4.186 0 0 0 0 5.902 4.186 4.186 0 0 0 5.902 0L19.16 9.48a.835.835 0 0 0 0-1.18.835.835 0 0 0-1.18 0l-6.985 6.984a2.49 2.49 0 0 1-3.54 0 2.49 2.49 0 0 1 0-3.54l6.983-6.985a.835.835 0 0 0 0-1.18.84.84 0 0 0-.59-.245" />
    </svg>
  );
}

const agentClients = [
  { name: 'Claude Code', Mark: ClaudeMark },
  { name: 'Cursor', Mark: CursorMark },
  { name: 'Windsurf', Mark: WindsurfMark },
  { name: 'Any MCP client', Mark: McpMark },
];

/* Small register mark used at section corners — purely decorative. */
function Tick({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute select-none font-mono text-[10px] leading-none text-offgray-600 ${className}`}
    >
      +
    </span>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-offgray-400">
      {children}
    </p>
  );
}

const features = [
  {
    icon: CursorIcon,
    n: '01',
    title: 'Click to inspect',
    body: 'Every element on the canvas resolves to a file and a line number. Styles, text and attributes — src, href, alt — are all editable in place.',
  },
  {
    icon: SlidersIcon,
    n: '02',
    title: 'It writes your tokens',
    body: 'Bump spacing and it emits p-gutter, not padding: 28px. Your tokens are read from tailwind.config or your @theme blocks, resolved through var() and calc().',
  },
  {
    icon: DiffIcon,
    n: '03',
    title: 'See it before you keep it',
    body: 'Changes land as ordinary working-tree edits, listed in a diff panel. Revert a hunk, undo byte-for-byte, or commit. Nothing is applied behind your back.',
  },
];

const steps = [
  {
    n: '01',
    cmd: 'framelab init',
    body: 'Writes babel.config.js and the .env wiring into your existing Next.js app.',
  },
  {
    n: '02',
    cmd: 'framelab',
    body: 'Boots the sync server and opens your app in an editable canvas on port 3133.',
  },
  {
    n: '03',
    cmd: 'git diff',
    body: 'Changes land in your source as you make them. Your review workflow is unchanged.',
  },
];

const specs = [
  { label: 'Runs on', value: 'Your machine' },
  { label: 'Requires', value: 'Node 18+' },
  { label: 'Editors', value: 'Claude Code · Cursor · Windsurf' },
  { label: 'License', value: 'MIT' },
];

export default function Home() {
  const [copied, setCopied] = useState(false);

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMAND);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (insecure context) — the command stays selectable as text.
    }
  }

  return (
    <>
      <Head>
        <title>Framelab</title>
        <meta
          name="description"
          content="Make small UI changes by hand instead of prompting for them. Click an element in your running Next.js app, adjust it, and Framelab writes your own design tokens to your source, with a diff you review. Your coding agent gets the same guardrails over MCP."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <a
        href="#main"
        className={`sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black ${focusRing}`}
      >
        Skip to main content
      </a>

      <div className="min-h-dvh bg-surface text-offgray-50 antialiased">
        {/* Rails: the vertical hairlines that frame every section. */}
        <div className={`mx-auto max-w-6xl border-x ${seam}`}>
          <SiteHeader cta="#install" />

          <main id="main">
            {/* Hero */}
            <section
              className={`relative overflow-hidden border-b ${seam} px-5 py-20 sm:px-8 sm:py-28`}
            >
              {/* Watermark: crops against the right rail. Hidden below lg, where
                  it would collide with the headline. */}
              <img
                src="/framelab-logo.svg"
                alt=""
                aria-hidden="true"
                width={480}
                height={480}
                className="pointer-events-none absolute -right-10 top-1/2 hidden h-[400px] w-[400px] -translate-y-1/2 select-none opacity-[0.055] lg:block xl:h-[480px] xl:w-[480px]"
              />

              <Tick className="left-2 top-2" />
              <Tick className="right-2 top-2" />

              <div className="relative max-w-3xl">
                <Eyebrow>Visual editor · Next.js + Tailwind</Eyebrow>

                <h1 className="mt-6 text-[2.5rem] font-medium leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl md:text-7xl">
                  Don&rsquo;t prompt{' '}
                  <span className="whitespace-nowrap font-serif italic tracking-[-0.01em] text-cream-100">
                    for padding.
                  </span>
                </h1>

                <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-offgray-300">
                  Click an element in your running Next.js app and drag its
                  padding until it looks right. Framelab steps through your own
                  design tokens and writes <code className="whitespace-nowrap font-mono text-[15px] text-offgray-100">p-gutter</code> to
                  your source file. No model runs, and the diff is there to
                  review, revert or commit.
                </p>

                <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                  <a
                    href="#install"
                    className={`inline-flex min-h-[46px] items-center justify-center rounded-[4px] bg-ember px-6 text-[14px] font-semibold text-black transition-colors duration-150 hover:bg-ember-bright motion-reduce:transition-none ${focusRing}`}
                  >
                    Get started
                  </a>
                  <a
                    href="https://github.com/salianahshal/framelab"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-[46px] items-center justify-center rounded-[4px] border ${seam} px-6 text-[14px] font-medium text-offgray-100 transition-colors duration-150 hover:border-offgray-700 hover:text-white motion-reduce:transition-none ${focusRing}`}
                  >
                    View source
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>

                <p className="mt-6 font-mono text-[12px] text-offgray-400">
                  No account. No telemetry. Works alongside your coding agent.
                </p>
              </div>
            </section>

            {/* Canvas preview */}
            <section
              aria-label="Product preview"
              className={`relative border-b ${seam} px-5 py-14 sm:px-8`}
            >
              <Tick className="bottom-2 left-2" />
              <Tick className="bottom-2 right-2" />

              <div aria-hidden="true" className={`border ${seam} bg-offgray-1000`}>
                <div className={`flex items-center gap-3 border-b ${seam} px-3 py-2`}>
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-offgray-800" />
                    <span className="h-2 w-2 rounded-full bg-offgray-800" />
                    <span className="h-2 w-2 rounded-full bg-offgray-800" />
                  </div>
                  <span className="font-mono text-[11px] text-offgray-500">
                    localhost:3133 — pages/index.tsx
                  </span>
                </div>

                <div className="flex">
                  <div className={`hidden w-48 shrink-0 border-r ${seam} p-3 sm:block`}>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-offgray-600">
                      Tree
                    </p>
                    <div className="mt-3 space-y-2">
                      <div className="h-3 w-28 bg-offgray-900" />
                      <div className="h-3 w-32 bg-ember/40" />
                      <div className="h-3 w-20 bg-offgray-900" />
                      <div className="h-3 w-24 bg-offgray-900" />
                    </div>
                  </div>

                  <div className="flex-1 p-6 sm:p-10">
                    <div className="border border-dashed border-ember/50 p-5">
                      <div className="h-5 w-40 bg-offgray-800" />
                      <div className="mt-3 h-3 w-full bg-offgray-900" />
                      <div className="mt-2 h-3 w-3/4 bg-offgray-900" />
                      <div className="mt-5 h-8 w-28 rounded-[3px] bg-ember" />
                    </div>
                  </div>

                  <div className={`hidden w-56 shrink-0 border-l ${seam} p-3 lg:block`}>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-offgray-600">
                      Classes
                    </p>
                    <div className="mt-3 space-y-2 font-mono text-[11px] text-offgray-400">
                      <div className={`border ${seam} px-2 py-1`}>bg-ember</div>
                      <div className={`border ${seam} px-2 py-1`}>px-6 py-3</div>
                      <div className="border border-ember/60 px-2 py-1 text-ember-light">
                        rounded-[4px]
                      </div>
                    </div>
                    <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-offgray-600">
                      Attributes
                    </p>
                    <div className="mt-3 space-y-2 font-mono text-[11px]">
                      <div className={`flex items-center justify-between border ${seam} px-2 py-1`}>
                        <span className="text-offgray-600">href</span>
                        <span className="text-offgray-300">/pricing</span>
                      </div>
                      <div className={`flex items-center justify-between border ${seam} px-2 py-1`}>
                        <span className="text-offgray-600">aria-label</span>
                        <span className="text-offgray-300">Start</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* The edit it just wrote, as the working tree sees it. */}
                <div className={`border-t ${seam} px-4 py-3 font-mono text-[12px] leading-relaxed sm:px-6`}>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-offgray-600">
                    git diff — the edit it just wrote
                  </p>
                  <div className="mt-2 overflow-x-auto whitespace-pre">
                    <p className="text-red-400/80">
                      <span className="select-none">- </span>
                      {'<h1 className="p-[28px] text-4xl font-semibold">'}
                    </p>
                    <p className="text-accent">
                      <span className="select-none">+ </span>
                      {'<h1 className="p-gutter text-5xl font-semibold">'}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Features */}
            <section id="features" aria-labelledby="features-heading" className={`border-b ${seam}`}>
              <h2 id="features-heading" className="sr-only">
                Features
              </h2>
              {/* gap-px over a seam-coloured background: hairlines that survive wrapping. */}
              <ul className="grid grid-cols-1 gap-px bg-offgray-900 sm:grid-cols-3">
                {features.map(({ icon: Icon, n, title, body }) => (
                  <li key={n} className="bg-surface px-5 py-10 sm:px-7">
                    <div className="flex items-center justify-between">
                      <Icon className="h-[18px] w-[18px] text-ember-light" />
                      <span className="font-mono text-[11px] tabular-nums text-offgray-600">
                        {n}
                      </span>
                    </div>
                    <h3 className="mt-6 text-[17px] font-medium tracking-tight text-white">
                      {title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-offgray-400">
                      {body}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            {/* Install / how it works */}
            <section
              id="install"
              aria-labelledby="install-heading"
              className={`relative border-b ${seam} px-5 py-20 sm:px-8`}
            >
              <Tick className="left-2 top-2" />

              <Eyebrow>Getting started</Eyebrow>
              <h2
                id="install-heading"
                className="mt-5 max-w-xl text-3xl font-medium leading-tight tracking-[-0.02em] text-white sm:text-4xl"
              >
                Three commands to a{' '}
                <span className="font-serif italic text-cream-100">live canvas.</span>
              </h2>

              <div className="mt-8 flex">
                <button
                  type="button"
                  onClick={copyCommand}
                  className={`group inline-flex min-h-[44px] items-center gap-3 border ${seam} bg-offgray-1000 px-4 font-mono text-[13px] text-offgray-200 transition-colors duration-150 hover:border-offgray-700 motion-reduce:transition-none ${focusRing}`}
                >
                  <span>
                    <span aria-hidden="true" className="text-ember-light">
                      ${' '}
                    </span>
                    {INSTALL_COMMAND}
                  </span>
                  {copied ? (
                    <CheckIcon className="h-4 w-4 text-ember-light" />
                  ) : (
                    <CopyIcon className="h-4 w-4 text-offgray-600 transition-colors duration-150 group-hover:text-offgray-300 motion-reduce:transition-none" />
                  )}
                  <span className="sr-only">
                    {copied ? 'Copied to clipboard' : `Copy ${INSTALL_COMMAND} to clipboard`}
                  </span>
                </button>
                <span aria-live="polite" className="sr-only">
                  {copied ? 'Command copied to clipboard' : ''}
                </span>
              </div>

              <ol className={`mt-12 grid grid-cols-1 gap-px border bg-offgray-900 ${seam} md:grid-cols-3`}>
                {steps.map(({ n, cmd, body }) => (
                  <li key={n} className="bg-surface px-6 py-8">
                    <span className="font-mono text-[11px] tabular-nums text-offgray-600">
                      {n}
                    </span>
                    <h3 className="mt-4 font-mono text-[14px] tracking-tight text-ember-light">
                      {cmd}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-offgray-400">
                      {body}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Agents / MCP — one edit, told as the wire sees it. */}
            <section id="agents" aria-labelledby="agents-heading" className={`border-b ${seam}`}>
              <div className={`relative border-b ${seam} px-5 py-16 sm:px-8 sm:py-20`}>
                <Tick className="right-2 top-2" />
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-16">
                  <div>
                    <Eyebrow>Agents · MCP</Eyebrow>
                    <h2
                      id="agents-heading"
                      className="mt-5 max-w-xl text-3xl font-medium leading-tight tracking-[-0.02em] text-white sm:text-4xl"
                    >
                      Your agent stops{' '}
                      <span className="font-serif italic text-cream-100">guessing.</span>
                    </h2>
                    <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-offgray-300">
                      Over MCP, your coding agent gets the two things it cannot
                      work out alone: the element you are pointing at, and the
                      design system you actually have.
                    </p>
                  </div>

                  <ul
                    aria-label="Works inside"
                    className={`grid grid-cols-2 gap-px border ${seam} bg-offgray-900`}
                  >
                    {agentClients.map(({ name, Mark }) => (
                      <li
                        key={name}
                        className="flex items-center gap-3 bg-surface px-5 py-5"
                      >
                        <Mark className="h-5 w-5 shrink-0 text-offgray-100" />
                        <span className="font-mono text-[12px] tracking-tight text-offgray-300">
                          {name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <ol className="grid grid-cols-1 gap-px bg-offgray-900 md:grid-cols-3">
                <li className="bg-surface px-6 py-8">
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-[15px] font-medium tracking-tight text-white">
                      You point
                    </h3>
                    <span className="font-mono text-[11px] tabular-nums text-offgray-600">01</span>
                  </div>
                  <div className="mt-5 space-y-1.5 font-mono text-[12px] leading-relaxed">
                    <p className="text-offgray-500">
                      <span className="text-offgray-200">you</span> · click the hero button
                    </p>
                    <p className="text-offgray-300">&ldquo;make this brand-coloured&rdquo;</p>
                  </div>
                  <p className="mt-5 text-[13px] leading-relaxed text-offgray-400">
                    No file paths, no grepping, no &ldquo;which of the four
                    buttons did you mean?&rdquo;
                  </p>
                </li>

                <li className="bg-surface px-6 py-8">
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-[15px] font-medium tracking-tight text-white">
                      The agent sees
                    </h3>
                    <span className="font-mono text-[11px] tabular-nums text-offgray-600">02</span>
                  </div>
                  <div className="mt-5 space-y-1.5 font-mono text-[12px] leading-relaxed">
                    <p className="text-offgray-400">
                      <span className="text-ember-light">→</span> get_selection
                    </p>
                    <p className="text-offgray-500">← pages/index.tsx:42</p>
                    <p className="text-offgray-500">← {'<button>'} · md: open</p>
                  </div>
                  <p className="mt-5 text-[13px] leading-relaxed text-offgray-400">
                    The exact line, the parsed classes, and the breakpoint you
                    have open in the inspector.
                  </p>
                </li>

                <li className="bg-surface px-6 py-8">
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-[15px] font-medium tracking-tight text-white">
                      Framelab refuses to guess
                    </h3>
                    <span className="font-mono text-[11px] tabular-nums text-offgray-600">03</span>
                  </div>
                  <div className="mt-5 space-y-1.5 font-mono text-[12px] leading-relaxed">
                    <p className="text-offgray-400">
                      <span className="text-ember-light">→</span> update_styles(&quot;embr&quot;)
                    </p>
                    <p className="text-red-400/80">✗ not in your palette — ember?</p>
                    <p className="text-offgray-400">
                      <span className="text-ember-light">→</span> update_styles(&quot;ember&quot;)
                    </p>
                    <p className="text-accent">✓ wrote bg-ember</p>
                  </div>
                  <p className="mt-5 text-[13px] leading-relaxed text-offgray-400">
                    The model proposes values; Framelab renders the class.
                    Nothing lands that Tailwind would silently drop.
                  </p>
                </li>
              </ol>

              <div className={`flex flex-wrap items-baseline gap-x-4 gap-y-2 border-t ${seam} px-5 py-5 sm:px-8`}>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-offgray-600">
                  17 tools
                </span>
                <p className="min-w-0 flex-1 font-mono text-[11px] leading-relaxed text-offgray-500">
                  get_selection · find_elements · list_design_tokens ·
                  update_styles · update_text · update_attribute ·
                  duplicate_element · find_drift · fix_drift · get_diff ·
                  commit · snapshot <span className="text-offgray-700">+ 5 more</span>
                </p>
                <a
                  href={`${REPO}/blob/main/packages/cli/MCP.md`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`shrink-0 font-mono text-[12px] text-offgray-200 underline decoration-offgray-700 underline-offset-4 transition-colors duration-150 hover:text-white motion-reduce:transition-none ${focusRing}`}
                >
                  MCP.md →
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </section>

            {/* Specs */}
            <section aria-labelledby="specs-heading" className={`border-b ${seam}`}>
              <h2 id="specs-heading" className="sr-only">
                At a glance
              </h2>
              <dl className="grid grid-cols-2 gap-px bg-offgray-900 sm:grid-cols-4">
                {specs.map(({ label, value }) => (
                  <div key={label} className="bg-surface px-5 py-7 sm:px-7">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-offgray-600">
                      {label}
                    </dt>
                    <dd className="mt-2.5 text-[14px] text-offgray-100">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* Closing CTA */}
            <section
              aria-labelledby="cta-heading"
              className={`relative border-b ${seam} px-5 py-24 text-center sm:px-8`}
            >
              <Tick className="bottom-2 left-2" />
              <Tick className="bottom-2 right-2" />

              <h2
                id="cta-heading"
                className="mx-auto max-w-2xl text-3xl font-medium leading-tight tracking-[-0.02em] text-white sm:text-[2.75rem]"
              >
                Point it at your app and{' '}
                <span className="font-serif italic text-cream-100">start clicking.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-offgray-400">
                No account, no upload step. Framelab reads and writes the repo you
                already have open.
              </p>
              <a
                href="#install"
                className={`mt-9 inline-flex min-h-[46px] items-center justify-center rounded-[4px] bg-ember px-7 text-[14px] font-semibold text-black transition-colors duration-150 hover:bg-ember-bright motion-reduce:transition-none ${focusRing}`}
              >
                Get started
              </a>
            </section>
          </main>

          <SiteFooter />
        </div>
      </div>
    </>
  );
}
