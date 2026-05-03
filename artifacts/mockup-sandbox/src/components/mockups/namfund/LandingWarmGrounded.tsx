import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  MapPin,
  Quote,
  ShieldCheck,
  Sprout,
  Users,
} from "lucide-react";
import "./_group.css";
import { SiteHeader, SiteFooter } from "./_shared/Chrome";
import { CampaignProgress } from "./_shared/Brand";

const CLAY = "#B5563A";
const CLAY_DEEP = "#7E3A24";
const OCHRE = "#C28A3A";
const TERRACOTTA = "linear-gradient(135deg, #C26A48 0%, #A04A2E 100%)";
const PAGE_BG = "#F4ECDD";
const SURFACE = "#FBF6EA";
const INK = "#2C1F17";
const INK_SOFT = "rgba(44,31,23,0.72)";
const INK_MUTED = "rgba(44,31,23,0.55)";
const HAIRLINE = "rgba(44,31,23,0.14)";

const HERO_IMG =
  "https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=1100&auto=format&fit=crop&q=70";
const HERO_INSET_A =
  "https://images.unsplash.com/photo-1604881988758-f76ad2f7aac1?w=600&auto=format&fit=crop";
const HERO_INSET_B =
  "https://images.unsplash.com/photo-1531123897727-8f129e1bf38a?w=400&auto=format&fit=crop";

const TRUST_LOGOS = [
  "Bank of Namibia registered",
  "PCI-DSS payments",
  "POPIA compliant",
  "Independently audited",
];

const CAMPAIGNS = [
  {
    img: "https://images.unsplash.com/photo-1532635241-17e820acc59f?w=900&auto=format&fit=crop",
    title: "Help Maria finish her Nursing Degree at UNAM",
    location: "Windhoek",
    organiser: "Maria Shikongo",
    blurb:
      "One semester left in a four-year degree. Tuition, books, and the bus from Katutura.",
    raised: 12500,
    goal: 25000,
    donors: 34,
    daysLeft: 12,
    category: "Education",
  },
  {
    img: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=900&auto=format&fit=crop",
    title: "Emergency surgery for baby Tangeni",
    location: "Oshakati",
    organiser: "Helena Nakale",
    blurb:
      "Five days to raise the remainder of a paediatric cardiac procedure. Family contribution covered.",
    raised: 45000,
    goal: 60000,
    donors: 112,
    daysLeft: 5,
    category: "Medical",
  },
  {
    img: "https://images.unsplash.com/photo-1604881988758-f76ad2f7aac1?w=900&auto=format&fit=crop",
    title: "Rebuild Petrus's spaza shop after the fire",
    location: "Katutura",
    organiser: "Petrus Amukoshi",
    blurb:
      "A neighbourhood shop, eleven years on the same corner. Stock, shelving, a new roof.",
    raised: 8200,
    goal: 15000,
    donors: 18,
    daysLeft: 20,
    category: "Small business",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Tell the story honestly",
    body: "A few photographs, a clear goal in Namibian dollars, the context only you can give. We help you tighten the words.",
  },
  {
    step: "02",
    title: "Share with the people who know you",
    body: "WhatsApp, Facebook, the church group, the office chat. Trust travels through circles before it reaches strangers.",
  },
  {
    step: "03",
    title: "Withdraw to a Namibian bank",
    body: "e-Wallet, BlueWallet, EFT and Card all settle in N$. Funds reach FNB, Standard, Nedbank or Bank Windhoek in one working day.",
  },
];

const PRINCIPLES = [
  {
    icon: <ShieldCheck size={18} />,
    title: "Verified before it goes live",
    body: "Every campaign is reviewed by a Namibian moderator before donations open. Identity, beneficiary, and intent.",
  },
  {
    icon: <Sprout size={18} />,
    title: "Built for the long road",
    body: "We are not a viral platform. We are a quiet, dependable rail for the everyday generosity of Namibians.",
  },
  {
    icon: <Users size={18} />,
    title: "Owned at home",
    body: "Pamwe is registered in Windhoek, audited locally, and answers to a board of Namibian community leaders.",
  },
];

const TESTIMONIALS = [
  {
    body: "We lost the house in Rundu on a Tuesday afternoon. By the next Tuesday we had keys to a builder. The donor list still moves me — page after page of names I do not know.",
    name: "Hilma Nangolo",
    role: "Campaign organiser · Rundu",
    img: "https://images.unsplash.com/photo-1531123897727-8f129e1bf38a?w=200&auto=format&fit=crop",
  },
  {
    body: "I set a recurring donation on payday. It is small, but every month it goes somewhere — a textbook in Gobabis, a wheelchair part in Mariental. I trust the process now in a way I did not before.",
    name: "Selma Iileka",
    role: "Donor · Walvis Bay",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop",
  },
];

const CATEGORIES = [
  { name: "Medical", count: 248 },
  { name: "Education", count: 186 },
  { name: "Funeral", count: 94 },
  { name: "Community", count: 132 },
  { name: "Disaster relief", count: 41 },
  { name: "Small business", count: 117 },
];

export function LandingWarmGrounded() {
  return (
    <div
      className="namfund-root"
      style={{
        minHeight: "100vh",
        background: PAGE_BG,
        position: "relative",
        color: INK,
      }}
    >
      <div
        className="nf-grain"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          opacity: 0.55,
          pointerEvents: "none",
        }}
      />

      {/* Soft warm wash, restrained */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 760,
          background:
            "radial-gradient(800px 460px at 78% 12%, rgba(194,138,58,0.18) 0%, transparent 70%), linear-gradient(180deg, rgba(181,86,58,0.06) 0%, transparent 100%)",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 10 }}>
        <SiteHeader active="Discover" />

        {/* Hero */}
        <section style={{ padding: "88px 32px 80px" }}>
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.1fr 1fr",
                gap: 72,
                alignItems: "center",
              }}
            >
              <div>
                <div
                  className="nf-mono"
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: CLAY_DEEP,
                    marginBottom: 28,
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <span
                    style={{
                      width: 28,
                      height: 1,
                      background: CLAY_DEEP,
                      display: "inline-block",
                    }}
                  />
                  Pamwe — Namibian Crowdfunding · Est. 2024
                </div>

                <h1
                  className="nf-display"
                  style={{
                    fontSize: 76,
                    lineHeight: 1.04,
                    marginBottom: 28,
                    color: INK,
                    letterSpacing: "-0.03em",
                    fontWeight: 600,
                  }}
                >
                  A steady place for{" "}
                  <span
                    style={{
                      color: CLAY_DEEP,
                      fontStyle: "italic",
                      fontWeight: 500,
                    }}
                  >
                    Namibian generosity
                  </span>{" "}
                  to gather.
                </h1>

                <p
                  style={{
                    fontSize: 18,
                    color: INK_SOFT,
                    lineHeight: 1.7,
                    marginBottom: 40,
                    maxWidth: 540,
                  }}
                >
                  We help families, small businesses and community groups raise
                  what they need — in Namibian dollars, through the payment
                  rails Namibians already use, withdrawn to the bank around the
                  corner. No fanfare. Just a careful platform doing its job.
                </p>

                <div className="flex items-center gap-4" style={{ marginBottom: 48 }}>
                  <button
                    className="nf-btn"
                    style={{
                      padding: "16px 28px",
                      fontSize: 14,
                      background: INK,
                      color: SURFACE,
                      border: `1px solid ${INK}`,
                      letterSpacing: "0.02em",
                    }}
                  >
                    Start a campaign <ArrowRight size={15} />
                  </button>
                  <button
                    className="nf-btn"
                    style={{
                      padding: "16px 28px",
                      fontSize: 14,
                      background: "transparent",
                      color: INK,
                      border: `1px solid ${HAIRLINE}`,
                      letterSpacing: "0.02em",
                    }}
                  >
                    Browse causes
                  </button>
                </div>

                <div
                  style={{
                    paddingTop: 28,
                    borderTop: `1px solid ${HAIRLINE}`,
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: 24,
                  }}
                >
                  {[
                    { value: "N$ 2.4M", label: "Raised since launch" },
                    { value: "1,204", label: "Campaigns funded" },
                    { value: "94%", label: "Goals fully met" },
                  ].map((s) => (
                    <div key={s.label}>
                      <div
                        className="nf-display"
                        style={{
                          fontSize: 26,
                          fontWeight: 600,
                          color: INK,
                          letterSpacing: "-0.02em",
                          lineHeight: 1,
                        }}
                      >
                        {s.value}
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: INK_MUTED,
                          marginTop: 8,
                          letterSpacing: "0.01em",
                        }}
                      >
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Editorial photo arrangement */}
              <div style={{ position: "relative", height: 620 }}>
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: "88%",
                    height: 480,
                    borderRadius: 4,
                    overflow: "hidden",
                    border: `1px solid ${HAIRLINE}`,
                    boxShadow: "0 30px 60px rgba(60,30,10,0.18)",
                    zIndex: 2,
                  }}
                >
                  <img
                    src={HERO_IMG}
                    alt="Family at home in Namibia"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      filter: "saturate(0.92)",
                    }}
                  />
                </div>

                <div
                  style={{
                    position: "absolute",
                    top: 320,
                    left: 0,
                    width: 240,
                    height: 200,
                    borderRadius: 4,
                    overflow: "hidden",
                    border: `1px solid ${HAIRLINE}`,
                    boxShadow: "0 20px 40px rgba(60,30,10,0.18)",
                    zIndex: 3,
                  }}
                >
                  <img
                    src={HERO_INSET_A}
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      filter: "saturate(0.9)",
                    }}
                  />
                </div>

                {/* Editorial caption card */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    right: 8,
                    width: 320,
                    padding: 24,
                    background: SURFACE,
                    border: `1px solid ${HAIRLINE}`,
                    borderRadius: 4,
                    boxShadow: "0 20px 44px rgba(60,30,10,0.14)",
                    zIndex: 4,
                  }}
                >
                  <div
                    className="nf-mono"
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: CLAY_DEEP,
                      marginBottom: 10,
                    }}
                  >
                    From the field · Khomas
                  </div>
                  <div
                    className="nf-display"
                    style={{
                      fontSize: 18,
                      lineHeight: 1.35,
                      color: INK,
                      marginBottom: 14,
                      fontStyle: "italic",
                      fontWeight: 500,
                    }}
                  >
                    "We raised the first N$ 4,000 in twelve hours — all from
                    people who know my mother."
                  </div>
                  <div className="flex items-center gap-2.5">
                    <img
                      src={HERO_INSET_B}
                      alt=""
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                        objectFit: "cover",
                      }}
                    />
                    <div style={{ fontSize: 12, color: INK_SOFT }}>
                      Tangeni S., organiser
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section style={{ padding: "0 32px 96px" }}>
          <div
            style={{
              maxWidth: 1240,
              margin: "0 auto",
              padding: "28px 36px",
              borderTop: `1px solid ${HAIRLINE}`,
              borderBottom: `1px solid ${HAIRLINE}`,
              display: "grid",
              gridTemplateColumns: "auto 1fr",
              alignItems: "center",
              gap: 48,
            }}
          >
            <div
              className="nf-mono"
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: INK_MUTED,
              }}
            >
              Trusted infrastructure
            </div>
            <div
              style={{
                display: "flex",
                gap: 56,
                justifyContent: "space-between",
                flexWrap: "wrap",
              }}
            >
              {TRUST_LOGOS.map((t) => (
                <div
                  key={t}
                  style={{
                    fontSize: 13,
                    color: INK_SOFT,
                    fontWeight: 500,
                    letterSpacing: "0.01em",
                  }}
                >
                  {t}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured campaigns — editorial cards */}
        <section style={{ padding: "32px 32px 112px" }}>
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div
              className="flex justify-between items-end"
              style={{ marginBottom: 56 }}
            >
              <div style={{ maxWidth: 600 }}>
                <div
                  className="nf-mono"
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: CLAY_DEEP,
                    marginBottom: 18,
                  }}
                >
                  Active this week
                </div>
                <h2
                  className="nf-display"
                  style={{
                    fontSize: 48,
                    marginBottom: 18,
                    letterSpacing: "-0.025em",
                    fontWeight: 600,
                    lineHeight: 1.08,
                  }}
                >
                  Campaigns we have read, verified, and stand behind.
                </h2>
                <p
                  style={{
                    fontSize: 16,
                    color: INK_SOFT,
                    lineHeight: 1.65,
                  }}
                >
                  Every cause on this page has been spoken to by a Pamwe
                  moderator. The story is real, the beneficiary is real, and the
                  funds will reach the people we say they will.
                </p>
              </div>
              <button
                className="nf-btn"
                style={{
                  background: "transparent",
                  color: INK,
                  border: `1px solid ${HAIRLINE}`,
                  padding: "12px 20px",
                  fontSize: 13,
                }}
              >
                See every campaign <ArrowUpRight size={15} />
              </button>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 32,
              }}
            >
              {CAMPAIGNS.map((c, i) => (
                <article
                  key={i}
                  style={{
                    background: SURFACE,
                    borderRadius: 4,
                    overflow: "hidden",
                    border: `1px solid ${HAIRLINE}`,
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      height: 240,
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={c.img}
                      alt={c.title}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        filter: "saturate(0.92)",
                      }}
                    />
                    <div
                      className="nf-mono"
                      style={{
                        position: "absolute",
                        top: 16,
                        left: 16,
                        padding: "6px 10px",
                        background: SURFACE,
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: CLAY_DEEP,
                        borderRadius: 2,
                      }}
                    >
                      {c.category}
                    </div>
                  </div>
                  <div
                    style={{
                      padding: 28,
                      display: "flex",
                      flexDirection: "column",
                      gap: 20,
                      flex: 1,
                    }}
                  >
                    <div>
                      <div
                        className="flex items-center gap-2"
                        style={{
                          fontSize: 12,
                          color: INK_MUTED,
                          marginBottom: 12,
                        }}
                      >
                        <MapPin size={12} /> {c.location}
                        <span
                          style={{
                            width: 3,
                            height: 3,
                            borderRadius: "50%",
                            background: HAIRLINE,
                          }}
                        />
                        <span>Organiser: {c.organiser}</span>
                      </div>
                      <h3
                        className="nf-display"
                        style={{
                          fontSize: 22,
                          lineHeight: 1.25,
                          color: INK,
                          marginBottom: 10,
                          fontWeight: 600,
                        }}
                      >
                        {c.title}
                      </h3>
                      <p
                        style={{
                          fontSize: 14,
                          color: INK_SOFT,
                          lineHeight: 1.6,
                        }}
                      >
                        {c.blurb}
                      </p>
                    </div>
                    <div style={{ marginTop: "auto" }}>
                      <CampaignProgress
                        raised={c.raised}
                        goal={c.goal}
                        donors={c.donors}
                        daysLeft={c.daysLeft}
                      />
                      <button
                        className="nf-btn"
                        style={{
                          marginTop: 20,
                          width: "100%",
                          background: INK,
                          color: SURFACE,
                          padding: "12px 16px",
                          fontSize: 13,
                          letterSpacing: "0.02em",
                          border: `1px solid ${INK}`,
                          borderRadius: 4,
                        }}
                      >
                        <Heart size={13} /> Donate to this campaign
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How it works — editorial three columns with rule */}
        <section
          style={{
            padding: "112px 32px",
            background: SURFACE,
            borderTop: `1px solid ${HAIRLINE}`,
            borderBottom: `1px solid ${HAIRLINE}`,
          }}
        >
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 2fr",
                gap: 80,
                marginBottom: 64,
              }}
            >
              <div>
                <div
                  className="nf-mono"
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: CLAY_DEEP,
                    marginBottom: 18,
                  }}
                >
                  How Pamwe works
                </div>
                <h2
                  className="nf-display"
                  style={{
                    fontSize: 44,
                    letterSpacing: "-0.025em",
                    fontWeight: 600,
                    lineHeight: 1.08,
                    color: INK,
                    margin: 0,
                  }}
                >
                  Three honest steps. Built for the way Namibians already give.
                </h2>
              </div>
              <p
                style={{
                  fontSize: 17,
                  color: INK_SOFT,
                  lineHeight: 1.7,
                  alignSelf: "end",
                  margin: 0,
                  paddingBottom: 6,
                  borderLeft: `2px solid ${CLAY}`,
                  paddingLeft: 24,
                }}
              >
                We removed the foreign processors, the FX surprises, and the
                seven-day waits. What is left is a small Windhoek-built rail
                that does the job — quietly, and on time.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 0,
                borderTop: `1px solid ${HAIRLINE}`,
              }}
            >
              {HOW_IT_WORKS.map((s, i) => (
                <div
                  key={s.step}
                  style={{
                    padding: "40px 32px 8px 0",
                    paddingLeft: i === 0 ? 0 : 32,
                    borderRight:
                      i < HOW_IT_WORKS.length - 1
                        ? `1px solid ${HAIRLINE}`
                        : undefined,
                  }}
                >
                  <div
                    className="nf-mono"
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: "0.22em",
                      color: CLAY_DEEP,
                      marginBottom: 22,
                    }}
                  >
                    {s.step}
                  </div>
                  <h3
                    className="nf-display"
                    style={{
                      fontSize: 24,
                      marginBottom: 14,
                      color: INK,
                      fontWeight: 600,
                      lineHeight: 1.25,
                    }}
                  >
                    {s.title}
                  </h3>
                  <p
                    style={{
                      fontSize: 15,
                      color: INK_SOFT,
                      lineHeight: 1.65,
                    }}
                  >
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Principles */}
        <section style={{ padding: "112px 32px" }}>
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 32,
              }}
            >
              {PRINCIPLES.map((p) => (
                <div
                  key={p.title}
                  style={{
                    background: SURFACE,
                    border: `1px solid ${HAIRLINE}`,
                    borderRadius: 4,
                    padding: "36px 32px",
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 4,
                      background: "rgba(181,86,58,0.10)",
                      color: CLAY_DEEP,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 24,
                    }}
                  >
                    {p.icon}
                  </div>
                  <h3
                    className="nf-display"
                    style={{
                      fontSize: 21,
                      marginBottom: 12,
                      color: INK,
                      fontWeight: 600,
                      lineHeight: 1.25,
                    }}
                  >
                    {p.title}
                  </h3>
                  <p
                    style={{
                      fontSize: 14.5,
                      color: INK_SOFT,
                      lineHeight: 1.65,
                    }}
                  >
                    {p.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories — index list */}
        <section style={{ padding: "0 32px 112px" }}>
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 2fr",
                gap: 64,
                alignItems: "start",
              }}
            >
              <div>
                <div
                  className="nf-mono"
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: CLAY_DEEP,
                    marginBottom: 18,
                  }}
                >
                  Browse by category
                </div>
                <h2
                  className="nf-display"
                  style={{
                    fontSize: 38,
                    letterSpacing: "-0.025em",
                    fontWeight: 600,
                    lineHeight: 1.1,
                    color: INK,
                    margin: 0,
                    marginBottom: 16,
                  }}
                >
                  Eight hundred and eighteen active campaigns, in fourteen
                  regions.
                </h2>
                <p
                  style={{
                    fontSize: 15,
                    color: INK_SOFT,
                    lineHeight: 1.65,
                  }}
                >
                  Pick a thread that matters to you. Most of our donors give
                  across two or three at once.
                </p>
              </div>
              <div
                style={{
                  borderTop: `1px solid ${HAIRLINE}`,
                }}
              >
                {CATEGORIES.map((c) => (
                  <a
                    key={c.name}
                    href="#"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "auto 1fr auto auto",
                      alignItems: "center",
                      gap: 24,
                      padding: "22px 4px",
                      borderBottom: `1px solid ${HAIRLINE}`,
                      textDecoration: "none",
                      color: INK,
                    }}
                  >
                    <div
                      className="nf-mono"
                      style={{
                        fontSize: 12,
                        color: INK_MUTED,
                        fontWeight: 600,
                        letterSpacing: "0.1em",
                        width: 32,
                      }}
                    >
                      0{CATEGORIES.indexOf(c) + 1}
                    </div>
                    <div
                      className="nf-display"
                      style={{
                        fontSize: 22,
                        color: INK,
                        fontWeight: 500,
                        letterSpacing: "-0.015em",
                      }}
                    >
                      {c.name}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: INK_MUTED,
                      }}
                    >
                      {c.count} active
                    </div>
                    <ArrowUpRight size={18} color={INK_MUTED} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Featured testimonial — editorial pull quote */}
        <section style={{ padding: "0 32px 112px" }}>
          <div
            style={{
              maxWidth: 1240,
              margin: "0 auto",
              background: SURFACE,
              border: `1px solid ${HAIRLINE}`,
              borderRadius: 4,
              padding: "72px 64px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 64,
              alignItems: "center",
            }}
          >
            <div>
              <Quote
                size={32}
                color={CLAY}
                style={{ marginBottom: 24 }}
              />
              <p
                className="nf-display"
                style={{
                  fontSize: 30,
                  lineHeight: 1.35,
                  color: INK,
                  fontStyle: "italic",
                  fontWeight: 500,
                  letterSpacing: "-0.015em",
                  marginBottom: 32,
                }}
              >
                "{TESTIMONIALS[0].body}"
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={TESTIMONIALS[0].img}
                  alt=""
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    objectFit: "cover",
                  }}
                />
                <div>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      color: INK,
                    }}
                  >
                    {TESTIMONIALS[0].name}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: INK_MUTED,
                      marginTop: 2,
                    }}
                  >
                    {TESTIMONIALS[0].role}
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                paddingLeft: 56,
                borderLeft: `1px solid ${HAIRLINE}`,
              }}
            >
              <div
                className="nf-mono"
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: CLAY_DEEP,
                  marginBottom: 18,
                }}
              >
                Also from the community
              </div>
              <p
                style={{
                  fontSize: 16,
                  lineHeight: 1.7,
                  color: INK_SOFT,
                  marginBottom: 24,
                }}
              >
                "{TESTIMONIALS[1].body}"
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={TESTIMONIALS[1].img}
                  alt=""
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: "50%",
                    objectFit: "cover",
                  }}
                />
                <div style={{ fontSize: 13, color: INK }}>
                  <strong style={{ fontWeight: 600 }}>
                    {TESTIMONIALS[1].name}
                  </strong>{" "}
                  <span style={{ color: INK_MUTED }}>
                    · {TESTIMONIALS[1].role}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA — grounded, terracotta band */}
        <section style={{ padding: "0 32px 120px" }}>
          <div
            style={{
              maxWidth: 1240,
              margin: "0 auto",
              borderRadius: 4,
              padding: "80px 64px",
              background: TERRACOTTA,
              color: SURFACE,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(600px 280px at 85% 0%, rgba(255,235,200,0.18) 0%, transparent 70%)",
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "relative",
                display: "grid",
                gridTemplateColumns: "1.4fr 1fr",
                gap: 64,
                alignItems: "center",
              }}
            >
              <div>
                <div
                  className="nf-mono"
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "rgba(255,245,225,0.75)",
                    marginBottom: 22,
                  }}
                >
                  Begin a campaign
                </div>
                <h2
                  className="nf-display"
                  style={{
                    fontSize: 56,
                    lineHeight: 1.05,
                    letterSpacing: "-0.03em",
                    fontWeight: 600,
                    color: SURFACE,
                    margin: 0,
                    marginBottom: 24,
                  }}
                >
                  Whatever you are raising for, start it tonight. Be live by
                  morning.
                </h2>
                <p
                  style={{
                    fontSize: 17,
                    color: "rgba(255,245,225,0.85)",
                    lineHeight: 1.7,
                    maxWidth: 560,
                    margin: 0,
                  }}
                >
                  No setup fee. No monthly subscription. A modest 4% from
                  successfully funded campaigns keeps the lights on in our
                  Windhoek office and pays our moderators fairly.
                </p>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  alignItems: "stretch",
                }}
              >
                <button
                  className="nf-btn"
                  style={{
                    padding: "18px 28px",
                    fontSize: 15,
                    background: SURFACE,
                    color: INK,
                    border: `1px solid ${SURFACE}`,
                    letterSpacing: "0.02em",
                    borderRadius: 4,
                  }}
                >
                  Start a campaign <ArrowRight size={16} />
                </button>
                <button
                  className="nf-btn"
                  style={{
                    padding: "18px 28px",
                    fontSize: 15,
                    background: "transparent",
                    color: SURFACE,
                    border: `1px solid rgba(255,245,225,0.4)`,
                    letterSpacing: "0.02em",
                    borderRadius: 4,
                  }}
                >
                  Speak with our team first
                </button>
                <div
                  className="nf-mono"
                  style={{
                    marginTop: 6,
                    fontSize: 11,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "rgba(255,245,225,0.65)",
                    textAlign: "center",
                  }}
                >
                  Withdraw to any Namibian bank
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
