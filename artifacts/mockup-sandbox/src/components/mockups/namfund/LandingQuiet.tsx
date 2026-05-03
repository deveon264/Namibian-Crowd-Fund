import { ArrowUpRight } from "lucide-react";
import "./_group.css";
import { SiteHeader, SiteFooter } from "./_shared/Chrome";

const FEATURED = {
  kicker: "Currently raising",
  title: "Emergency surgery for baby Tangeni.",
  place: "Oshakati",
  raised: 45000,
  goal: 60000,
  donors: 112,
  daysLeft: 5,
};

const CAMPAIGNS = [
  {
    no: "01",
    title: "Maria's last semester at UNAM.",
    place: "Windhoek",
    category: "Education",
    raised: 12500,
    goal: 25000,
    donors: 34,
    daysLeft: 12,
  },
  {
    no: "02",
    title: "Rebuilding Petrus's spaza shop.",
    place: "Katutura",
    category: "Small business",
    raised: 8200,
    goal: 15000,
    donors: 18,
    daysLeft: 20,
  },
  {
    no: "03",
    title: "Solar lights for Ohangwena clinic.",
    place: "Ohangwena",
    category: "Community",
    raised: 18900,
    goal: 22000,
    donors: 76,
    daysLeft: 8,
  },
  {
    no: "04",
    title: "School shoes for 80 Khomas learners.",
    place: "Khomas",
    category: "Education",
    raised: 6200,
    goal: 12000,
    donors: 41,
    daysLeft: 14,
  },
];

const PRINCIPLES = [
  {
    label: "Local rails",
    body: "Donations land at FNB, Standard Bank, Nedbank, or Bank Windhoek. Withdrawals clear in one working day, in Namibian Dollars.",
  },
  {
    label: "One line item",
    body: "4.9% plus N$3 per donation. No setup fee, no monthly subscription, no card-on-file. The receipt fits on a screen.",
  },
  {
    label: "Quiet by design",
    body: "Pages are unbranded by us, designed to put the story first. We don't ask donors to make accounts, and we don't email them after.",
  },
];

const STEPS = [
  {
    no: "I",
    title: "Write it the way you'd say it.",
    body: "A photo, a goal, a paragraph. Most pages take ten minutes. Edit anything, any time.",
  },
  {
    no: "II",
    title: "Send the link to who matters.",
    body: "WhatsApp, family group, the church bulletin. Every share is a small vote of confidence — that's the whole engine.",
  },
  {
    no: "III",
    title: "Withdraw, locally.",
    body: "Pull funds to a Namibian bank account whenever you need them. No waiting on a foreign processor or a foreign holiday.",
  },
];

const Hairline = () => (
  <div style={{ height: 1, background: "var(--nf-line-strong)", width: "100%" }} />
);

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div
    className="nf-mono"
    style={{
      fontSize: 10,
      letterSpacing: "0.22em",
      textTransform: "uppercase",
      color: "rgba(31,41,51,0.55)",
      fontWeight: 600,
    }}
  >
    {children}
  </div>
);

function MiniProgress({
  raised,
  goal,
  donors,
  daysLeft,
}: {
  raised: number;
  goal: number;
  donors: number;
  daysLeft: number;
}) {
  const pct = Math.min(100, Math.round((raised / goal) * 100));
  return (
    <div>
      <div
        className="flex items-baseline justify-between"
        style={{ marginBottom: 10, gap: 16 }}
      >
        <div className="nf-display" style={{ fontSize: 18, fontWeight: 600, color: "var(--nf-paper)" }}>
          N$ {raised.toLocaleString()}
          <span
            style={{
              fontSize: 12,
              color: "rgba(31,41,51,0.5)",
              fontWeight: 400,
              marginLeft: 6,
              fontFamily: "Inter, sans-serif",
              letterSpacing: 0,
            }}
          >
            of {goal.toLocaleString()}
          </span>
        </div>
        <div
          className="nf-mono"
          style={{ fontSize: 11, color: "var(--nf-mint)", fontWeight: 600 }}
        >
          {pct}%
        </div>
      </div>
      <div
        style={{
          height: 2,
          background: "rgba(31,41,51,0.08)",
          borderRadius: 0,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            background: "var(--nf-mint)",
          }}
        />
      </div>
      <div
        className="nf-mono"
        style={{
          marginTop: 10,
          fontSize: 10,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: "rgba(31,41,51,0.55)",
        }}
      >
        {donors} donors · {daysLeft} days left
      </div>
    </div>
  );
}

export function LandingQuiet() {
  return (
    <div
      className="namfund-root"
      style={{ minHeight: "100vh", background: "var(--nf-ink)", position: "relative" }}
    >
      <div
        className="nf-grain"
        style={{ position: "absolute", inset: 0, zIndex: 0, opacity: 0.35, pointerEvents: "none" }}
      />

      <div style={{ position: "relative", zIndex: 10 }}>
        <SiteHeader active="Discover" />

        {/* Hero — generous whitespace, single sentence, single image */}
        <section style={{ padding: "140px 32px 160px" }}>
          <div style={{ maxWidth: 1080, margin: "0 auto" }}>
            <div style={{ marginBottom: 56 }}>
              <Eyebrow>Namibian Fund · Est. 2026</Eyebrow>
            </div>

            <h1
              className="nf-display"
              style={{
                fontSize: 88,
                lineHeight: 1.02,
                letterSpacing: "-0.04em",
                fontWeight: 500,
                color: "var(--nf-paper)",
                maxWidth: 920,
                margin: 0,
                marginBottom: 56,
              }}
            >
              A quieter way to{" "}
              <em style={{ fontStyle: "italic", fontWeight: 500, color: "var(--nf-mint)" }}>
                raise
              </em>
              , give, and receive — at home in Namibia.
            </h1>

            <div
              className="grid grid-cols-12"
              style={{ gap: 56, alignItems: "flex-start" }}
            >
              <div
                className="col-span-7"
                style={{ gridColumn: "span 7" }}
              >
                <p
                  style={{
                    fontSize: 18,
                    lineHeight: 1.7,
                    color: "rgba(31,41,51,0.72)",
                    margin: 0,
                    maxWidth: 560,
                    marginBottom: 40,
                  }}
                >
                  NamFund is built for the way money moves here. Your campaign accepts
                  e-Wallet, BlueWallet, EFT and card. The funds land in a local bank, in
                  working hours, with one transparent fee. Nothing routes overseas; nothing
                  shouts.
                </p>

                <div className="flex items-center gap-6">
                  <button
                    className="nf-btn nf-btn-primary"
                    style={{ padding: "14px 24px", fontSize: 14, borderRadius: 6 }}
                  >
                    Start a campaign <ArrowUpRight size={15} />
                  </button>
                  <a
                    href="#"
                    className="nf-mono"
                    style={{
                      fontSize: 11,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "var(--nf-paper)",
                      textDecoration: "none",
                      borderBottom: "1px solid var(--nf-paper)",
                      paddingBottom: 4,
                    }}
                  >
                    See how it works
                  </a>
                </div>
              </div>

              <div
                className="col-span-5"
                style={{ gridColumn: "span 5" }}
              >
                <div style={{ paddingTop: 6 }}>
                  <Eyebrow>{FEATURED.kicker}</Eyebrow>
                  <div
                    className="nf-display"
                    style={{
                      marginTop: 18,
                      fontSize: 22,
                      lineHeight: 1.3,
                      color: "var(--nf-paper)",
                      fontWeight: 500,
                      marginBottom: 4,
                    }}
                  >
                    {FEATURED.title}
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "rgba(31,41,51,0.55)",
                      marginBottom: 22,
                    }}
                  >
                    {FEATURED.place}
                  </div>
                  <MiniProgress
                    raised={FEATURED.raised}
                    goal={FEATURED.goal}
                    donors={FEATURED.donors}
                    daysLeft={FEATURED.daysLeft}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quiet ledger — small numbers in a row, no bright surfaces */}
        <section style={{ padding: "0 32px 140px" }}>
          <div style={{ maxWidth: 1080, margin: "0 auto" }}>
            <Hairline />
            <div
              className="grid grid-cols-12"
              style={{ gap: 32, padding: "40px 0 0" }}
            >
              {[
                { value: "N$ 2.4M", label: "Raised, to date" },
                { value: "1,204", label: "Campaigns funded" },
                { value: "8,517", label: "Donors, 14 regions" },
                { value: "1 day", label: "Average withdrawal" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="col-span-3"
                  style={{ gridColumn: "span 3" }}
                >
                  <div
                    className="nf-display"
                    style={{
                      fontSize: 36,
                      lineHeight: 1,
                      letterSpacing: "-0.025em",
                      color: "var(--nf-paper)",
                      fontWeight: 500,
                      marginBottom: 12,
                    }}
                  >
                    {s.value}
                  </div>
                  <Eyebrow>{s.label}</Eyebrow>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Currently raising — list, not grid of cards */}
        <section style={{ padding: "0 32px 140px" }}>
          <div style={{ maxWidth: 1080, margin: "0 auto" }}>
            <div
              className="grid grid-cols-12"
              style={{ gap: 56, marginBottom: 56, alignItems: "flex-end" }}
            >
              <div className="col-span-7" style={{ gridColumn: "span 7" }}>
                <Eyebrow>Currently on NamFund</Eyebrow>
                <h2
                  className="nf-display"
                  style={{
                    fontSize: 44,
                    lineHeight: 1.1,
                    letterSpacing: "-0.025em",
                    fontWeight: 500,
                    color: "var(--nf-paper)",
                    margin: "20px 0 0",
                  }}
                >
                  Four campaigns, in their own words.
                </h2>
              </div>
              <div
                className="col-span-5 flex justify-end"
                style={{ gridColumn: "span 5" }}
              >
                <a
                  href="#"
                  className="nf-mono"
                  style={{
                    fontSize: 11,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "var(--nf-mint)",
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  Browse all <ArrowUpRight size={13} />
                </a>
              </div>
            </div>

            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              <li><Hairline /></li>
              {CAMPAIGNS.map((c) => (
                <li key={c.no}>
                  <div
                    className="grid grid-cols-12"
                    style={{
                      gap: 32,
                      padding: "36px 0",
                      alignItems: "center",
                      cursor: "pointer",
                    }}
                  >
                    <div
                      className="nf-mono col-span-1"
                      style={{
                        gridColumn: "span 1",
                        fontSize: 12,
                        color: "var(--nf-mint)",
                        fontWeight: 600,
                        letterSpacing: "0.1em",
                      }}
                    >
                      {c.no}
                    </div>
                    <div className="col-span-5" style={{ gridColumn: "span 5" }}>
                      <div
                        className="nf-display"
                        style={{
                          fontSize: 22,
                          lineHeight: 1.3,
                          color: "var(--nf-paper)",
                          fontWeight: 500,
                          marginBottom: 8,
                        }}
                      >
                        {c.title}
                      </div>
                      <div
                        className="nf-mono"
                        style={{
                          fontSize: 10,
                          letterSpacing: "0.18em",
                          textTransform: "uppercase",
                          color: "rgba(31,41,51,0.55)",
                        }}
                      >
                        {c.category} · {c.place}
                      </div>
                    </div>
                    <div className="col-span-5" style={{ gridColumn: "span 5" }}>
                      <MiniProgress
                        raised={c.raised}
                        goal={c.goal}
                        donors={c.donors}
                        daysLeft={c.daysLeft}
                      />
                    </div>
                    <div
                      className="col-span-1 flex justify-end"
                      style={{ gridColumn: "span 1", color: "var(--nf-paper)" }}
                    >
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                  <Hairline />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* A note from the editors — calm typographic pull */}
        <section style={{ padding: "0 32px 160px" }}>
          <div style={{ maxWidth: 880, margin: "0 auto", textAlign: "center" }}>
            <Eyebrow>A note on tone</Eyebrow>
            <blockquote
              className="nf-display"
              style={{
                margin: "32px 0 0",
                fontSize: 38,
                lineHeight: 1.3,
                letterSpacing: "-0.02em",
                fontStyle: "italic",
                fontWeight: 400,
                color: "var(--nf-paper)",
              }}
            >
              "We didn't want another platform that shouts. The point is to get out of the
              way, so a school fee in Walvis Bay reads like what it is — a school fee in
              Walvis Bay."
            </blockquote>
            <div
              className="nf-mono"
              style={{
                marginTop: 28,
                fontSize: 10,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "rgba(31,41,51,0.55)",
              }}
            >
              — Tangeni Shipanga, founder
            </div>
          </div>
        </section>

        {/* Three principles — restrained columns */}
        <section style={{ padding: "0 32px 160px" }}>
          <div style={{ maxWidth: 1080, margin: "0 auto" }}>
            <Hairline />
            <div
              className="grid grid-cols-12"
              style={{ gap: 56, paddingTop: 56 }}
            >
              <div className="col-span-4" style={{ gridColumn: "span 4" }}>
                <Eyebrow>What we believe</Eyebrow>
                <h2
                  className="nf-display"
                  style={{
                    fontSize: 36,
                    lineHeight: 1.15,
                    letterSpacing: "-0.025em",
                    fontWeight: 500,
                    color: "var(--nf-paper)",
                    margin: "20px 0 0",
                  }}
                >
                  Three quiet principles, in plain language.
                </h2>
              </div>
              <div className="col-span-8" style={{ gridColumn: "span 8" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                  {PRINCIPLES.map((p, i) => (
                    <div key={p.label}>
                      {i > 0 && <Hairline />}
                      <div
                        className="grid grid-cols-12"
                        style={{ gap: 32, padding: "28px 0" }}
                      >
                        <div className="col-span-4" style={{ gridColumn: "span 4" }}>
                          <Eyebrow>{p.label}</Eyebrow>
                        </div>
                        <div
                          className="col-span-8"
                          style={{
                            gridColumn: "span 8",
                            fontSize: 17,
                            lineHeight: 1.6,
                            color: "var(--nf-paper)",
                            fontWeight: 400,
                          }}
                        >
                          {p.body}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it works — three numbered steps, no boxes */}
        <section style={{ padding: "0 32px 160px" }}>
          <div style={{ maxWidth: 1080, margin: "0 auto" }}>
            <div style={{ marginBottom: 64 }}>
              <Eyebrow>How NamFund works</Eyebrow>
              <h2
                className="nf-display"
                style={{
                  fontSize: 44,
                  lineHeight: 1.1,
                  letterSpacing: "-0.025em",
                  fontWeight: 500,
                  color: "var(--nf-paper)",
                  margin: "20px 0 0",
                  maxWidth: 720,
                }}
              >
                Three steps, written the way we'd explain them to a friend.
              </h2>
            </div>

            <div
              className="grid grid-cols-3"
              style={{ gap: 48 }}
            >
              {STEPS.map((s) => (
                <div key={s.no}>
                  <div style={{ marginBottom: 24 }}>
                    <Hairline />
                  </div>
                  <div
                    className="nf-mono"
                    style={{
                      fontSize: 11,
                      letterSpacing: "0.22em",
                      color: "var(--nf-mint)",
                      fontWeight: 600,
                      marginBottom: 24,
                    }}
                  >
                    Step {s.no}
                  </div>
                  <h3
                    className="nf-display"
                    style={{
                      fontSize: 22,
                      lineHeight: 1.25,
                      letterSpacing: "-0.015em",
                      fontWeight: 500,
                      color: "var(--nf-paper)",
                      marginBottom: 14,
                    }}
                  >
                    {s.title}
                  </h3>
                  <p
                    style={{
                      fontSize: 15,
                      lineHeight: 1.65,
                      color: "rgba(31,41,51,0.7)",
                      margin: 0,
                    }}
                  >
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Closing — quiet CTA, full bleed hairlines, no card */}
        <section style={{ padding: "0 32px 200px" }}>
          <div style={{ maxWidth: 1080, margin: "0 auto" }}>
            <div
              style={{
                borderTop: "1px solid var(--nf-line-strong)",
                borderBottom: "1px solid var(--nf-line-strong)",
                padding: "96px 0",
                textAlign: "center",
              }}
            >
              <Eyebrow>When you're ready</Eyebrow>
              <h2
                className="nf-display"
                style={{
                  fontSize: 64,
                  lineHeight: 1.05,
                  letterSpacing: "-0.035em",
                  fontWeight: 500,
                  color: "var(--nf-paper)",
                  margin: "32px auto 24px",
                  maxWidth: 760,
                }}
              >
                Begin in ten minutes.{" "}
                <em style={{ fontStyle: "italic", color: "var(--nf-mint)", fontWeight: 500 }}>
                  Withdraw the same week.
                </em>
              </h2>
              <p
                style={{
                  fontSize: 16,
                  lineHeight: 1.6,
                  color: "rgba(31,41,51,0.65)",
                  maxWidth: 520,
                  margin: "0 auto 48px",
                }}
              >
                You don't need a website, a registered NPO, or a foreign card. You need a
                story, a goal, and a Namibian bank account.
              </p>
              <div className="flex items-center justify-center gap-6">
                <button
                  className="nf-btn nf-btn-primary"
                  style={{ padding: "14px 26px", fontSize: 14, borderRadius: 6 }}
                >
                  Start a campaign <ArrowUpRight size={15} />
                </button>
                <a
                  href="#"
                  className="nf-mono"
                  style={{
                    fontSize: 11,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "var(--nf-paper)",
                    textDecoration: "none",
                    borderBottom: "1px solid var(--nf-paper)",
                    paddingBottom: 4,
                  }}
                >
                  Talk to a person
                </a>
              </div>
            </div>
          </div>
        </section>

        <SiteFooter />
      </div>
    </div>
  );
}
