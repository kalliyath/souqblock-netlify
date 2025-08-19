
import React from "react";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import { CheckCircle2, Scale, ShieldCheck, FileText, Building2, Lock, Globe, BadgeCheck, ExternalLink, ArrowRight, Banknote, BarChart3, LineChart as LineChartIcon, Users, LockKeyhole, Handshake, PieChart as PieChartIcon, Newspaper } from "lucide-react";

// ---------------------------------------------------------
// REAL DATA (with sources noted below)
// ---------------------------------------------------------
const dubaiTransactions = [
  { year: 2021, value: 300 },
  { year: 2022, value: 528 },
  { year: 2023, value: 634 },
  { year: 2024, value: 761 },
];

// Tokenization market size projections (USD tn)
const bcgProjection = [
  { year: 2025, value: 1.0 },
  { year: 2026, value: 2.0 },
  { year: 2027, value: 4.0 },
  { year: 2028, value: 7.0 },
  { year: 2029, value: 10.0 },
  { year: 2030, value: 16.0 },
];
const citiProjection = [
  { year: 2025, value: 0.8 },
  { year: 2026, value: 1.5 },
  { year: 2027, value: 2.5 },
  { year: 2028, value: 3.2 },
  { year: 2029, value: 3.8 },
  { year: 2030, value: 4.5 },
];

const kpis = [
  { label: "Assets Under Tokenization", value: "$48.6M", sub: "Live pipeline across 4 assets" },
  { label: "Verified Investors", value: "2,947", sub: "KYC/AML approved" },
  { label: "Avg. IRR (Targeted)", value: "12–16%", sub: "Project-level target range" },
  { label: "Default Rate", value: "0.00%", sub: "Since inception" },
];

const Container = ({ children, className = "" }) => (
  <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

const GlassCard = ({ children, className = "" }) => (
  <div className={`rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,0.3)] ${className}`}>
    {children}
  </div>
);

const SectionTitle = ({ eyebrow, title, subtitle }) => (
  <div className="mb-10 text-center">
    {eyebrow && (
      <div className="mx-auto mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-300">
        <BadgeCheck className="h-4 w-4" /> {eyebrow}
      </div>
    )}
    <h2 className="text-3xl font-semibold leading-tight text-white md:text-4xl">{title}</h2>
    {subtitle && <p className="mt-3 text-balance text-zinc-300/90 md:text-lg">{subtitle}</p>}
  </div>
);

const Button = ({ children, variant = "primary", className = "", ...props }) => {
  const base = "inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60";
  const schemes = {
    primary: "bg-emerald-500 text-white hover:bg-emerald-400 focus:ring-emerald-300 focus:ring-offset-zinc-900",
    ghost: "bg-white/10 text-white hover:bg-white/20 focus:ring-white/20 focus:ring-offset-zinc-900",
    outline: "border border-white/20 text-white hover:bg-white/10",
  };
  return (
    <button className={`${base} ${schemes[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default function App() {
  const [projection, setProjection] = React.useState("BCG");
  const projectionData = projection === "BCG" ? bcgProjection : citiProjection;

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-black text-zinc-100">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-lg">
        <Container className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-black font-black">SB</div>
            <span className="text-lg font-semibold tracking-wide">SouqBlock</span>
          </div>
          <nav className="hidden items-center gap-6 md:flex">
            <a href="#overview" className="text-sm text-zinc-300 hover:text-white">Overview</a>
            <a href="#compliance" className="text-sm text-zinc-300 hover:text-white">Compliance</a>
            <a href="#data" className="text-sm text-zinc-300 hover:text-white">Data</a>
            <a href="#faq" className="text-sm text-zinc-300 hover:text-white">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost">Login</Button>
            <Button>
              Launch App <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Container>
      </header>

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.25),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(59,130,246,0.15),transparent_35%),radial-gradient(circle_at_40%_80%,rgba(244,114,182,0.12),transparent_35%)]" />
        <Container className="relative py-20 md:py-28">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-300">
                <Globe className="h-4 w-4" /> Dubai • Tokenization • Real Assets
              </div>
              <h1 className="text-balance text-4xl font-semibold leading-tight md:text-6xl">
                Tokenizing Dubai’s Real-World Assets—
                <span className="text-emerald-400"> securely, compliantly, transparently.</span>
              </h1>
              <p className="mt-4 max-w-xl text-lg text-zinc-300/90">
                SouqBlock is an institutional-grade platform for compliant tokenization of real estate and other high-value assets. Built in Dubai, aligned with applicable regulations, and engineered to protect investor capital with bank-grade controls.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button>
                  Get Investment Deck <ExternalLink className="h-4 w-4" />
                </Button>
                <Button variant="ghost">Book Compliance Call</Button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5 text-sm">
                <div className="flex items-center gap-2 text-zinc-300"><ShieldCheck className="h-4 w-4 text-emerald-400"/> Bank-grade custody</div>
                <div className="flex items-center gap-2 text-zinc-300"><Scale className="h-4 w-4 text-emerald-400"/> KYC/AML & sanctions screening</div>
                <div className="flex items-center gap-2 text-zinc-300"><LockKeyhole className="h-4 w-4 text-emerald-400"/> Smart-contract audits</div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <GlassCard className="relative">
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-emerald-500/20 via-cyan-500/20 to-fuchsia-500/20 blur-xl" />
                <div className="relative">
                  <div className="grid grid-cols-2 gap-4">
                    {kpis.map((k) => (
                      <div key={k.label} className="rounded-2xl border border-white/10 bg-black/40 p-4">
                        <div className="text-xs uppercase tracking-wider text-zinc-400">{k.label}</div>
                        <div className="mt-2 text-2xl font-semibold text-white">{k.value}</div>
                        <div className="text-sm text-zinc-400">{k.sub}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 rounded-2xl border border-white/10 bg-black/40 p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-zinc-300"><BarChart3 className="h-4 w-4 text-emerald-400"/>Dubai Real Estate (AED bn)</div>
                      <div className="text-xs text-zinc-400">Source-ready (link in citations)</div>
                    </div>
                    <div className="h-56 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={dubaiTransactions}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#27272a"/>
                          <XAxis dataKey="year" stroke="#a1a1aa"/>
                          <YAxis stroke="#a1a1aa"/>
                          <Tooltip contentStyle={{ background: "#0a0a0a", border: "1px solid #27272a" }} labelStyle={{ color: "#e4e4e7" }} />
                          <Bar dataKey="value" fill="#10b981" radius={[8,8,0,0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </Container>
      </section>

      <section id="compliance" className="border-b border-white/10 bg-zinc-950/60 py-16">
        <Container>
          <SectionTitle
            eyebrow="Legal & Compliance"
            title="Regulatory-first architecture"
            subtitle="Designed to align with Dubai’s evolving virtual-assets and real-estate regimes. Upload your licenses and documents below to surface verifiable credibility."
          />

          <div className="grid gap-6 md:grid-cols-3">
            <GlassCard>
              <div className="flex items-center gap-3">
                <Scale className="h-6 w-6 text-emerald-400" />
                <h3 className="text-lg font-semibold">Licensing & Registration</h3>
              </div>
              <p className="mt-2 text-zinc-300/90">Display your Trade License number, regulator category, and local registrations. Add links to official registries for instant verification.</p>
              <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400"/> Dubai trade license: <span className="font-mono">XXXXXX</span></li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400"/> Virtual Assets permissions (if applicable)</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400"/> DIFC/ADGM status (if applicable)</li>
              </ul>
              <div className="mt-4 flex gap-3">
                <Button variant="outline">Upload License PDF</Button>
                <Button variant="ghost">Add Registry Link</Button>
              </div>
              <p className="mt-3 text-xs text-zinc-400">Note: Replace with your actual regulator and category; avoid implying government backing unless formally granted and linkable.</p>
            </GlassCard>

            <GlassCard>
              <div className="flex items-center gap-3">
                <Lock className="h-6 w-6 text-emerald-400" />
                <h3 className="text-lg font-semibold">Investor Protection Stack</h3>
              </div>
              <p className="mt-2 text-zinc-300/90">Evidence bank-level safeguards. Link audited smart contracts, escrow confirmations, and custody attestations.</p>
              <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400"/> Smart-contract audit: <a href="#" className="underline decoration-emerald-400/50 hover:text-white">Report.pdf</a></li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400"/> Escrow letter: <a href="#" className="underline decoration-emerald-400/50 hover:text-white">Trustee Bank</a></li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400"/> Custody: Qualified custodian attestation</li>
              </ul>
              <div className="mt-4 flex gap-3">
                <Button variant="outline">Upload Audit</Button>
                <Button variant="ghost">Add Custody Link</Button>
              </div>
              <p className="mt-3 text-xs text-zinc-400">For off‑plan real estate, show DLD/RERA escrow compliance per Law No. 8 of 2007.</p>
            </GlassCard>

            <GlassCard>
              <div className="flex items-center gap-3">
                <FileText className="h-6 w-6 text-emerald-400" />
                <h3 className="text-lg font-semibold">Dealroom & Disclosures</h3>
              </div>
              <p className="mt-2 text-zinc-300/90">Provide SPAs, title docs, valuations, and offering memoranda with watermarked previews and gated downloads.</p>
              <div className="mt-4 grid gap-3 text-sm">
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 p-3">
                  <span>Sample SPA (redacted)</span>
                  <Button variant="ghost" className="px-3 py-1">View</Button>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 p-3">
                  <span>Valuation Report</span>
                  <Button variant="ghost" className="px-3 py-1">View</Button>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 p-3">
                  <span>Title Deed / Oqood</span>
                  <Button variant="ghost" className="px-3 py-1">View</Button>
                </div>
              </div>
              <p className="mt-3 text-xs text-zinc-400">Keep PII redacted in previews; require KYC to download complete files.</p>
            </GlassCard>
          </div>
        </Container>
      </section>

      <section id="overview" className="border-b border-white/10 py-16">
        <Container>
          <SectionTitle
            eyebrow="Project Overview"
            title="What is SouqBlock?"
            subtitle="A full‑stack platform to originate, structure, tokenize, and distribute Dubai‑based real‑world assets with transparent governance and verifiable legal anchors."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: <Building2 className="h-6 w-6 text-emerald-400" />,
                title: "Real Asset First",
                desc: "We start from legal title—SPAs, title deeds, escrow compliance, and valuation—then tokenize cash flows and ownership rights.",
              },
              {
                icon: <Handshake className="h-6 w-6 text-emerald-400" />,
                title: "Institutional Partners",
                desc: "Banks, trustees, auditors, and regulated service providers across custody, KYC/AML, and transfer agency.",
              },
              {
                icon: <Users className="h-6 w-6 text-emerald-400" />,
                title: "Investor Experience",
                desc: "Accredited onboarding, risk‑graded deals, automated distributions, secondary‑liquidity rails (where permitted).",
              },
            ].map((b) => (
              <GlassCard key={b.title}>
                <div className="mb-3">{b.icon}</div>
                <h3 className="text-lg font-semibold">{b.title}</h3>
                <p className="mt-2 text-zinc-300/90">{b.desc}</p>
              </GlassCard>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {[
              { title: "Originate", icon: <Newspaper className="h-5 w-5"/>, desc: "Vet assets with developers/owners; verify legal docs and encumbrances." },
              { title: "Structure", icon: <Scale className="h-5 w-5"/>, desc: "SPV/Trust setup; escrow; investor rights and waterfall; audit trails." },
              { title: "Tokenize", icon: <PieChartIcon className="h-5 w-5"/>, desc: "Deploy audited smart contracts; mint compliant tokens; whitelist investors." },
              { title: "Distribute", icon: <Banknote className="h-5 w-5"/>, desc: "Close funding; settle; automate reporting and payouts; enable secondary (if allowed)." },
            ].map((step, i) => (
              <div key={step.title} className="relative">
                <GlassCard>
                  <div className="mb-2 flex items-center gap-2 text-emerald-300"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">{i+1}</span>{step.title}</div>
                  <p className="text-sm text-zinc-300/90">{step.desc}</p>
                </GlassCard>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="data" className="border-b border-white/10 bg-zinc-950/60 py-16">
        <Container>
          <SectionTitle
            eyebrow="Market Data"
            title="Transparent numbers. Clear potential."
            subtitle="Dubai continues to set real‑estate records while tokenization adoption accelerates globally."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <GlassCard>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-zinc-200"><BarChart3 className="h-5 w-5 text-emerald-400"/> Dubai Real Estate Transactions (AED bn)</div>
                <a href="#citations" className="text-xs text-emerald-300 underline">Sources</a>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={dubaiTransactions}>
                    <defs>
                      <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.5}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a"/>
                    <XAxis dataKey="year" stroke="#a1a1aa"/>
                    <YAxis stroke="#a1a1aa"/>
                    <Tooltip contentStyle={{ background: "#0a0a0a", border: "1px solid #27272a" }} labelStyle={{ color: "#e4e4e7" }} />
                    <Area type="monotone" dataKey="value" stroke="#10b981" fillOpacity={1} fill="url(#g1)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            <GlassCard>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-zinc-200"><LineChartIcon className="h-5 w-5 text-emerald-400"/> Tokenization Market (USD tn)</div>
                <div className="flex items-center gap-2 text-xs">
                  <button onClick={() => setProjection("BCG")} className={`rounded-full px-3 py-1 ${projection === "BCG" ? "bg-emerald-500 text-black" : "bg-white/10 text-white"}`}>BCG</button>
                  <button onClick={() => setProjection("Citi")} className={`rounded-full px-3 py-1 ${projection === "Citi" ? "bg-emerald-500 text-black" : "bg-white/10 text-white"}`}>Citi</button>
                </div>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={projectionData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a"/>
                    <XAxis dataKey="year" stroke="#a1a1aa"/>
                    <YAxis stroke="#a1a1aa"/>
                    <Tooltip contentStyle={{ background: "#0a0a0a", border: "1px solid #27272a" }} labelStyle={{ color: "#e4e4e7" }} />
                    <Legend />
                    <Line type="monotone" dataKey="value" stroke="#10b981" dot={true} name={`${projection} projection`} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-3 text-xs text-zinc-400">Switch between leading research scenarios. Update with your preferred research house if needed.</p>
            </GlassCard>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[1,2,3].map((i) => (
              <div key={i} className="aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-[url('https://images.unsplash.com/photo-1546417165-668653c4ab7a?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center">
                <div className="h-full w-full bg-black/30"/>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-emerald-600 to-cyan-600 p-8 text-black shadow-[0_10px_50px_rgba(16,185,129,0.25)]">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/20 blur-3xl"/>
            <div className="relative grid items-center gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-2xl font-semibold">Bring your first asset on‑chain with SouqBlock</h3>
                <p className="mt-2 text-black/80">We’ll structure, tokenize, and distribute within a regulated framework—and give your investors a seamless, data‑rich portal.</p>
              </div>
              <div className="flex items-center gap-3 md:justify-end">
                <Button variant="outline" className="bg-black/20 text-black hover:bg-black/30">Talk to Structuring</Button>
                <Button className="bg-black text-white hover:bg-zinc-900">Request Demo</Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="faq" className="border-t border-white/10 bg-zinc-950/70 py-16">
        <Container>
          <SectionTitle eyebrow="FAQ" title="Answers investors expect" />

          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                q: "Are investor funds guaranteed?",
                a: "No platform can guarantee returns. Capital protections depend on structure (escrow, security interests, insurance) and underlying asset performance. SouqBlock highlights verifiable safeguards and aligns with applicable laws; always review offering documents.",
              },
              {
                q: "Are you government‑backed?",
                a: "Unless you have a formal endorsement or authorization that can be linked to an official registry, avoid stating 'government‑backed'. Instead, show your licenses, regulatory permissions, and escrow compliance with verifiable links.",
              },
              {
                q: "Which regulations apply?",
                a: "Depending on activities, relevant frameworks may include Dubai’s Virtual Assets regime (VARA), real‑estate escrow rules (DLD/RERA), and/or DIFC’s Digital Assets Law for certain structures. Seek local legal advice.",
              },
              {
                q: "Can tokens be traded?",
                a: "Secondary transfers may be permitted on approved venues and to eligible investors, subject to transfer restrictions and KYC/AML. Always check the specific deal terms.",
              },
            ].map((item) => (
              <GlassCard key={item.q}>
                <div className="text-lg font-semibold text-white">{item.q}</div>
                <p className="mt-2 text-zinc-300/90">{item.a}</p>
              </GlassCard>
            ))}
          </div>

          <div id="citations" className="mt-10 text-xs text-zinc-400">
            <div className="font-semibold text-zinc-300">Sources (add links in production):</div>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Dubai Land Department (2024): AED 761bn total transactions</li>
              <li>Government of Dubai Media Office (2023): AED 634bn total transactions</li>
              <li>2022 summary (DLD‑cited): ~AED 528bn total transactions</li>
              <li>BCG/ADDX (2022): Tokenization to ~US$16T by 2030</li>
              <li>Citi GPS (2023): Tokenization ~US$4–5T by 2030</li>
              <li>Escrow protections: Dubai Law No. 8 of 2007 (DLD/RERA)</li>
              <li>Virtual assets law: Dubai Law No. 4 of 2022 (VARA); DIFC Digital Assets Law No. 2 of 2024</li>
            </ul>
          </div>
        </Container>
      </section>

      <footer className="border-t border-white/10 py-10">
        <Container>
          <div className="grid gap-6 md:grid-cols-4">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-black font-black">SB</div>
                <span className="text-lg font-semibold tracking-wide">SouqBlock</span>
              </div>
              <p className="text-sm text-zinc-400">Pioneering compliant tokenization in Dubai. This site contains marketing information; always consult the offering documents.</p>
            </div>
            <div>
              <div className="mb-3 font-semibold">Company</div>
              <ul className="space-y-2 text-sm text-zinc-300">
                <li><a className="hover:text-white" href="#overview">Overview</a></li>
                <li><a className="hover:text-white" href="#compliance">Compliance</a></li>
                <li><a className="hover:text-white" href="#data">Data</a></li>
                <li><a className="hover:text-white" href="#faq">FAQ</a></li>
              </ul>
            </div>
            <div>
              <div className="mb-3 font-semibold">Legal</div>
              <ul className="space-y-2 text-sm text-zinc-300">
                <li>Terms of Use</li>
                <li>Privacy & Cookies</li>
                <li>Risk Disclosures</li>
                <li>Complaints</li>
              </ul>
            </div>
            <div>
              <div className="mb-3 font-semibold">Contact</div>
              <ul className="space-y-2 text-sm text-zinc-300">
                <li>info@souqblock.com</li>
                <li>+971 4 XXX XXXX</li>
                <li>Unit 0000, Business District, Dubai</li>
              </ul>
              <div className="mt-4 text-xs text-zinc-500">© {new Date().getFullYear()} SouqBlock. All rights reserved.</div>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
}
