import { ArrowUpRight, ArrowRight, Search, Bell, Zap, Asterisk, MapPin, Plus } from "lucide-react";
import "./_group.css";

const PALETTE = {
  bg: "#0A0A0A",
  bgAlt: "#111111",
  surface: "#161616",
  surfaceHi: "#1C1C1C",
  line: "rgba(255,255,255,0.08)",
  lineStrong: "rgba(255,255,255,0.18)",
  paper: "#F4F1E8",
  muted: "rgba(244,241,232,0.6)",
  mutedSoft: "rgba(244,241,232,0.42)",
  accent: "#E5FF3F",
  accent2: "#FF5C1A",
  accent3: "#7BD8FF",
};

const CAMPAIGNS = [
  {
    no: "001",
    cat: "Medical",
    title: "Five days. Twelve thousand. One newborn.",
    location: "Oshakati",
    img: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=1200&auto=format&fit=crop",
    raised: 45000, goal: 60000, donors: 112, daysLeft: 5,
    tag: "URGENT",
  },
  {
    no: "002",
    cat: "Education",
    title: "Maria's last semester at UNAM, paid in 34 small acts.",
    location: "Windhoek",
    img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=900&auto=format&fit=crop",
    raised: 12500, goal: 25000, donors: 34, daysLeft: 12,
    tag: "TRENDING",
  },
  {
    no: "003",
    cat: "Small Business",
    title: "Petrus's spaza shop, and the fire that wasn't the end.",
    location: "Katutura",
    img: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=900&auto=format&fit=crop",
    raised: 8200, goal: 15000, donors: 18, daysLeft: 20,
    tag: "NEW",
  },
  {
    no: "004",
    cat: "Youth",
    title: "Boots, a kit, a Saturday season for the U-15s.",
    location: "Swakopmund",
    img: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=900&auto=format&fit=crop",
    raised: 3500, goal: 10000, donors: 9, daysLeft: 25,
    tag: "STARTED TODAY",
  },
];

const STATS = [
  { value: "N$2.4M", label: "Raised on-platform" },
  { value: "1,204", label: "Campaigns funded" },
  { value: "8,517", label: "Donors / 14 regions" },
  { value: "01D", label: "Avg withdrawal time" },
];

const STEPS = [
  { no: "01", title: "Write it raw.", body: "Set your goal in NAD. Add the photos. The bill, the X-ray, the school letter — receipts welcome." },
  { no: "02", title: "Send the link.", body: "WhatsApp does the heavy lifting. So do church groups, group chats, the cashier at Pep." },
  { no: "03", title: "Withdraw, locally.", body: "FNB, Standard, Bank Windhoek, Nedbank. e-Wallet in. EFT out. No foreign rails." },
];

const MARQUEE = [
  "RAISED IN NAMIBIA",
  "WITHDRAWN IN NAD",
  "NO FOREIGN PROCESSORS",
  "EWALLET / BLUEWALLET / EFT / CARD",
  "FROM WINDHOEK TO RUNDU",
  "KEEP THE STORY HOME",
];

const NAV = ["Discover", "Categories", "How it works", "About"];

const LIVE_FEED = [
  { who: "Selma I.", amount: 250, where: "Walvis Bay", to: "Tangeni's Surgery", t: "12s ago" },
  { who: "Anonymous", amount: 1000, where: "Windhoek", to: "Maria @ UNAM", t: "47s ago" },
  { who: "Petrus N.", amount: 75, where: "Otjiwarongo", to: "Swakop U-15s", t: "2m ago" },
  { who: "Helena K.", amount: 500, where: "Rundu", to: "Spaza Shop Rebuild", t: "3m ago" },
  { who: "Tangeni S.", amount: 150, where: "Oshakati", to: "Tangeni's Surgery", t: "4m ago" },
];

const Bar = () => (
  <span style={{ display: "inline-block", width: 18, height: 2, background: PALETTE.accent, verticalAlign: "middle", marginRight: 10 }} />
);

const Eyebrow = ({ children, color = PALETTE.accent }: { children: React.ReactNode; color?: string }) => (
  <div
    className="nf-mono"
    style={{
      fontSize: 11,
      letterSpacing: "0.22em",
      textTransform: "uppercase",
      color,
      fontWeight: 700,
      display: "inline-flex",
      alignItems: "center",
    }}
  >
    <Bar />
    {children}
  </div>
);

function ProgressBold({
  raised, goal, donors, daysLeft, dark = true,
}: { raised: number; goal: number; donors: number; daysLeft: number; dark?: boolean }) {
  const pct = Math.min(100, Math.round((raised / goal) * 100));
  const fg = dark ? PALETTE.paper : "#0A0A0A";
  const sub = dark ? PALETTE.muted : "rgba(10,10,10,0.6)";
  const trackBg = dark ? "rgba(255,255,255,0.10)" : "rgba(10,10,10,0.10)";
  return (
    <div>
      <div className="flex items-end justify-between" style={{ marginBottom: 10 }}>
        <div className="nf-display" style={{ fontSize: 28, fontWeight: 800, color: fg, letterSpacing: "-0.03em", lineHeight: 1 }}>
          N${raised.toLocaleString()}
        </div>
        <div className="nf-mono" style={{ fontSize: 12, color: PALETTE.accent, fontWeight: 700, letterSpacing: "0.1em" }}>
          {pct}%
        </div>
      </div>
      <div style={{ height: 6, background: trackBg, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, width: `${pct}%`, background: PALETTE.accent }} />
      </div>
      <div className="flex items-center justify-between" style={{ marginTop: 10 }}>
        <div className="nf-mono" style={{ fontSize: 11, color: sub, letterSpacing: "0.08em", textTransform: "uppercase" }}>
          of N${goal.toLocaleString()} goal
        </div>
        <div className="nf-mono" style={{ fontSize: 11, color: sub, letterSpacing: "0.08em", textTransform: "uppercase" }}>
          {donors} donors · {daysLeft}d left
        </div>
      </div>
    </div>
  );
}

export function LandingBold() {
  return (
    <div
      className="namfund-root"
      style={{
        minHeight: "100vh",
        background: PALETTE.bg,
        color: PALETTE.paper,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* grain */}
      <div
        className="nf-grain"
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.18,
          mixBlendMode: "screen",
          pointerEvents: "none",
          backgroundImage: "radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)",
          backgroundSize: "3px 3px",
          zIndex: 1,
        }}
      />

      <div style={{ position: "relative", zIndex: 10 }}>
        {/* ======= Header ======= */}
        <header
          style={{
            position: "sticky",
            top: 0,
            zIndex: 30,
            background: "rgba(10,10,10,0.85)",
            backdropFilter: "blur(12px)",
            borderBottom: `1px solid ${PALETTE.line}`,
          }}
        >
          <div
            className="flex items-center justify-between"
            style={{ maxWidth: 1320, margin: "0 auto", padding: "18px 32px" }}
          >
            <div className="flex items-center" style={{ gap: 40 }}>
              <div className="flex items-center" style={{ gap: 10 }}>
                <div
                  style={{
                    width: 30,
                    height: 30,
                    background: PALETTE.accent,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#0A0A0A",
                    fontWeight: 900,
                  }}
                >
                  <Asterisk size={20} strokeWidth={3} />
                </div>
                <span
                  className="nf-display"
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    letterSpacing: "-0.04em",
                    color: PALETTE.paper,
                  }}
                >
                  NAMFUND<span style={{ color: PALETTE.accent }}>/</span>
                </span>
              </div>
              <nav className="flex items-center" style={{ gap: 28 }}>
                {NAV.map((n, i) => (
                  <a
                    key={n}
                    href="#"
                    className="nf-mono"
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: i === 0 ? PALETTE.accent : PALETTE.muted,
                      textDecoration: "none",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")} {n}
                  </a>
                ))}
              </nav>
            </div>
            <div className="flex items-center" style={{ gap: 14 }}>
              <div
                className="flex items-center"
                style={{
                  gap: 8,
                  border: `1px solid ${PALETTE.line}`,
                  padding: "8px 12px",
                  width: 220,
                  background: PALETTE.surface,
                }}
              >
                <Search size={13} style={{ color: PALETTE.mutedSoft }} />
                <span className="nf-mono" style={{ fontSize: 11, color: PALETTE.mutedSoft, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  Search
                </span>
              </div>
              <Bell size={16} style={{ color: PALETTE.muted }} />
              <button
                className="nf-mono"
                style={{
                  background: "transparent",
                  border: `1px solid ${PALETTE.lineStrong}`,
                  color: PALETTE.paper,
                  padding: "10px 14px",
                  fontSize: 12,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Sign in
              </button>
              <button
                className="nf-mono"
                style={{
                  background: PALETTE.accent,
                  border: "none",
                  color: "#0A0A0A",
                  padding: "10px 16px",
                  fontSize: 12,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  fontWeight: 800,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                Start now <ArrowUpRight size={14} strokeWidth={3} />
              </button>
            </div>
          </div>
        </header>

        {/* ======= Hero ======= */}
        <section style={{ padding: "56px 32px 0", position: "relative" }}>
          <div style={{ maxWidth: 1320, margin: "0 auto" }}>
            {/* Top meta strip */}
            <div
              className="flex items-center justify-between"
              style={{
                paddingBottom: 18,
                borderBottom: `1px solid ${PALETTE.line}`,
                marginBottom: 40,
              }}
            >
              <Eyebrow>Vol. 26 · Issue 04 · Founding Edition</Eyebrow>
              <div
                className="nf-mono"
                style={{
                  fontSize: 11,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: PALETTE.muted,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <span style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: "#22c55e",
                  boxShadow: "0 0 0 4px rgba(34,197,94,0.18)",
                }} />
                LIVE · 47 active campaigns
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 48, alignItems: "end" }}>
              <div>
                <h1
                  className="nf-display"
                  style={{
                    fontSize: 168,
                    lineHeight: 0.86,
                    letterSpacing: "-0.06em",
                    fontWeight: 800,
                    margin: 0,
                    color: PALETTE.paper,
                  }}
                >
                  RAISE
                  <br />
                  <span style={{ color: PALETTE.accent }}>LOUD.</span>
                  <br />
                  <span style={{ fontStyle: "italic", fontWeight: 500 }}>Spend home.</span>
                </h1>
              </div>
              <div style={{ paddingBottom: 24 }}>
                <p
                  style={{
                    fontSize: 18,
                    lineHeight: 1.5,
                    color: PALETTE.muted,
                    marginBottom: 28,
                    maxWidth: 420,
                  }}
                >
                  NamFund is the Namibian crowdfunding platform built for the way money actually moves here.
                  Pages live in minutes. Funds land at <strong style={{ color: PALETTE.paper }}>FNB, Standard, Bank Windhoek, Nedbank</strong> by close of business.
                </p>
                <div className="flex items-center" style={{ gap: 12, marginBottom: 24 }}>
                  <button
                    className="nf-mono"
                    style={{
                      background: PALETTE.accent,
                      color: "#0A0A0A",
                      border: "none",
                      padding: "18px 24px",
                      fontSize: 13,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      fontWeight: 800,
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    Start a campaign <ArrowUpRight size={16} strokeWidth={3} />
                  </button>
                  <button
                    className="nf-mono"
                    style={{
                      background: "transparent",
                      color: PALETTE.paper,
                      border: `1px solid ${PALETTE.lineStrong}`,
                      padding: "18px 24px",
                      fontSize: 13,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Browse causes
                  </button>
                </div>
                <div
                  className="nf-mono"
                  style={{
                    fontSize: 11,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: PALETTE.mutedSoft,
                  }}
                >
                  No setup fee · 4.9% + N$3 per donation · Withdraw any working day
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======= Marquee ======= */}
        <section
          style={{
            background: PALETTE.accent,
            color: "#0A0A0A",
            borderTop: `1px solid #0A0A0A`,
            borderBottom: `1px solid #0A0A0A`,
            overflow: "hidden",
            marginTop: 64,
          }}
        >
          <div
            className="nf-display flex items-center"
            style={{
              padding: "20px 0",
              fontSize: 36,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              whiteSpace: "nowrap",
              gap: 32,
            }}
          >
            {[...MARQUEE, ...MARQUEE].map((m, i) => (
              <span key={i} className="flex items-center" style={{ gap: 32 }}>
                {m}
                <Plus size={20} strokeWidth={3} style={{ flexShrink: 0 }} />
              </span>
            ))}
          </div>
        </section>

        {/* ======= Hero campaign + live feed ======= */}
        <section style={{ padding: "80px 32px 0" }}>
          <div style={{ maxWidth: 1320, margin: "0 auto" }}>
            <div className="flex items-end justify-between" style={{ marginBottom: 28 }}>
              <Eyebrow>Cover Story · This Week</Eyebrow>
              <a
                href="#"
                className="nf-mono"
                style={{
                  fontSize: 12,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: PALETTE.paper,
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  borderBottom: `1px solid ${PALETTE.accent}`,
                  paddingBottom: 4,
                }}
              >
                Open the front page <ArrowRight size={14} />
              </a>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 24 }}>
              {/* Hero card */}
              <article
                style={{
                  background: PALETTE.surface,
                  border: `1px solid ${PALETTE.line}`,
                  position: "relative",
                  overflow: "hidden",
                  display: "grid",
                  gridTemplateRows: "1fr auto",
                }}
              >
                <div style={{ position: "relative", height: 460, overflow: "hidden" }}>
                  <img
                    src={CAMPAIGNS[0].img}
                    alt=""
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "saturate(1.05)" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(10,10,10,0.1) 30%, rgba(10,10,10,0.85) 100%)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: 24,
                      left: 24,
                      display: "flex",
                      gap: 10,
                    }}
                  >
                    <span
                      className="nf-mono"
                      style={{
                        background: PALETTE.accent2,
                        color: "#0A0A0A",
                        fontSize: 11,
                        letterSpacing: "0.18em",
                        fontWeight: 800,
                        padding: "6px 10px",
                        textTransform: "uppercase",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <Zap size={12} strokeWidth={3} /> {CAMPAIGNS[0].tag}
                    </span>
                    <span
                      className="nf-mono"
                      style={{
                        background: "rgba(10,10,10,0.7)",
                        color: PALETTE.paper,
                        border: `1px solid ${PALETTE.lineStrong}`,
                        fontSize: 11,
                        letterSpacing: "0.18em",
                        fontWeight: 700,
                        padding: "6px 10px",
                        textTransform: "uppercase",
                      }}
                    >
                      № {CAMPAIGNS[0].no} · {CAMPAIGNS[0].cat}
                    </span>
                  </div>
                  <div style={{ position: "absolute", left: 24, right: 24, bottom: 24 }}>
                    <div
                      className="nf-mono flex items-center"
                      style={{ gap: 6, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: PALETTE.muted, marginBottom: 12 }}
                    >
                      <MapPin size={12} /> {CAMPAIGNS[0].location} · 8 min read
                    </div>
                    <h2
                      className="nf-display"
                      style={{
                        fontSize: 52,
                        lineHeight: 0.96,
                        letterSpacing: "-0.035em",
                        fontWeight: 700,
                        color: PALETTE.paper,
                        margin: 0,
                        maxWidth: 640,
                      }}
                    >
                      {CAMPAIGNS[0].title}
                    </h2>
                  </div>
                </div>
                <div style={{ padding: 28, borderTop: `1px solid ${PALETTE.line}`, display: "grid", gridTemplateColumns: "1.4fr auto", gap: 28, alignItems: "center" }}>
                  <ProgressBold {...CAMPAIGNS[0]} />
                  <button
                    className="nf-mono"
                    style={{
                      background: PALETTE.paper,
                      color: "#0A0A0A",
                      border: "none",
                      padding: "16px 22px",
                      fontSize: 12,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      fontWeight: 800,
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      whiteSpace: "nowrap",
                    }}
                  >
                    Donate now <ArrowUpRight size={14} strokeWidth={3} />
                  </button>
                </div>
              </article>

              {/* Live feed */}
              <aside
                style={{
                  background: PALETTE.surface,
                  border: `1px solid ${PALETTE.line}`,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  className="flex items-center justify-between"
                  style={{ padding: "20px 22px", borderBottom: `1px solid ${PALETTE.line}` }}
                >
                  <Eyebrow>Live Feed</Eyebrow>
                  <span
                    className="nf-mono"
                    style={{ fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: PALETTE.mutedSoft }}
                  >
                    Auto-refresh
                  </span>
                </div>
                <ul style={{ listStyle: "none", margin: 0, padding: 0, flex: 1 }}>
                  {LIVE_FEED.map((f, i) => (
                    <li
                      key={i}
                      style={{
                        padding: "16px 22px",
                        borderBottom: i < LIVE_FEED.length - 1 ? `1px solid ${PALETTE.line}` : "none",
                        display: "grid",
                        gridTemplateColumns: "auto 1fr auto",
                        gap: 14,
                        alignItems: "center",
                      }}
                    >
                      <div
                        style={{
                          width: 38, height: 38,
                          background: PALETTE.bgAlt,
                          border: `1px solid ${PALETTE.line}`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 12, fontWeight: 800, color: PALETTE.accent,
                        }}
                        className="nf-mono"
                      >
                        {f.who.split(" ").map((s) => s[0]).join("").slice(0, 2)}
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 13, color: PALETTE.paper, fontWeight: 600, marginBottom: 2 }}>
                          <span style={{ color: PALETTE.accent }}>+N${f.amount}</span> · {f.who}
                        </div>
                        <div className="nf-mono" style={{ fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: PALETTE.mutedSoft }}>
                          {f.where} → {f.to}
                        </div>
                      </div>
                      <div className="nf-mono" style={{ fontSize: 10, color: PALETTE.mutedSoft, letterSpacing: "0.08em" }}>
                        {f.t}
                      </div>
                    </li>
                  ))}
                </ul>
                <div style={{ padding: "16px 22px", borderTop: `1px solid ${PALETTE.line}` }}>
                  <a
                    href="#"
                    className="nf-mono"
                    style={{
                      fontSize: 11,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: PALETTE.accent,
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    Watch every donation <ArrowRight size={12} />
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ======= Stats ledger ======= */}
        <section style={{ padding: "96px 32px 0" }}>
          <div style={{ maxWidth: 1320, margin: "0 auto" }}>
            <div style={{ marginBottom: 24 }}>
              <Eyebrow>The Ledger · 2026 YTD</Eyebrow>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                borderTop: `1px solid ${PALETTE.lineStrong}`,
                borderBottom: `1px solid ${PALETTE.lineStrong}`,
              }}
            >
              {STATS.map((s, i) => (
                <div
                  key={s.label}
                  style={{
                    padding: "36px 28px",
                    borderRight: i < STATS.length - 1 ? `1px solid ${PALETTE.line}` : "none",
                    position: "relative",
                  }}
                >
                  <div
                    className="nf-mono"
                    style={{
                      position: "absolute",
                      top: 12,
                      right: 14,
                      fontSize: 10,
                      color: PALETTE.mutedSoft,
                      letterSpacing: "0.16em",
                    }}
                  >
                    /{String(i + 1).padStart(2, "0")}
                  </div>
                  <div
                    className="nf-display"
                    style={{
                      fontSize: 88,
                      lineHeight: 0.92,
                      letterSpacing: "-0.045em",
                      fontWeight: 800,
                      color: i === 0 ? PALETTE.accent : PALETTE.paper,
                      marginBottom: 16,
                    }}
                  >
                    {s.value}
                  </div>
                  <div
                    className="nf-mono"
                    style={{
                      fontSize: 11,
                      letterSpacing: "0.16em",
                      textTransform: "uppercase",
                      color: PALETTE.muted,
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======= Featured grid ======= */}
        <section style={{ padding: "96px 32px 0" }}>
          <div style={{ maxWidth: 1320, margin: "0 auto" }}>
            <div className="flex items-end justify-between" style={{ marginBottom: 36 }}>
              <div style={{ maxWidth: 720 }}>
                <Eyebrow>The Front Page</Eyebrow>
                <h2
                  className="nf-display"
                  style={{
                    fontSize: 80,
                    lineHeight: 0.94,
                    letterSpacing: "-0.04em",
                    fontWeight: 800,
                    margin: "16px 0 0",
                  }}
                >
                  Three campaigns
                  <br />
                  <em style={{ fontWeight: 500, color: PALETTE.accent }}>worth a Sunday read.</em>
                </h2>
              </div>
              <button
                className="nf-mono"
                style={{
                  background: "transparent",
                  border: `1px solid ${PALETTE.lineStrong}`,
                  color: PALETTE.paper,
                  padding: "14px 18px",
                  fontSize: 12,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                See all 1,204 <ArrowUpRight size={14} strokeWidth={2.5} />
              </button>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 0,
                borderTop: `1px solid ${PALETTE.lineStrong}`,
              }}
            >
              {CAMPAIGNS.slice(1).map((c, i) => (
                <article
                  key={c.no}
                  style={{
                    padding: "28px 24px 32px",
                    borderRight: i < 2 ? `1px solid ${PALETTE.line}` : "none",
                    borderBottom: `1px solid ${PALETTE.lineStrong}`,
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    gap: 22,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="nf-mono"
                      style={{
                        fontSize: 11,
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: PALETTE.accent,
                        fontWeight: 800,
                      }}
                    >
                      № {c.no} / {c.cat}
                    </span>
                    <span
                      className="nf-mono"
                      style={{
                        fontSize: 10,
                        letterSpacing: "0.16em",
                        textTransform: "uppercase",
                        color: PALETTE.mutedSoft,
                      }}
                    >
                      {c.tag}
                    </span>
                  </div>
                  <div style={{ position: "relative", overflow: "hidden", height: 220, border: `1px solid ${PALETTE.line}` }}>
                    <img src={c.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    <div
                      style={{
                        position: "absolute",
                        inset: "auto 0 0 0",
                        background: "linear-gradient(180deg, transparent, rgba(10,10,10,0.6))",
                        height: 80,
                      }}
                    />
                    <div
                      className="nf-mono"
                      style={{
                        position: "absolute",
                        bottom: 12,
                        left: 12,
                        fontSize: 10,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: PALETTE.paper,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 5,
                      }}
                    >
                      <MapPin size={11} /> {c.location}
                    </div>
                  </div>
                  <h3
                    className="nf-display"
                    style={{
                      fontSize: 26,
                      lineHeight: 1.1,
                      letterSpacing: "-0.025em",
                      fontWeight: 700,
                      color: PALETTE.paper,
                      margin: 0,
                      flex: 1,
                    }}
                  >
                    {c.title}
                  </h3>
                  <ProgressBold {...c} />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ======= Pull quote ======= */}
        <section style={{ padding: "120px 32px" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
            <Eyebrow color={PALETTE.accent2}>From the Founder</Eyebrow>
            <blockquote
              className="nf-display"
              style={{
                fontSize: 64,
                lineHeight: 1.05,
                letterSpacing: "-0.035em",
                fontWeight: 600,
                fontStyle: "italic",
                color: PALETTE.paper,
                margin: "24px 0 32px",
              }}
            >
              "We aren't a foreign donation page with a Namibian address.
              We're a <span style={{ color: PALETTE.accent, fontStyle: "normal", fontWeight: 800 }}>Namibian fund</span> with the rails to match —
              built for e-Wallet, FNB, and the WhatsApp share."
            </blockquote>
            <div
              className="nf-mono"
              style={{
                fontSize: 12,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: PALETTE.muted,
              }}
            >
              Tangeni Shipanga · Founder · Windhoek
            </div>
          </div>
        </section>

        {/* ======= How it works ======= */}
        <section
          style={{
            padding: "96px 32px",
            background: PALETTE.bgAlt,
            borderTop: `1px solid ${PALETTE.line}`,
            borderBottom: `1px solid ${PALETTE.line}`,
          }}
        >
          <div style={{ maxWidth: 1320, margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 48, marginBottom: 56 }}>
              <div>
                <Eyebrow>How NamFund Works</Eyebrow>
                <h2
                  className="nf-display"
                  style={{
                    fontSize: 96,
                    lineHeight: 0.92,
                    letterSpacing: "-0.05em",
                    fontWeight: 800,
                    margin: "16px 0 0",
                  }}
                >
                  Three steps.
                  <br />
                  <span style={{ color: PALETTE.accent }}>No middlemen</span>
                  <br />
                  across the ocean.
                </h2>
              </div>
              <div style={{ alignSelf: "end", paddingBottom: 12 }}>
                <p style={{ fontSize: 17, lineHeight: 1.55, color: PALETTE.muted, marginBottom: 20, maxWidth: 460 }}>
                  We charge <strong style={{ color: PALETTE.paper }}>4.9% + N$3</strong> per donation. Single line item, no
                  monthly subscription, no setup fee, no card-on-file. Withdraw to any
                  Namibian bank in one working day — never longer.
                </p>
                <a
                  href="#"
                  className="nf-mono"
                  style={{
                    fontSize: 12,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: PALETTE.accent,
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    borderBottom: `1px solid ${PALETTE.accent}`,
                    paddingBottom: 4,
                  }}
                >
                  Read the full fee breakdown <ArrowRight size={14} />
                </a>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 0,
                border: `1px solid ${PALETTE.lineStrong}`,
              }}
            >
              {STEPS.map((s, i) => (
                <div
                  key={s.no}
                  style={{
                    padding: "40px 32px 36px",
                    borderRight: i < STEPS.length - 1 ? `1px solid ${PALETTE.lineStrong}` : "none",
                    background: PALETTE.bg,
                    position: "relative",
                  }}
                >
                  <div
                    className="nf-display"
                    style={{
                      fontSize: 96,
                      lineHeight: 0.9,
                      fontWeight: 800,
                      letterSpacing: "-0.05em",
                      color: PALETTE.accent,
                      marginBottom: 28,
                    }}
                  >
                    {s.no}
                  </div>
                  <h3
                    className="nf-display"
                    style={{
                      fontSize: 28,
                      letterSpacing: "-0.025em",
                      fontWeight: 700,
                      color: PALETTE.paper,
                      marginBottom: 14,
                    }}
                  >
                    {s.title}
                  </h3>
                  <p style={{ fontSize: 15, lineHeight: 1.6, color: PALETTE.muted, margin: 0 }}>{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======= CTA ======= */}
        <section style={{ padding: "120px 32px" }}>
          <div
            style={{
              maxWidth: 1320,
              margin: "0 auto",
              background: PALETTE.accent,
              color: "#0A0A0A",
              padding: "80px 64px",
              position: "relative",
              overflow: "hidden",
              display: "grid",
              gridTemplateColumns: "1.4fr auto",
              gap: 48,
              alignItems: "center",
            }}
          >
            <div
              className="nf-display"
              style={{
                position: "absolute",
                top: -40,
                right: -20,
                fontSize: 320,
                lineHeight: 0.8,
                fontWeight: 800,
                letterSpacing: "-0.06em",
                color: "rgba(10,10,10,0.06)",
                pointerEvents: "none",
              }}
            >
              N$
            </div>
            <div style={{ position: "relative", zIndex: 1 }}>
              <div
                className="nf-mono"
                style={{
                  fontSize: 11,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  fontWeight: 800,
                  marginBottom: 22,
                }}
              >
                / Ready when you are
              </div>
              <h2
                className="nf-display"
                style={{
                  fontSize: 96,
                  lineHeight: 0.92,
                  letterSpacing: "-0.05em",
                  fontWeight: 800,
                  margin: 0,
                }}
              >
                Tell the story.
                <br />
                <em style={{ fontWeight: 500 }}>The country's listening.</em>
              </h2>
            </div>
            <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
              <button
                className="nf-mono"
                style={{
                  background: "#0A0A0A",
                  color: PALETTE.accent,
                  border: "none",
                  padding: "22px 32px",
                  fontSize: 14,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  fontWeight: 800,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  whiteSpace: "nowrap",
                }}
              >
                Start a campaign <ArrowUpRight size={18} strokeWidth={3} />
              </button>
              <button
                className="nf-mono"
                style={{
                  background: "transparent",
                  color: "#0A0A0A",
                  border: "1px solid rgba(10,10,10,0.4)",
                  padding: "22px 32px",
                  fontSize: 14,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                Browse causes
              </button>
            </div>
          </div>
        </section>

        {/* ======= Footer ======= */}
        <footer
          style={{
            background: PALETTE.bgAlt,
            borderTop: `1px solid ${PALETTE.line}`,
            padding: "64px 32px 32px",
          }}
        >
          <div style={{ maxWidth: 1320, margin: "0 auto" }}>
            <div
              className="nf-display"
              style={{
                fontSize: 144,
                lineHeight: 0.85,
                letterSpacing: "-0.05em",
                fontWeight: 800,
                color: PALETTE.paper,
                marginBottom: 48,
              }}
            >
              NAMFUND<span style={{ color: PALETTE.accent }}>/</span>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
                gap: 40,
                paddingTop: 40,
                borderTop: `1px solid ${PALETTE.line}`,
              }}
            >
              <div>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: PALETTE.muted, margin: 0, maxWidth: 320 }}>
                  Crowdfunding made for Namibia. Raise for what matters — from Windhoek to Walvis Bay,
                  Rundu to Lüderitz.
                </p>
              </div>
              {[
                { title: "Platform", links: ["Discover", "Start a campaign", "How it works", "Trust & safety"] },
                { title: "Categories", links: ["Medical", "Education", "Funeral", "Community", "Small business"] },
                { title: "Support", links: ["Help centre", "Payment methods", "Contact us", "Report a campaign"] },
              ].map((col) => (
                <div key={col.title}>
                  <div
                    className="nf-mono"
                    style={{
                      fontSize: 11,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: PALETTE.accent,
                      fontWeight: 800,
                      marginBottom: 18,
                    }}
                  >
                    {col.title}
                  </div>
                  <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                    {col.links.map((l) => (
                      <li key={l}>
                        <a href="#" style={{ fontSize: 13, color: PALETTE.muted, textDecoration: "none" }}>{l}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div
              className="flex items-center justify-between"
              style={{
                marginTop: 48,
                paddingTop: 24,
                borderTop: `1px solid ${PALETTE.line}`,
              }}
            >
              <span className="nf-mono" style={{ fontSize: 11, color: PALETTE.mutedSoft, letterSpacing: "0.14em", textTransform: "uppercase" }}>
                © 2026 NamFund (Pty) Ltd · Windhoek, Namibia
              </span>
              <div className="flex items-center" style={{ gap: 24 }}>
                {["Privacy", "Terms", "POPIA"].map((l) => (
                  <a
                    key={l}
                    href="#"
                    className="nf-mono"
                    style={{
                      fontSize: 11,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: PALETTE.muted,
                      textDecoration: "none",
                    }}
                  >
                    {l}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
