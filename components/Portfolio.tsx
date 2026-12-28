"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { projects, categories } from "@/data/projects";
import dynamic from "next/dynamic";
const Hero3D = dynamic(() => import("./Hero3D"), { ssr: false, loading: () => <div className="h-[300px] sm:h-[470px] grid place-items-center text-stone-400 font-mono text-sm">loading 3D…</div> });

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0); const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => { const p = Math.min(1, (t - t0) / 1200); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{n}{suffix}</span>;
}
function tilt(e: React.MouseEvent<HTMLAnchorElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  e.currentTarget.style.setProperty("--mx", `${x * 100}%`);
  e.currentTarget.style.setProperty("--my", `${y * 100}%`);
  e.currentTarget.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 7}deg) translateY(-4px)`;
}
const untilt = (e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.transform = ""; };
/** Warm graded thumbnail banner per project: accent gradient + grid + oversized index glyph. */
function Thumb({ accent, glyph, tall = false }: { accent: string; glyph: string; tall?: boolean }) {
  return (
    <div aria-hidden className={`thumb ${tall ? "h-32" : "h-24"}`}
      style={{ background: `radial-gradient(120% 160% at 12% 0%, ${accent} 0%, ${accent}99 42%, #241a12 100%)` }}>
      <span className={`glyph ${tall ? "text-7xl" : "text-6xl"}`}>{glyph}</span>
    </div>
  );
}

export default function Portfolio() {
  useReveal();
  const [cat, setCat] = useState<string>("All");
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [faq, setFaq] = useState(0);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 40);
    on(); addEventListener("scroll", on, { passive: true });
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    addEventListener("keydown", esc);
    return () => { removeEventListener("scroll", on); removeEventListener("keydown", esc); };
  }, []);
  const [q, setQ] = useState("");
  const featured = projects.filter(p => p.featured);
  const shown = useMemo(() => projects.filter(p =>
    (cat === "All" || p.category === cat) &&
    (p.title + p.desc + p.stack.join(" ")).toLowerCase().includes(q.toLowerCase())), [cat, q]);

  return (
    <main className="relative" onMouseMove={e => { const el = e.currentTarget; el.style.setProperty("--cx", e.clientX + "px"); el.style.setProperty("--cy", e.clientY + "px"); }}>
      <div aria-hidden className="pointer-events-none fixed inset-0 z-40 opacity-60" style={{ background: "radial-gradient(520px circle at var(--cx,50%) var(--cy,40%), rgba(255,77,0,.12), transparent 65%)" }} />
      <header className={`fixed top-0 inset-x-0 z-50 transition-colors ${scrolled ? "backdrop-blur-xl bg-[#0a0908]/85 border-b border-white/[0.06]" : "bg-transparent"}`}>
        <nav className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between" aria-label="Main">
          <a href="#top" className="font-bold tracking-tight text-lg text-[#fff7ed]">ShadowLee<span className="text-[#14100c] bg-[#fff7ed] rounded px-1 ml-0.5">11</span></a>
          <div className="hidden md:flex gap-7 text-sm font-medium text-[#fff7ed]">
            <a className="hover:opacity-70 transition-opacity" href="#flagships">Flagships</a>
            <a className="hover:opacity-70 transition-opacity" href="#projects">Projects</a>
            <a className="hover:opacity-70 transition-opacity" href="#stack">Stack</a>
            <a className="hover:opacity-70 transition-opacity" href="#contact">Contact</a>
          </div>
          <div className="flex items-center gap-3">
            <a className="btn bg-[#14100c] text-[#fff7ed] hover:bg-black !py-2 !px-4 text-sm" href="https://github.com/ShadowLee11" target="_blank" rel="noreferrer">GitHub ↗</a>
            <button onClick={() => setMenu(true)} aria-label="Open menu" className="w-10 h-10 grid place-items-center rounded-full border border-[#fff7ed]/50 text-[#fff7ed] text-lg leading-none">≡</button>
          </div>
        </nav>
      </header>
      {menu && (
        <div className="fixed inset-0 z-[60] bg-[#0a0908] text-[#f2ede6] overflow-auto" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="max-w-6xl mx-auto px-5 py-6 flex items-center justify-between">
            <span className="font-bold text-lg">ShadowLee11</span>
            <button onClick={() => setMenu(false)} aria-label="Close menu" className="w-11 h-11 grid place-items-center rounded-full border border-white/30 text-xl hover:border-[#ff4d00] hover:text-[#ff4d00]">✕</button>
          </div>
          <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-[1.4fr_.6fr] gap-12 pb-16 pt-6 relative">
            <span className="plus left-5 top-0" aria-hidden>+</span><span className="plus right-5 top-24" aria-hidden>+</span>
            <nav className="flex flex-col gap-1" aria-label="Overlay">
              {[["HOME", "#top"], ["FLAGSHIPS", "#flagships"], ["PROJECTS", "#projects"], ["STACK", "#stack"], ["CONTACT", "#contact"]].map(([t, h]) => (
                <a key={t} href={h} onClick={() => setMenu(false)} className="menu-link text-5xl sm:text-7xl font-extrabold uppercase tracking-tight leading-[1.05]">{t}</a>
              ))}
            </nav>
            <div className="text-stone-400 space-y-6 md:pt-4">
              <div><p className="eyebrow">Developer</p><p className="text-[#f2ede6] text-lg font-semibold mt-2">A D M Tanim Tasnam</p><p>Full-stack &amp; AI · Seoul, South Korea</p></div>
              <div><p className="eyebrow">GitHub</p><a className="block text-[#f2ede6] mt-2 hover:text-[#ff4d00]" href="https://github.com/ShadowLee11" target="_blank" rel="noreferrer">github.com/ShadowLee11 ↗</a></div>
              <div><p className="eyebrow">Proof</p><p className="mt-2">18 public projects · tests + CI · live demos &amp; screenshots</p></div>
            </div>
          </div>
        </div>
      )}

      <section id="top" className="relative overflow-hidden pt-28 sm:pt-36 pb-16 sm:pb-20 px-5 bg-[#e63e12] text-[#fff7ed]">
        <div className="gridbg absolute inset-0" aria-hidden />
        <p className="ghost text-[24vw] top-16 -left-4" aria-hidden>TANIM</p>
        <span className="plus left-[8%] top-24 text-xl" aria-hidden>+</span>
        <span className="plus left-[46%] top-40 text-xl" aria-hidden>+</span>
        <span className="plus right-[6%] bottom-40 text-xl" aria-hidden>+</span>
        <div className="relative max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-[1.08fr_.92fr] gap-8 lg:gap-6 items-center"><div>
          <p className="reveal inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#fff7ed]/40 bg-black/15 px-2 sm:px-3.5 py-1.5 font-mono text-[10px] sm:text-xs text-[#fff7ed]">
            <span className="w-2 h-2 rounded-full bg-[#fff7ed] animate-pulse" aria-hidden />
            Seoul, South Korea — open to full-stack &amp; AI roles
          </p>
          <h1 className="reveal mt-6 text-[9.8vw] sm:text-[3.5rem] lg:text-[3rem] xl:text-[3.5rem] font-extrabold uppercase leading-[1.02] tracking-tight">
            A D M Tanim<br />Tasnam <span className="text-[#14100c]">builds</span><br />systems<br className="sm:hidden" /> that ship.
          </h1>
          <p className="reveal mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#ffe9dc]">
            Full-stack &amp; AI developer. I don&apos;t just use frameworks — I rebuild the primitives:
            a Redis-compatible store from scratch, RAG pipelines with citations, realtime collaboration,
            and 15 more production-shaped projects, all public.
          </p>
          <div className="reveal mt-8 flex flex-wrap gap-3.5">
            <a className="btn bg-[#14100c] text-[#fff7ed] hover:bg-black hover:-translate-y-0.5" href="#flagships">Explore flagships ↓</a>
            <a className="btn border border-[#fff7ed]/60 text-[#fff7ed] hover:bg-white/10 hover:-translate-y-0.5" href="https://github.com/ShadowLee11/redis-from-scratch" target="_blank" rel="noreferrer">Redis from scratch ↗</a>
          </div>
          </div><div className="reveal relative bg-[#100d0b] rounded-2xl border border-black/40 shadow-[0_40px_90px_rgba(0,0,0,.45)] p-3 sm:p-4 rotate-1"><p className="font-mono text-[11px] uppercase tracking-widest text-stone-400 px-2 pt-1">Interactive — drag the sculpture</p><Hero3D /></div></div>
          <div className="reveal mt-12 sm:mt-16 grid lg:grid-cols-[1fr_420px] gap-8 items-end">
            <dl className="grid grid-cols-3 gap-5 sm:gap-6 max-w-lg">
              {[[18, "", "public projects"], [3, "", "flagship builds"], [100, "%", "open source"]].map(([n, s, l]) => (
                <div key={l as string} className="stat !border-[#fff7ed]/35"><dt className="sr-only">{l}</dt>
                  <dd className="text-3xl sm:text-5xl font-extrabold tracking-tight"><Counter to={n as number} suffix={s as string} /></dd>
                  <dd className="text-[#ffe0cf] text-xs sm:text-sm mt-1">{l}</dd></div>
              ))}
            </dl>
            <div className="term p-5 font-mono text-xs sm:text-[13px] leading-6" aria-label="Terminal demo">
              <div className="flex gap-2 mb-4" aria-hidden><span className="w-3 h-3 rounded-full bg-rose-400" /><span className="w-3 h-3 rounded-full bg-orange-500" /><span className="w-3 h-3 rounded-full bg-emerald-400" /></div>
              <p className="text-stone-400">$ redis-cli -p 6380</p>
              <p><span className="text-orange-300">SET</span> session EX 3600 <span className="text-emerald-300">→ OK</span></p>
              <p><span className="text-orange-300">INCR</span> visits <span className="text-emerald-300">→ (integer) 42</span></p>
              <p><span className="text-orange-300">TTL</span> session <span className="text-emerald-300">→ (integer) 3599</span></p>
              <p className="caret text-stone-400">my own RESP parser answered that </p>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-[#ff4d00] py-3.5 overflow-hidden" aria-hidden>
        <div className="marquee font-mono text-sm font-bold uppercase tracking-wide text-[#1a0d05]">
          {[0, 1].map(k => <div key={k} className="flex gap-10 pr-10">
            {["TypeScript", "Next.js", "Node.js", "RAG / LLM", "WebSockets", "TCP / RESP", "Chrome Extensions", "PWA", "CI/CD", "System Design"].map(s => <span key={s}>{s} <span>✦</span></span>)}
          </div>)}
        </div>
      </div>

      <section id="flagships" className="bg-[#f2ede6] text-[#14100c]"><div className="max-w-6xl mx-auto px-5 py-20 sm:py-24">
        <p className="reveal eyebrow">01 — Flagships</p>
        <h2 className="reveal text-4xl sm:text-5xl font-extrabold uppercase tracking-tight mt-3">Flagships<span className="text-orange-500">.</span></h2>
        <p className="reveal text-stone-600 mt-3 max-w-xl">The three builds that best show depth: systems, AI, and a tool for a real niche.</p>
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {featured.map((p, i) => (
            <a key={p.name} href={p.url} target="_blank" rel="noreferrer" onMouseMove={tilt} onMouseLeave={untilt}
              aria-label={`${p.title} on GitHub`}
              className="card card-light reveal block" style={{ transitionDelay: `${i * 90}ms` }}>
              <Thumb accent={p.accent} glyph={`0${i + 1}`} tall />
              <div className="p-6 sm:p-7">
                <p className="font-mono text-xs text-stone-500">0{i + 1} · {p.category.toUpperCase()}</p>
                <h3 className="text-2xl font-bold mt-2">{p.title}</h3>
                <p className="text-stone-600 mt-3 leading-relaxed">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mt-5">{p.stack.map(s => <span key={s} className="chip chip-dark">{s}</span>)}</div>
                <p className="mt-6 font-semibold accent-ink" style={{ color: p.accent }}>View repository ↗</p>
              </div>
            </a>
          ))}
        </div>
      </div></section>

      <section id="projects" className="max-w-6xl mx-auto px-5 pb-20 sm:pb-24">
        <p className="reveal eyebrow">02 — Archive</p>
        <h2 className="reveal text-4xl sm:text-5xl font-extrabold uppercase tracking-tight mt-3">All {projects.length} projects<span className="text-orange-500">.</span></h2>
        <div className="reveal mt-8 flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {categories.map(c => <button key={c} className={`pill ${cat === c ? "on" : ""}`} onClick={() => setCat(c)} aria-pressed={cat === c}>{c}</button>)}
          </div>
          <label className="sr-only" htmlFor="search">Search projects</label>
          <input id="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search projects, stacks…"
            className="bg-white/[0.04] border border-white/10 rounded-full px-5 py-2.5 outline-none focus:border-orange-500 w-full sm:w-72 placeholder:text-stone-500" />
        </div>
        <p className="text-stone-400 text-sm mt-4" aria-live="polite">Showing {shown.length} of {projects.length}</p>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {shown.map(p => (
            <a key={p.name} href={p.url} target="_blank" rel="noreferrer" onMouseMove={tilt} onMouseLeave={untilt}
              aria-label={`${p.title} on GitHub`} className="card block">
              <Thumb accent={p.accent} glyph={String(projects.indexOf(p) + 1).padStart(2, "0")} />
              <div className="p-6">
                <p className="font-mono text-[11px] text-stone-400">{p.category.toUpperCase()}</p>
                <h3 className="text-xl font-bold mt-2">{p.title}</h3>
                <p className="text-stone-400 text-sm mt-2 leading-relaxed">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mt-4">{p.stack.map(s => <span key={s} className="chip">{s}</span>)}</div>
              </div>
            </a>
          ))}
        </div>
        {shown.length === 0 && <p className="text-stone-400 mt-10">No projects match — try clearing the search.</p>}
      </section>

      <section id="stack" className="bg-[#f2ede6] text-[#14100c]">
        <div className="max-w-6xl mx-auto px-5 py-20 sm:py-24 grid lg:grid-cols-2 gap-12">
          <div className="reveal">
            <p className="eyebrow">03 — Stack</p>
            <h2 className="text-4xl font-extrabold uppercase tracking-tight mt-3">Stack &amp; approach<span className="text-orange-500">.</span></h2>
            <p className="text-stone-600 mt-4 leading-relaxed">CS, Sejong University. I build end-to-end: typed APIs, realtime transports,
              retrieval pipelines, tests and CI on every repo — then deploy and document like someone else has to run it.</p>
            <div className="flex flex-wrap gap-2 mt-6">
              {["TypeScript", "Next.js / React", "Node.js", "Tailwind CSS", "LLM / RAG", "WebSockets", "PostgreSQL concepts", "Redis internals", "GitHub Actions", "Vercel"].map(s => <span key={s} className="chip chip-dark !text-xs !py-1.5 !px-3">{s}</span>)}
            </div>
          </div>
          <ol className="reveal space-y-5">
            {[["01", "Rebuild the primitive", "Redis, queues, pipelines — understand it by implementing it."],
              ["02", "Ship with proof", "Tests, CI, README architecture notes, live demos, screenshots."],
              ["03", "Design like a product", "Dark, fast, accessible interfaces — not tutorial clones."]].map(([n, t, d]) => (
              <li key={n} className="group flex gap-5 border-t border-black/15 py-5 first:border-0"><span className="font-mono text-[#e63e12]">00{n.slice(1)}</span>
                <div><h3 className="font-bold text-lg uppercase tracking-tight group-hover:text-[#e63e12] transition-colors">{t}</h3><p className="text-stone-600">{d}</p></div></li>
            ))}
          </ol>
        </div>
      </section>


      <section id="faq" className="max-w-6xl mx-auto px-5 py-20 sm:py-24">
        <p className="reveal eyebrow">04 — Questions</p>
        <h2 className="reveal text-4xl sm:text-5xl font-extrabold uppercase tracking-tight mt-3">Frequent<br />questions<span className="text-orange-500">.</span></h2>
        <div className="mt-10 border-t border-white/[0.09]">
          {[
            ["What roles are you open to?", "Full-stack and AI developer roles and internships — Seoul-based, open to remote collaboration. My strongest proof is public: 18 shipped projects with tests, CI, and READMEs."],
            ["What is your core stack?", "TypeScript end to end: Next.js/React frontends, Node.js APIs, WebSockets for realtime, and LLM/RAG pipelines. I also rebuild primitives — a Redis-compatible store, queues, and streaming pipelines — to understand systems deeply."],
            ["Are the projects real and runnable?", "Yes. Every project is a public GitHub repository with setup instructions, tests, and CI. Flagships include Redis From Scratch, RAG Doc Chatbot, and the Korean Job Analyzer Chrome extension."],
            ["How do I contact you?", "Fastest is GitHub — github.com/ShadowLee11. Every repository there is mine, documented, and open to issues and collaboration."],
          ].map(([q, a], i) => (
            <div key={q} className="border-b border-white/[0.09]">
              <button onClick={() => setFaq(faq === i ? -1 : i)} aria-expanded={faq === i}
                className="w-full flex items-center justify-between gap-6 py-5 text-left">
                <span className="font-semibold text-base sm:text-lg"><span className="font-mono text-orange-500 mr-3">{i + 1}.</span>{q}</span>
                <span className="text-2xl text-orange-500 shrink-0" aria-hidden>{faq === i ? "−" : "+"}</span>
              </button>
              <div className="faq-body" style={{ maxHeight: faq === i ? 220 : 0, opacity: faq === i ? 1 : 0 }}>
                <p className="text-stone-400 leading-relaxed pb-6 max-w-3xl">{a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section id="contact" className="relative overflow-hidden px-5 pb-24 pt-4">
        <div className="relative max-w-6xl mx-auto reveal rounded-[18px] overflow-hidden px-6 py-14 sm:p-16 grid lg:grid-cols-[.85fr_1.15fr] gap-10 items-center"
          style={{ background: "linear-gradient(115deg,#e63e12 0%,#8f2a10 45%,#0d4f47 100%)" }}>
          <div className="bg-[#fffdf8] text-[#14100c] rounded-2xl p-7 shadow-2xl">
            <p className="eyebrow">Reach out</p>
            <h3 className="text-2xl font-extrabold uppercase tracking-tight mt-2">A D M Tanim Tasnam</h3>
            <p className="text-stone-600 mt-3 leading-relaxed">Seoul-based full-stack &amp; AI developer. Open to roles, internships, and collaborations — proof over promises: 18 public projects.</p>
            <a className="btn bg-[#14100c] text-[#fff7ed] hover:bg-[#e63e12] mt-6 w-full justify-center" href="https://github.com/ShadowLee11" target="_blank" rel="noreferrer">github.com/ShadowLee11 ↗</a>
            <a className="btn border border-black/25 hover:bg-black/5 mt-3 w-full justify-center" href="#projects">Browse projects</a>
          </div>
          <div className="text-[#fff7ed]">
            <p className="font-mono text-xs uppercase tracking-widest text-white/80">05 — Contact</p>
            <h2 className="text-5xl sm:text-7xl font-extrabold uppercase tracking-tight leading-[0.98] mt-4">Let&apos;s create<br />together<span className="text-[#14100c]">.</span></h2>
            <p className="mt-5 text-white/85 max-w-md">Systems, AI products, and tools for real niches — designed like a product, shipped with proof.</p>
          </div>
        </div>
      </section>
      <div aria-hidden className="overflow-hidden px-5 select-none"><p className="text-[19vw] leading-[0.85] font-extrabold uppercase tracking-tight text-white/[0.07] whitespace-nowrap text-center translate-y-[18%]">TANIM®</p></div>
      <footer className="border-t border-white/[0.07] py-8 px-5 text-center text-sm text-stone-400">
        © 2026 A D M Tanim Tasnam · ShadowLee11 · Seoul · Built with Next.js + TypeScript
        <a href="#top" className="block sm:inline sm:ml-3 mt-2 sm:mt-0 text-orange-300 hover:text-[#fff7ed]">Back to top ↑</a>
      </footer>
    </main>
  );
}
