"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { projects, categories } from "@/data/projects";
import dynamic from "next/dynamic";
const Hero3D = dynamic(() => import("./Hero3D"), { ssr: false, loading: () => <div className="h-[340px] sm:h-[440px] grid place-items-center text-slate-500 font-mono text-sm">loading 3D…</div> });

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

export default function Portfolio() {
  useReveal();
  const [cat, setCat] = useState<string>("All");
  const [q, setQ] = useState("");
  const featured = projects.filter(p => p.featured);
  const shown = useMemo(() => projects.filter(p =>
    (cat === "All" || p.category === cat) &&
    (p.title + p.desc + p.stack.join(" ")).toLowerCase().includes(q.toLowerCase())), [cat, q]);

  return (
    <main className="relative" onMouseMove={e => { const el = e.currentTarget; el.style.setProperty("--cx", e.clientX + "px"); el.style.setProperty("--cy", e.clientY + "px"); }}>
      <div aria-hidden className="pointer-events-none fixed inset-0 z-40 opacity-60" style={{ background: "radial-gradient(520px circle at var(--cx,50%) var(--cy,40%), rgba(124,58,237,.13), transparent 65%)" }} />
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-black/35 border-b border-white/[0.06]">
        <nav className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between" aria-label="Main">
          <a href="#top" className="font-bold tracking-tight text-lg">ShadowLee<span className="text-violet-400">11</span></a>
          <div className="hidden sm:flex gap-7 text-sm text-slate-300">
            <a className="hover:text-white" href="#flagships">Flagships</a>
            <a className="hover:text-white" href="#projects">Projects</a>
            <a className="hover:text-white" href="#stack">Stack</a>
          </div>
          <a className="btn btn-p !py-2 !px-4 text-sm" href="https://github.com/ShadowLee11" target="_blank" rel="noreferrer">GitHub ↗</a>
        </nav>
      </header>

      <section id="top" className="relative grain overflow-hidden pt-36 pb-24 px-5">
        <div className="mesh" aria-hidden><i /><i /><i /></div>
        <div className="gridbg absolute inset-0" aria-hidden />
        <div className="relative max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-[1.15fr_.85fr] gap-10 items-center"><div>
          <p className="reveal font-mono text-cyan-300 text-sm mb-5">{"// Seoul, South Korea — open to full-stack & AI roles"}</p>
          <h1 className="reveal text-[13vw] sm:text-7xl lg:text-8xl font-extrabold leading-[0.98] tracking-tight">
            Tanim Tasnam<br /><span className="grad">Preetom builds</span><br />systems that ship.
          </h1>
          <p className="reveal mt-7 max-w-2xl text-lg text-slate-300">
            Full-stack &amp; AI developer. I don&apos;t just use frameworks — I rebuild the primitives:
            a Redis-compatible store from scratch, RAG pipelines with citations, realtime collaboration,
            and 15 more production-shaped projects, all public.
          </p>
          <div className="reveal mt-9 flex flex-wrap gap-4">
            <a className="btn btn-p" href="#flagships">Explore flagships ↓</a>
            <a className="btn btn-g" href="https://github.com/ShadowLee11/redis-from-scratch" target="_blank" rel="noreferrer">Redis from scratch ↗</a>
          </div>
          </div><div className="reveal"><Hero3D /></div></div>
          <div className="reveal mt-14 grid lg:grid-cols-[1fr_420px] gap-8 items-end">
            <dl className="grid grid-cols-3 gap-6 max-w-lg">
              {[[18, "", "public projects"], [3, "", "flagship builds"], [100, "%", "open source"]].map(([n, s, l]) => (
                <div key={l as string}><dt className="sr-only">{l}</dt>
                  <dd className="text-4xl sm:text-5xl font-extrabold"><Counter to={n as number} suffix={s as string} /></dd>
                  <dd className="text-slate-400 text-sm mt-1">{l}</dd></div>
              ))}
            </dl>
            <div className="term p-5 font-mono text-[13px] leading-6" aria-label="Terminal demo">
              <div className="flex gap-2 mb-4" aria-hidden><span className="w-3 h-3 rounded-full bg-rose-500" /><span className="w-3 h-3 rounded-full bg-amber-400" /><span className="w-3 h-3 rounded-full bg-emerald-400" /></div>
              <p className="text-slate-400">$ redis-cli -p 6380</p>
              <p><span className="text-cyan-300">SET</span> session EX 3600 <span className="text-emerald-300">→ OK</span></p>
              <p><span className="text-cyan-300">INCR</span> visits <span className="text-emerald-300">→ (integer) 42</span></p>
              <p><span className="text-cyan-300">TTL</span> session <span className="text-emerald-300">→ (integer) 3599</span></p>
              <p className="caret text-slate-400">my own RESP parser answered that </p>
            </div>
          </div>
        </div>
      </section>

      <div className="border-y border-white/[0.07] py-4 overflow-hidden" aria-hidden>
        <div className="marquee font-mono text-sm text-slate-400">
          {[0, 1].map(k => <div key={k} className="flex gap-10 pr-10">
            {["TypeScript", "Next.js", "Node.js", "RAG / LLM", "WebSockets", "TCP / RESP", "Chrome Extensions", "PWA", "CI/CD", "System Design"].map(s => <span key={s}>{s} ✦</span>)}
          </div>)}
        </div>
      </div>

      <section id="flagships" className="max-w-6xl mx-auto px-5 py-24">
        <h2 className="reveal text-4xl sm:text-5xl font-extrabold tracking-tight">Flagships<span className="text-violet-400">.</span></h2>
        <p className="reveal text-slate-400 mt-3 max-w-xl">The three builds that best show depth: systems, AI, and a tool for a real niche.</p>
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {featured.map((p, i) => (
            <a key={p.name} href={p.url} target="_blank" rel="noreferrer" onMouseMove={tilt} onMouseLeave={untilt}
              className={`card reveal p-7 block ${i === 0 ? "md:col-span-1 ring-1 ring-orange-400/30" : ""}`} style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="h-1.5 w-14 rounded-full mb-6" style={{ background: p.accent }} />
              <p className="font-mono text-xs text-slate-400">0{i + 1} · {p.category.toUpperCase()}</p>
              <h3 className="text-2xl font-bold mt-2">{p.title}</h3>
              <p className="text-slate-300 mt-3 leading-relaxed">{p.desc}</p>
              <div className="flex flex-wrap gap-2 mt-5">{p.stack.map(s => <span key={s} className="chip">{s}</span>)}</div>
              <p className="mt-6 font-semibold" style={{ color: p.accent }}>View repository ↗</p>
            </a>
          ))}
        </div>
      </section>

      <section id="projects" className="max-w-6xl mx-auto px-5 pb-24">
        <h2 className="reveal text-4xl sm:text-5xl font-extrabold tracking-tight">All {projects.length} projects<span className="text-cyan-300">.</span></h2>
        <div className="reveal mt-8 flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {categories.map(c => <button key={c} className={`pill ${cat === c ? "on" : ""}`} onClick={() => setCat(c)} aria-pressed={cat === c}>{c}</button>)}
          </div>
          <label className="sr-only" htmlFor="search">Search projects</label>
          <input id="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search projects, stacks…"
            className="bg-white/[0.04] border border-white/10 rounded-full px-5 py-2.5 outline-none focus:border-violet-400 w-full sm:w-72 placeholder:text-slate-500" />
        </div>
        <p className="text-slate-500 text-sm mt-4" aria-live="polite">Showing {shown.length} of {projects.length}</p>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {shown.map(p => (
            <a key={p.name} href={p.url} target="_blank" rel="noreferrer" onMouseMove={tilt} onMouseLeave={untilt} className="card p-6 block">
              <div className="flex items-center justify-between">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: p.accent }} aria-hidden />
                <span className="font-mono text-[11px] text-slate-500">{p.category.toUpperCase()}</span>
              </div>
              <h3 className="text-xl font-bold mt-4">{p.title}</h3>
              <p className="text-slate-400 text-sm mt-2 leading-relaxed">{p.desc}</p>
              <div className="flex flex-wrap gap-2 mt-4">{p.stack.map(s => <span key={s} className="chip">{s}</span>)}</div>
            </a>
          ))}
        </div>
        {shown.length === 0 && <p className="text-slate-400 mt-10">No projects match — try clearing the search.</p>}
      </section>

      <section id="stack" className="border-t border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-5 py-24 grid lg:grid-cols-2 gap-12">
          <div className="reveal">
            <h2 className="text-4xl font-extrabold tracking-tight">Stack &amp; approach<span className="text-pink-400">.</span></h2>
            <p className="text-slate-300 mt-4 leading-relaxed">CS, Sejong University. I build end-to-end: typed APIs, realtime transports,
              retrieval pipelines, tests and CI on every repo — then deploy and document like someone else has to run it.</p>
            <div className="flex flex-wrap gap-2 mt-6">
              {["TypeScript", "Next.js / React", "Node.js", "Tailwind CSS", "LLM / RAG", "WebSockets", "PostgreSQL concepts", "Redis internals", "GitHub Actions", "Vercel"].map(s => <span key={s} className="chip !text-xs !py-1.5 !px-3">{s}</span>)}
            </div>
          </div>
          <ol className="reveal space-y-5">
            {[["01", "Rebuild the primitive", "Redis, queues, pipelines — understand it by implementing it."],
              ["02", "Ship with proof", "Tests, CI, README architecture notes, live demos, screenshots."],
              ["03", "Design like a product", "Dark, fast, accessible interfaces — not tutorial clones."]].map(([n, t, d]) => (
              <li key={n} className="flex gap-5"><span className="font-mono text-violet-300">{n}</span>
                <div><h3 className="font-bold text-lg">{t}</h3><p className="text-slate-400">{d}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative overflow-hidden px-5 py-28 text-center">
        <div className="mesh" aria-hidden><i /><i /><i /></div>
        <div className="relative reveal">
          <h2 className="text-5xl sm:text-6xl font-extrabold tracking-tight">Let&apos;s build<br /><span className="grad">something real.</span></h2>
          <p className="text-slate-300 mt-5">Seoul-based · Full-stack &amp; AI · Open to roles and collaborations</p>
          <div className="mt-9 flex justify-center gap-4 flex-wrap">
            <a className="btn btn-p" href="https://github.com/ShadowLee11" target="_blank" rel="noreferrer">github.com/ShadowLee11 ↗</a>
            <a className="btn btn-g" href="#projects">Browse projects</a>
          </div>
        </div>
      </section>
      <footer className="border-t border-white/[0.07] py-8 px-5 text-center text-sm text-slate-500">
        © 2026 Tanim Tasnam Preetom · ShadowLee11 · Seoul · Built with Next.js + TypeScript
      </footer>
    </main>
  );
}
