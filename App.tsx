import { useEffect, useRef, useState, type ReactNode } from "react";
import { profile, focus, skillGroups, projects, education, internships, certifications, achievements } from "./data";

const nav = ["about", "skills", "projects", "education", "experience", "achievements", "contact"];

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}
function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useReveal();
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}
function Section({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
      <Reveal>
        <p className="font-mono text-sm text-volt">// {label}</p>
        <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">{title}</h2>
        <div className="mt-3 h-1 w-16 rounded bg-gradient-to-r from-volt to-ice" />
      </Reveal>
      <div className="mt-12">{children}</div>
    </section>
  );
}

function Glyph({ kind }: { kind: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16 text-volt" aria-hidden="true">
      {kind === "eye" && <g {...p}><path d="M4 32s11-18 28-18 28 18 28 18-11 18-28 18S4 32 4 32z" /><circle cx="32" cy="32" r="8" /></g>}
      {kind === "wave" && <g {...p}><path d="M4 32h10l6-18 10 36 8-26 5 8h17" /></g>}
      {kind === "chip" && <g {...p}><rect x="16" y="16" width="32" height="32" rx="4" /><path d="M24 8v8M40 8v8M24 48v8M40 48v8M8 24h8M8 40h8M48 24h8M48 40h8" /><rect x="26" y="26" width="12" height="12" /></g>}
      {kind === "cart" && <g {...p}><path d="M6 10h8l6 28h28l6-20H16" /><circle cx="24" cy="48" r="4" /><circle cx="44" cy="48" r="4" /></g>}
    </svg>
  );
}

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const icons = {
  mail: "M4 4h16v16H4zM4 6l8 7 8-7",
  phone: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z",
  gh: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-1-2.6c3.1-.3 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.900 1S18.700.7 16 2.500a13.400 13.400 0 0 0-7 0C6.300.7 5.100 1 5.100 1A5 5 0 0 0 5 4.800 5.400 5.400 0 0 0 3.500 8.500c0 5.500 3.300 6.700 6.400 7a3.400 3.400 0 0 0-1 2.600V22",
  in: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z",
  dl: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
};

export default function App() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [msg, setMsg] = useState({ name: "", email: "", text: "" });
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `${msg.text}\n\n— ${msg.name} (${msg.email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio enquiry from " + msg.name)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="relative overflow-x-hidden">
      <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled || open ? "border-b border-white/10 bg-ink/80 backdrop-blur-xl" : ""}`}>
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="font-mono text-lg font-medium text-white">GA<span className="text-volt">_</span></a>
          <nav className="hidden gap-7 md:flex">
            {nav.map((n) => <a key={n} href={`#${n}`} className="text-sm capitalize text-slate-400 transition hover:text-white">{n}</a>)}
          </nav>
          <a href={profile.resume} download className="btn hidden bg-volt px-5 py-2 text-white hover:bg-ice hover:text-ink md:inline-flex">Resume</a>
          <button className="text-white md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2"><path d={open ? "M6 6l12 12M18 6L6 18" : "M3 6h18M3 12h18M3 18h18"} /></svg>
          </button>
        </div>
        {open && (
          <nav className="flex flex-col gap-4 px-6 pb-6 md:hidden">
            {nav.map((n) => <a key={n} href={`#${n}`} onClick={() => setOpen(false)} className="capitalize text-slate-300">{n}</a>)}
            <a href={profile.resume} download className="text-volt">Download Resume</a>
          </nav>
        )}
      </header>

      <main id="top">
        {/* HERO */}
        <section className="relative flex min-h-screen items-center px-6 pt-24">
          <div className="grid-bg absolute inset-0" />
          <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-volt/20 blur-[120px]" />
          <svg className="absolute inset-0 h-full w-full opacity-30" preserveAspectRatio="none" viewBox="0 0 1200 800" aria-hidden="true">
            <path className="trace" d="M0 620h220l60-60h260l40 40h300l60-80h260" fill="none" stroke="#2f7bff" strokeWidth="1.5" />
            <path className="trace" d="M0 700h340l50-50h200l70 70h540" fill="none" stroke="#7fb2ff" strokeWidth="1" />
          </svg>
          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="font-mono text-sm text-volt">Hello, I'm</p>
              <h1 className="mt-3 text-5xl font-bold leading-tight text-white sm:text-7xl">Guru Ashmitha <span className="bg-gradient-to-r from-volt to-ice bg-clip-text text-transparent">R</span></h1>
              <p className="mt-4 text-xl text-slate-200 sm:text-2xl">Electronics & Communication Engineering student</p>
              <p className="mt-5 max-w-xl text-slate-400">Focused on Analog VLSI, RTL design, SystemVerilog, digital verification and semiconductor technology, and building embedded, IoT and AI-driven systems along the way.</p>
              <div className="mt-6 flex flex-wrap gap-2">{focus.map((f) => <span key={f} className="chip">{f}</span>)}</div>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#projects" className="btn bg-volt text-white shadow-[0_0_30px_-5px_#2f7bff] hover:bg-ice hover:text-ink">View Projects</a>
                <a href={profile.resume} download className="btn border border-white/20 text-white hover:border-volt"><Icon d={icons.dl} />Download Resume</a>
                <a href="#contact" className="btn text-slate-300 hover:text-white">Contact →</a>
              </div>
            </div>
            <div className="mx-auto w-64 animate-float sm:w-80">
              <div className="rounded-[2rem] bg-gradient-to-br from-volt via-ice/30 to-transparent p-[2px] shadow-[0_0_80px_-10px_#2f7bff]">
                <img src="/img/photo.jpg" alt="Portrait of Guru Ashmitha R" className="aspect-[4/5] w-full rounded-[calc(2rem-2px)] object-cover object-top" />
              </div>
            </div>
          </div>
        </section>

        <Section id="about" label="01 · about" title="About Me">
          <div className="grid gap-8 md:grid-cols-[1.5fr_1fr]">
            <Reveal className="space-y-5 text-lg leading-relaxed text-slate-300">
              <p>I'm a Bachelor of Engineering student in Electronics and Communication at Sri Eshwar College of Engineering, Coimbatore, specialising in <span className="text-white">Analog VLSI, RTL design, SystemVerilog, digital verification</span> and semiconductor technology. I'm currently learning VLSI design and working with Cadence Virtuoso.</p>
              <p>Alongside the chip-design track, I build practical systems: AI and IoT healthcare monitoring, hybrid physics + AI diagnostics, ESP32-based security, and an accessibility-first e-commerce platform. I've completed two industry internships, reached the Caterpillar Tech Challenge 2026 finals, and serve as Vice President Membership of my college Toastmasters club.</p>
            </Reveal>
            <Reveal delay={150} className="card grid grid-cols-2 gap-6 p-6">
              {[["8.0", "CGPA"], ["2", "Internships"], ["700+", "SkillRack problems"], ["4", "Featured projects"]].map(([v, l]) => (
                <div key={l}><p className="text-3xl font-bold text-white">{v}</p><p className="text-sm text-slate-400">{l}</p></div>
              ))}
            </Reveal>
          </div>
        </Section>

        <Section id="skills" label="02 · skills" title="Technical Skills">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g, i) => (
              <Reveal key={g.title} delay={i * 80} className="card p-6">
                <h3 className="text-lg font-semibold text-white">{g.title}</h3>
                {g.note && <p className="text-xs text-slate-500">{g.note}</p>}
                <div className="mt-4 flex flex-wrap gap-2">{g.items.map((s) => <span key={s} className="chip">{s}</span>)}</div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="projects" label="03 · projects" title="Featured Projects">
          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.id} delay={(i % 2) * 120} className="card flex flex-col overflow-hidden">
                <div className="relative flex h-40 items-center justify-between bg-gradient-to-br from-navy to-ink px-8">
                  <div className="absolute inset-0 grid-bg opacity-60" />
                  <Glyph kind={p.glyph} />
                  <span className="relative font-mono text-5xl font-bold text-white/10">{p.id}</span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-xl font-bold text-white">{p.title}</h3>
                  <p className="text-sm text-ice">{p.subtitle}</p>
                  <p className="mt-4 text-slate-400">{p.details}</p>
                  <p className="mt-4 border-l-2 border-volt pl-4 text-slate-200"><span className="font-mono text-xs uppercase text-volt">Outcome </span><br />{p.outcome}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
                  <a href={profile.github} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-volt hover:text-ice"><Icon d={icons.gh} />More on GitHub →</a>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="education" label="04 · education" title="Education & CGPA">
          <div className="relative space-y-6 border-l border-volt/30 pl-8">
            {education.map((e, i) => (
              <Reveal key={e.degree} delay={i * 100} className="card relative p-6">
                <span className="absolute -left-[41px] top-8 h-4 w-4 rounded-full border-2 border-volt bg-ink" />
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div><h3 className="text-lg font-semibold text-white">{e.degree}</h3><p className="text-slate-400">{e.school}</p></div>
                  <div className="text-right"><p className="text-xl font-bold text-volt">{e.score}</p><p className="font-mono text-xs text-slate-500">{e.period}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="experience" label="05 · experience" title="Internships & Certifications">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-5">
              <h3 className="font-mono text-sm text-ice">Internships</h3>
              {internships.map((x, i) => (
                <Reveal key={x.org} delay={i * 100} className="card p-6">
                  <h4 className="text-lg font-semibold text-white">{x.org}</h4>
                  <p className="font-mono text-xs text-volt">{x.period}</p>
                  <p className="mt-3 text-slate-400">{x.note}</p>
                </Reveal>
              ))}
            </div>
            <div className="space-y-5">
              <h3 className="font-mono text-sm text-ice">Certifications</h3>
              {certifications.map((c, i) => (
                <Reveal key={c.name} delay={i * 80} className="card flex items-center justify-between gap-4 p-5">
                  <span className="font-medium text-white">{c.name}</span>
                  <span className="chip shrink-0">{c.by}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>

        <Section id="achievements" label="06 · achievements" title="Achievements">
          <div className="grid gap-5 md:grid-cols-2">
            {achievements.map((a, i) => (
              <Reveal key={a.title} delay={(i % 2) * 100} className="card flex gap-4 p-6">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-volt shadow-[0_0_12px_#2f7bff]" />
                <div>
                  <span className="font-mono text-xs uppercase text-volt">{a.tag}</span>
                  <h3 className="mt-1 font-semibold text-white">{a.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{a.meta}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-6"><a href={profile.skillrack} target="_blank" rel="noreferrer" className="text-sm text-volt hover:text-ice">View SkillRack profile →</a></Reveal>
        </Section>

        <Section id="contact" label="07 · contact" title="Get In Touch">
          <div className="grid gap-10 md:grid-cols-2">
            <Reveal className="space-y-4">
              <p className="text-lg text-slate-300">Open to internships and opportunities in VLSI, RTL design and verification. Let's talk.</p>
              {[
                { h: `mailto:${profile.email}`, l: profile.email, i: icons.mail },
                { h: `tel:+91${profile.phone}`, l: `+91 ${profile.phone}`, i: icons.phone },
                { h: profile.linkedin, l: "LinkedIn", i: icons.in, ext: true },
                { h: profile.github, l: "GitHub", i: icons.gh, ext: true },
              ].map((c) => (
                <a key={c.l} href={c.h} {...(c.ext ? { target: "_blank", rel: "noreferrer" } : {})} className="card flex items-center gap-4 p-4 text-white"><span className="text-volt"><Icon d={c.i} /></span><span className="break-all">{c.l}</span></a>
              ))}
              <a href={profile.resume} download className="btn bg-volt text-white hover:bg-ice hover:text-ink"><Icon d={icons.dl} />Download Resume</a>
            </Reveal>
            <Reveal delay={120}>
              <form onSubmit={send} className="card space-y-4 p-6">
                {([["name", "Your name", "text"], ["email", "Your email", "email"]] as const).map(([k, ph, t]) => (
                  <input key={k} required type={t} placeholder={ph} value={msg[k]} onChange={(e) => setMsg({ ...msg, [k]: e.target.value })} className="w-full rounded-lg border border-white/10 bg-ink/70 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-volt" />
                ))}
                <textarea required rows={5} placeholder="Your message" value={msg.text} onChange={(e) => setMsg({ ...msg, text: e.target.value })} className="w-full rounded-lg border border-white/10 bg-ink/70 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-volt" />
                <button type="submit" className="btn w-full justify-center bg-volt text-white hover:bg-ice hover:text-ink">Send via Email</button>
              </form>
            </Reveal>
          </div>
        </Section>
      </main>

      <footer className="border-t border-white/10 py-8 text-center font-mono text-xs text-slate-500">
        © {new Date().getFullYear()} Guru Ashmitha R · Built with React, TypeScript & Tailwind CSS
      </footer>
    </div>
  );
}
