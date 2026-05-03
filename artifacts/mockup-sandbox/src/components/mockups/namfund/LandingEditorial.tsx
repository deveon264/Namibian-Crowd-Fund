import { ArrowUpRight, Quote, Minus } from "lucide-react";
import "./_group.css";
import { SiteHeader, SiteFooter } from "./_shared/Chrome";
import { CampaignProgress } from "./_shared/Brand";

const ISSUE = {
  number: "01",
  date: "Vol. I — Summer 2026",
  edition: "The Founding Issue",
};

const COVER = {
  kicker: "Cover Story · Medical",
  title: "When Oshakati pulled together for baby Tangeni, the bill came due in five days flat.",
  dek: "A surgeon, a stranger, and 112 donors. How a single WhatsApp share rebuilt a family's runway in less time than a hospital invoice takes to print.",
  byline: "Reported by Hilma Nangolo",
  read: "8 min read",
  img: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=1400&auto=format&fit=crop",
  raised: 45000,
  goal: 60000,
  donors: 112,
  daysLeft: 5,
};

const FRONT_PAGE = [
  {
    no: "I",
    section: "Education",
    title: "Maria's last semester at UNAM, in 34 small acts of confidence.",
    location: "Windhoek",
    img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=900&auto=format&fit=crop",
    raised: 12500, goal: 25000, donors: 34, daysLeft: 12,
  },
  {
    no: "II",
    section: "Community",
    title: "Petrus's spaza shop, and the fire that didn't end the story.",
    location: "Katutura",
    img: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=900&auto=format&fit=crop",
    raised: 8200, goal: 15000, donors: 18, daysLeft: 20,
  },
  {
    no: "III",
    section: "Youth",
    title: "Boots, a kit, and a Saturday season for the Swakopmund under-15s.",
    location: "Swakopmund",
    img: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=900&auto=format&fit=crop",
    raised: 3500, goal: 10000, donors: 9, daysLeft: 25,
  },
];

const TOC = [
  { no: "01", title: "From the Editor", subtitle: "On building a fund that sounds Namibian.", page: "p. 02" },
  { no: "02", title: "The Cover", subtitle: "Five days, 112 donors, one infant.", page: "p. 04" },
  { no: "03", title: "Field Notes", subtitle: "Three campaigns worth a Sunday read.", page: "p. 09" },
  { no: "04", title: "How It Works", subtitle: "From draft to e-Wallet in three steps.", page: "p. 14" },
  { no: "05", title: "Letters", subtitle: "Donors and organisers, in their own words.", page: "p. 21" },
];

const STEPS = [
  { no: "01", title: "Tell the story.", body: "Set a goal in Namibian Dollars. Add photos, a short video, the receipt — whatever helps people understand the ask." },
  { no: "02", title: "Send the link.", body: "WhatsApp, Facebook, email lists, church groups, your Pep cashier. The platforms move money; the people move the story." },
  { no: "03", title: "Withdraw, locally.", body: "e-Wallet, BlueWallet, EFT, or Card in. FNB, Standard, Bank Windhoek, Nedbank out. No foreign processor in between." },
];

const LETTERS = [
  {
    body: "When our house in Rundu burned down we lost everything. Through NamFund our community came together and raised enough for us to rebuild — in two weeks. The withdrawal was straight into Bank Windhoek, no questions, no fuss.",
    name: "Hilma Nangolo",
    role: "Campaign Organiser",
    place: "Rundu",
    img: "https://images.unsplash.com/photo-1531123897727-8f129e1bf38a?w=200&auto=format&fit=crop",
  },
  {
    body: "I donate twice a month and every cent stays in the country. I've sent rent for a stranger in Katima, and a textbook to a girl in Gobabis. Paying with FNB e-Wallet means there's no card form, no foreign fee, just the cause.",
    name: "Selma Iileka",
    role: "Donor since 2025",
    place: "Walvis Bay",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop",
  },
];

const Rule = ({ label }: { label?: string }) => (
  <div className="flex items-center gap-3" style={{ marginBottom: 14 }}>
    <span style={{ height: 1, background: "var(--nf-line-strong)", flex: "0 0 28px" }} />
    {label && (
      <span
        className="nf-mono"
        style={{
          fontSize: 10,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "var(--nf-accent-deep)",
          fontWeight: 700,
        }}
      >
        {label}
      </span>
    )}
    <span style={{ height: 1, background: "var(--nf-line)", flex: 1 }} />
  </div>
);

export function LandingEditorial() {
  return (
    <div
      className="namfund-root"
      style={{ minHeight: "100vh", background: "var(--nf-ink)", position: "relative" }}
    >
      <div
        className="nf-grain"
        style={{ position: "absolute", inset: 0, zIndex: 0, opacity: 0.55, pointerEvents: "none" }}
      />

      <div style={{ position: "relative", zIndex: 10 }}>
        <SiteHeader active="Discover" />

        {/* Masthead */}
        <section style={{ padding: "32px 32px 0" }}>
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              borderTop: "3px double var(--nf-paper)",
              borderBottom: "1px solid var(--nf-line-strong)",
              paddingTop: 20,
              paddingBottom: 20,
              display: "grid",
              gridTemplateColumns: "1fr auto 1fr",
              alignItems: "center",
              gap: 24,
            }}
          >
            <div className="nf-mono" style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(31,41,51,0.65)" }}>
              Issue №{ISSUE.number} · {ISSUE.date}
            </div>
            <div
              className="nf-display"
              style={{ fontSize: 22, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", textAlign: "center" }}
            >
              The Namibian Fund Review
            </div>
            <div
              className="nf-mono"
              style={{
                fontSize: 11,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "rgba(31,41,51,0.65)",
                textAlign: "right",
              }}
            >
              {ISSUE.edition} · N$ 0.00
            </div>
          </div>
        </section>

        {/* Hero / Cover Story */}
        <section style={{ padding: "64px 32px 80px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
            <div
              style={{
                position: "absolute",
                top: -120,
                right: -80,
                width: 480,
                height: 480,
                background: "radial-gradient(circle, rgba(244,215,122,0.35) 0%, transparent 65%)",
                zIndex: -1,
                pointerEvents: "none",
              }}
            />

            <div className="grid grid-cols-12 gap-10 items-start">
              {/* Left column — editorial copy */}
              <div className="col-span-7" style={{ gridColumn: "span 7" }}>
                <Rule label={COVER.kicker} />
                <h1
                  className="nf-display"
                  style={{
                    fontSize: 84,
                    lineHeight: 0.98,
                    letterSpacing: "-0.035em",
                    fontWeight: 700,
                    marginBottom: 28,
                    color: "var(--nf-paper)",
                  }}
                >
                  Raise for what <em style={{ fontStyle: "italic", color: "var(--nf-mint)" }}>matters,</em>
                  <br />
                  here at home.
                </h1>

                <div
                  style={{
                    columnCount: 2,
                    columnGap: 36,
                    fontSize: 16,
                    lineHeight: 1.65,
                    color: "rgba(31,41,51,0.78)",
                    marginBottom: 36,
                    maxWidth: 640,
                  }}
                >
                  <p style={{ margin: 0 }}>
                    <span
                      className="nf-display"
                      style={{
                        float: "left",
                        fontSize: 64,
                        lineHeight: 0.85,
                        marginRight: 8,
                        marginTop: 4,
                        color: "var(--nf-mint)",
                        fontWeight: 700,
                      }}
                    >
                      N
                    </span>
                    amFund is a crowdfunding platform built for Namibia and the way money actually moves here. Medical bills, school fees, funerals, fire damage, the small business that needs one more month — the page goes live in minutes, the link goes out on WhatsApp, and the funds land at FNB, Standard Bank, Nedbank, or Bank Windhoek.
                  </p>
                  <p style={{ margin: "0 0 0", marginTop: 12 }}>
                    Donors pay with e-Wallet, BlueWallet, EFT, or card. Organisers withdraw to a local account in working hours. Nothing routes through a foreign processor; nothing waits on a foreign holiday. The story stays where it started.
                  </p>
                </div>

                <div className="flex items-center gap-3" style={{ marginBottom: 12 }}>
                  <button className="nf-btn nf-btn-primary" style={{ padding: "16px 28px", fontSize: 15 }}>
                    Start a campaign <ArrowUpRight size={16} />
                  </button>
                  <button className="nf-btn nf-btn-ghost" style={{ padding: "16px 28px", fontSize: 15 }}>
                    Read the front page
                  </button>
                </div>
                <div className="nf-mono" style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(31,41,51,0.55)" }}>
                  No setup fee · 4.9% + N$3 per donation · Withdraw any time
                </div>
              </div>

              {/* Right column — cover art card */}
              <div className="col-span-5" style={{ gridColumn: "span 5" }}>
                <figure style={{ margin: 0 }}>
                  <div
                    style={{
                      position: "relative",
                      borderRadius: 4,
                      overflow: "hidden",
                      border: "1px solid var(--nf-line-strong)",
                      boxShadow: "0 30px 60px rgba(31,41,51,0.18)",
                    }}
                  >
                    <img
                      src={COVER.img}
                      alt=""
                      style={{ width: "100%", height: 460, objectFit: "cover", display: "block" }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(180deg, transparent 40%, rgba(31,41,51,0.85) 100%)",
                      }}
                    />
                    <div style={{ position: "absolute", left: 24, right: 24, bottom: 22, color: "var(--nf-ink)" }}>
                      <div className="nf-mono" style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--nf-yellow)", marginBottom: 10 }}>
                        {COVER.kicker}
                      </div>
                      <div
                        className="nf-display"
                        style={{ fontSize: 22, lineHeight: 1.2, fontWeight: 600, color: "#fff", marginBottom: 14 }}
                      >
                        {COVER.title}
                      </div>
                      <div className="flex items-center gap-3" style={{ fontSize: 11, color: "rgba(251,248,236,0.75)" }}>
                        <span className="nf-mono" style={{ letterSpacing: "0.12em", textTransform: "uppercase" }}>{COVER.byline}</span>
                        <Minus size={10} />
                        <span className="nf-mono" style={{ letterSpacing: "0.12em", textTransform: "uppercase" }}>{COVER.read}</span>
                      </div>
                    </div>
                  </div>
                  <figcaption
                    className="nf-card"
                    style={{
                      marginTop: -28,
                      marginLeft: 18,
                      marginRight: 18,
                      padding: 18,
                      position: "relative",
                      zIndex: 2,
                      borderRadius: 6,
                    }}
                  >
                    <CampaignProgress
                      raised={COVER.raised}
                      goal={COVER.goal}
                      donors={COVER.donors}
                      daysLeft={COVER.daysLeft}
                    />
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Ledger strip — figures */}
        <section
          style={{
            background: "var(--nf-paper)",
            color: "var(--nf-ink)",
            padding: "44px 32px",
          }}
        >
          <div
            className="grid grid-cols-12 gap-8 items-center"
            style={{ maxWidth: 1200, margin: "0 auto" }}
          >
            <div className="col-span-3" style={{ gridColumn: "span 3" }}>
              <div className="nf-mono" style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--nf-yellow)", marginBottom: 10 }}>
                The Ledger
              </div>
              <div className="nf-display" style={{ fontSize: 22, lineHeight: 1.2, color: "var(--nf-ink)" }}>
                What the country has raised, so far.
              </div>
            </div>
            {[
              { value: "N$ 2.4M", label: "Raised on the platform" },
              { value: "1,204", label: "Campaigns funded" },
              { value: "8,517", label: "Donors, 14 regions" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="col-span-3"
                style={{ gridColumn: "span 3", borderLeft: "1px solid rgba(251,248,236,0.18)", paddingLeft: 24 }}
              >
                <div
                  className="nf-display"
                  style={{ fontSize: 44, lineHeight: 1, fontWeight: 700, color: "var(--nf-yellow)", letterSpacing: "-0.02em" }}
                >
                  {stat.value}
                </div>
                <div
                  className="nf-mono"
                  style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(251,248,236,0.7)", marginTop: 10 }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Table of Contents */}
        <section style={{ padding: "96px 32px 32px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div className="grid grid-cols-12 gap-10">
              <div className="col-span-4" style={{ gridColumn: "span 4" }}>
                <Rule label="Inside the issue" />
                <h2 className="nf-display" style={{ fontSize: 44, lineHeight: 1.05, letterSpacing: "-0.025em", marginBottom: 18 }}>
                  A masthead, a ledger, and a country worth funding.
                </h2>
                <p style={{ fontSize: 15, lineHeight: 1.7, color: "rgba(31,41,51,0.7)", marginBottom: 0 }}>
                  Every issue we publish three campaigns worth your weekend, an editor's note, and a clean look at where the money actually went.
                </p>
              </div>
              <div className="col-span-8" style={{ gridColumn: "span 8" }}>
                <ul style={{ listStyle: "none", margin: 0, padding: 0, borderTop: "1px solid var(--nf-line-strong)" }}>
                  {TOC.map((item) => (
                    <li
                      key={item.no}
                      className="grid grid-cols-12 items-center"
                      style={{
                        padding: "20px 0",
                        borderBottom: "1px solid var(--nf-line)",
                        gap: 16,
                        cursor: "pointer",
                      }}
                    >
                      <div
                        className="nf-mono col-span-1"
                        style={{ gridColumn: "span 1", fontSize: 13, color: "var(--nf-mint)", fontWeight: 700 }}
                      >
                        {item.no}
                      </div>
                      <div className="col-span-6" style={{ gridColumn: "span 6" }}>
                        <div className="nf-display" style={{ fontSize: 22, lineHeight: 1.2 }}>{item.title}</div>
                      </div>
                      <div
                        className="col-span-4"
                        style={{ gridColumn: "span 4", fontSize: 14, color: "rgba(31,41,51,0.65)" }}
                      >
                        {item.subtitle}
                      </div>
                      <div
                        className="nf-mono col-span-1"
                        style={{ gridColumn: "span 1", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(31,41,51,0.55)", textAlign: "right" }}
                      >
                        {item.page}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Front page — featured campaigns */}
        <section style={{ padding: "80px 32px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div className="flex items-end justify-between" style={{ marginBottom: 36 }}>
              <div>
                <Rule label="The Front Page · Featured" />
                <h2 className="nf-display" style={{ fontSize: 40, lineHeight: 1.05, letterSpacing: "-0.025em", margin: 0 }}>
                  Three campaigns worth a Sunday read.
                </h2>
              </div>
              <a href="#" className="nf-mono" style={{ fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--nf-mint)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6 }}>
                See every campaign <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="grid grid-cols-3 gap-8">
              {FRONT_PAGE.map((c) => (
                <article
                  key={c.no}
                  style={{
                    borderTop: "1px solid var(--nf-paper)",
                    paddingTop: 18,
                    cursor: "pointer",
                  }}
                >
                  <div className="flex items-center justify-between" style={{ marginBottom: 14 }}>
                    <span className="nf-mono" style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--nf-accent-deep)", fontWeight: 700 }}>
                      № {c.no} · {c.section}
                    </span>
                    <span className="nf-mono" style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(31,41,51,0.55)" }}>
                      {c.location}
                    </span>
                  </div>
                  <div
                    style={{
                      borderRadius: 4,
                      overflow: "hidden",
                      marginBottom: 18,
                      border: "1px solid var(--nf-line)",
                    }}
                  >
                    <img src={c.img} alt="" style={{ width: "100%", height: 220, objectFit: "cover", display: "block" }} />
                  </div>
                  <h3
                    className="nf-display"
                    style={{ fontSize: 22, lineHeight: 1.25, marginBottom: 18, color: "var(--nf-paper)" }}
                  >
                    {c.title}
                  </h3>
                  <CampaignProgress raised={c.raised} goal={c.goal} donors={c.donors} daysLeft={c.daysLeft} />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Pull quote */}
        <section style={{ padding: "64px 32px" }}>
          <div
            style={{
              maxWidth: 980,
              margin: "0 auto",
              textAlign: "center",
              padding: "56px 32px",
              borderTop: "3px double var(--nf-paper)",
              borderBottom: "3px double var(--nf-paper)",
            }}
          >
            <Quote size={28} style={{ color: "var(--nf-mint)", marginBottom: 18 }} />
            <blockquote
              className="nf-display"
              style={{
                fontSize: 40,
                lineHeight: 1.25,
                fontStyle: "italic",
                fontWeight: 500,
                letterSpacing: "-0.015em",
                margin: 0,
                color: "var(--nf-paper)",
              }}
            >
              "We aren't a foreign donation page with a Namibian address. We're a Namibian fund with the rails to match — built for e-Wallet, FNB, and the WhatsApp share."
            </blockquote>
            <div className="nf-mono" style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(31,41,51,0.6)", marginTop: 22 }}>
              — From the Editor · Tangeni Shipanga, Founder
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section style={{ padding: "80px 32px", background: "var(--nf-deep)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div className="grid grid-cols-12 gap-10" style={{ marginBottom: 48 }}>
              <div className="col-span-5" style={{ gridColumn: "span 5" }}>
                <Rule label="How NamFund Works" />
                <h2 className="nf-display" style={{ fontSize: 44, lineHeight: 1.05, letterSpacing: "-0.025em", margin: 0 }}>
                  Three steps. No middlemen across the ocean.
                </h2>
              </div>
              <div className="col-span-6 col-start-7" style={{ gridColumn: "7 / span 6", display: "flex", alignItems: "flex-end" }}>
                <p style={{ fontSize: 16, lineHeight: 1.7, color: "rgba(31,41,51,0.75)", margin: 0 }}>
                  We charge 4.9% plus N$3 per donation — a single, transparent line item. No monthly subscription, no setup fee, no card-on-file. Withdraw to any Namibian bank in one working day.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-0" style={{ borderTop: "1px solid var(--nf-line-strong)" }}>
              {STEPS.map((s, i) => (
                <div
                  key={s.no}
                  style={{
                    padding: "32px 28px 28px",
                    borderRight: i < STEPS.length - 1 ? "1px solid var(--nf-line-strong)" : "none",
                  }}
                >
                  <div
                    className="nf-display"
                    style={{
                      fontSize: 56,
                      lineHeight: 1,
                      fontWeight: 700,
                      color: "var(--nf-mint)",
                      letterSpacing: "-0.03em",
                      marginBottom: 18,
                    }}
                  >
                    {s.no}
                  </div>
                  <h3 className="nf-display" style={{ fontSize: 22, marginBottom: 12, color: "var(--nf-paper)" }}>
                    {s.title}
                  </h3>
                  <p style={{ fontSize: 15, lineHeight: 1.65, color: "rgba(31,41,51,0.7)", margin: 0 }}>{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Letters */}
        <section style={{ padding: "100px 32px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <Rule label="Letters to the Editor" />
              <h2 className="nf-display" style={{ fontSize: 40, letterSpacing: "-0.02em", margin: 0 }}>
                In their own words.
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-12">
              {LETTERS.map((l) => (
                <article
                  key={l.name}
                  style={{
                    paddingTop: 24,
                    borderTop: "1px solid var(--nf-paper)",
                  }}
                >
                  <div className="nf-mono" style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--nf-mint)", fontWeight: 700, marginBottom: 18 }}>
                    Dear NamFund —
                  </div>
                  <p
                    className="nf-display"
                    style={{
                      fontSize: 22,
                      lineHeight: 1.45,
                      fontWeight: 500,
                      letterSpacing: "-0.01em",
                      color: "var(--nf-paper)",
                      marginBottom: 28,
                    }}
                  >
                    "{l.body}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div style={{ width: 44, height: 44, borderRadius: "50%", overflow: "hidden", border: "1px solid var(--nf-line-strong)" }}>
                      <img src={l.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{l.name}</div>
                      <div className="nf-mono" style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(31,41,51,0.6)", marginTop: 2 }}>
                        {l.role} · {l.place}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Closing CTA — broadsheet */}
        <section style={{ padding: "80px 32px 120px" }}>
          <div
            style={{
              maxWidth: 1100,
              margin: "0 auto",
              border: "1px solid var(--nf-paper)",
              padding: "64px 56px",
              position: "relative",
              background: "linear-gradient(180deg, rgba(244,215,122,0.35) 0%, rgba(220,228,234,0.45) 100%)",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -12,
                left: 32,
                background: "var(--nf-ink)",
                padding: "0 12px",
              }}
            >
              <span className="nf-mono" style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--nf-paper)", fontWeight: 700 }}>
                Closing Page
              </span>
            </div>

            <div className="grid grid-cols-12 gap-10 items-center">
              <div className="col-span-7" style={{ gridColumn: "span 7" }}>
                <h2
                  className="nf-display"
                  style={{
                    fontSize: 56,
                    lineHeight: 1.02,
                    letterSpacing: "-0.03em",
                    fontWeight: 700,
                    margin: 0,
                    color: "var(--nf-paper)",
                  }}
                >
                  Your story belongs in the next issue.
                </h2>
              </div>
              <div className="col-span-5" style={{ gridColumn: "span 5" }}>
                <p style={{ fontSize: 16, lineHeight: 1.7, color: "rgba(31,41,51,0.78)", marginBottom: 28 }}>
                  Whether you're raising for a surgery in Oshakati or a season for the under-15s in Swakop, the page goes live in fifteen minutes.
                </p>
                <div className="flex items-center gap-3">
                  <button className="nf-btn nf-btn-primary" style={{ padding: "16px 26px", fontSize: 15 }}>
                    Start a campaign <ArrowUpRight size={16} />
                  </button>
                  <button className="nf-btn nf-btn-ghost" style={{ padding: "16px 26px", fontSize: 15 }}>
                    Browse causes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <SiteFooter />
      </div>
    </div>
  );
}

export default LandingEditorial;
