import { Heart, Globe, Shield, ArrowRight, ArrowUpRight, Quote, Sparkles, MapPin, Users } from "lucide-react";
import "./_group.css";
import { SiteHeader, SiteFooter } from "./_shared/Chrome";
import { CampaignProgress } from "./_shared/Brand";

const HERO_IMG =
  "https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=900&auto=format&fit=crop&q=70";
const HERO_SECONDARY =
  "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=600&auto=format&fit=crop";
const HERO_TERTIARY =
  "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&auto=format&fit=crop";

const STORY_IMG =
  "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1400&auto=format&fit=crop";

const CATEGORY_IMAGES: Record<string, string> = {
  Medical: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&auto=format&fit=crop",
  Education: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&auto=format&fit=crop",
  Funeral: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=600&auto=format&fit=crop",
  Community: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&auto=format&fit=crop",
  "Disaster Relief": "https://images.unsplash.com/photo-1601933513793-7d6e36019b08?w=600&auto=format&fit=crop",
  "Small Business": "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&auto=format&fit=crop",
};

const CAMPAIGNS = [
  {
    img: "https://images.unsplash.com/photo-1532635241-17e820acc59f?w=900&auto=format&fit=crop",
    title: "Help Maria finish her Nursing Degree at UNAM",
    location: "Windhoek",
    organiser: "Maria Shikongo",
    raised: 12500,
    goal: 25000,
    donors: 34,
    daysLeft: 12,
    category: "Education",
  },
  {
    img: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=900&auto=format&fit=crop",
    title: "Emergency Surgery for Baby Tangeni",
    location: "Oshakati",
    organiser: "Helena Nakale",
    raised: 45000,
    goal: 60000,
    donors: 112,
    daysLeft: 5,
    category: "Medical",
  },
  {
    img: "https://images.unsplash.com/photo-1604881988758-f76ad2f7aac1?w=900&auto=format&fit=crop",
    title: "Rebuild Petrus's Spaza Shop after the fire",
    location: "Katutura",
    organiser: "Petrus Amukoshi",
    raised: 8200,
    goal: 15000,
    donors: 18,
    daysLeft: 20,
    category: "Small Business",
  },
];

const SECONDARY_CAMPAIGNS = [
  {
    img: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=600&auto=format&fit=crop",
    title: "Swakopmund Youth Soccer Team Kit",
    location: "Swakopmund",
    raised: 3500,
    goal: 10000,
    donors: 9,
    daysLeft: 25,
  },
  {
    img: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&auto=format&fit=crop",
    title: "Solar lights for Ohangwena clinic",
    location: "Ohangwena",
    raised: 18900,
    goal: 22000,
    donors: 76,
    daysLeft: 8,
  },
  {
    img: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&auto=format&fit=crop",
    title: "School shoes for 80 Khomas learners",
    location: "Khomas",
    raised: 6200,
    goal: 12000,
    donors: 41,
    daysLeft: 14,
  },
];

export function LandingShowcase() {
  return (
    <div
      className="namfund-root"
      style={{ minHeight: "100vh", background: "var(--nf-ink)", position: "relative" }}
    >
      <div
        className="nf-grain"
        style={{ position: "absolute", inset: 0, zIndex: 0, opacity: 0.6, pointerEvents: "none" }}
      />

      <div style={{ position: "relative", zIndex: 10 }}>
        <SiteHeader active="Discover" />

        {/* Editorial hero */}
        <section style={{ paddingTop: 72, paddingBottom: 96, paddingLeft: 32, paddingRight: 32 }}>
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.05fr 1fr",
                gap: 56,
                alignItems: "center",
              }}
            >
              <div>
                <div className="nf-chip" style={{ marginBottom: 28 }}>
                  <Sparkles size={12} />
                  Stories from across Namibia
                </div>
                <h1
                  className="nf-display"
                  style={{
                    fontSize: 78,
                    lineHeight: 1.02,
                    marginBottom: 28,
                    color: "var(--nf-paper)",
                    letterSpacing: "-0.035em",
                  }}
                >
                  Raise for what matters,{" "}
                  <span style={{ color: "var(--nf-mint)", fontStyle: "italic", fontWeight: 500 }}>
                    right here at home.
                  </span>
                </h1>
                <p
                  style={{
                    fontSize: 19,
                    color: "rgba(31,41,51,0.72)",
                    lineHeight: 1.65,
                    marginBottom: 36,
                    maxWidth: 520,
                  }}
                >
                  From medical bills in Oshakati to school fees in Windhoek — NamFund is the
                  homegrown way to gather your community around the things that matter, with
                  e-Wallet, BlueWallet, EFT and Card.
                </p>
                <div className="flex items-center gap-4" style={{ marginBottom: 40 }}>
                  <button className="nf-btn nf-btn-primary" style={{ padding: "16px 28px", fontSize: 15 }}>
                    Start a campaign <ArrowRight size={16} />
                  </button>
                  <button className="nf-btn nf-btn-ghost" style={{ padding: "16px 28px", fontSize: 15 }}>
                    Browse causes
                  </button>
                </div>

                <div
                  className="flex items-center gap-5"
                  style={{ paddingTop: 28, borderTop: "1px solid var(--nf-line)" }}
                >
                  <div className="flex -space-x-3">
                    {[
                      "https://images.unsplash.com/photo-1531123897727-8f129e1bf38a?w=120&auto=format&fit=crop",
                      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop",
                      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop",
                      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&auto=format&fit=crop",
                    ].map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt=""
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: "50%",
                          objectFit: "cover",
                          border: "2px solid var(--nf-ink)",
                          zIndex: 4 - i,
                        }}
                      />
                    ))}
                  </div>
                  <div style={{ fontSize: 13, color: "rgba(31,41,51,0.7)", lineHeight: 1.5 }}>
                    <strong style={{ color: "var(--nf-paper)" }}>8,500+ Namibians</strong> are
                    already giving and raising on NamFund this month.
                  </div>
                </div>
              </div>

              {/* Photo collage */}
              <div style={{ position: "relative", height: 620 }}>
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: "78%",
                    height: 440,
                    borderRadius: 24,
                    overflow: "hidden",
                    border: "1px solid var(--nf-line-strong)",
                    boxShadow: "0 30px 60px rgba(60,80,110,0.18)",
                  }}
                >
                  <img
                    src={HERO_IMG}
                    alt="Namibian family gathered"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>

                <div
                  style={{
                    position: "absolute",
                    top: 250,
                    left: 0,
                    width: "46%",
                    height: 240,
                    borderRadius: 20,
                    overflow: "hidden",
                    border: "1px solid var(--nf-line-strong)",
                    boxShadow: "0 24px 48px rgba(60,80,110,0.18)",
                    transform: "rotate(-3deg)",
                  }}
                >
                  <img
                    src={HERO_SECONDARY}
                    alt="Community celebration"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>

                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    right: 24,
                    width: "44%",
                    height: 200,
                    borderRadius: 18,
                    overflow: "hidden",
                    border: "1px solid var(--nf-line-strong)",
                    boxShadow: "0 24px 48px rgba(60,80,110,0.18)",
                    transform: "rotate(2deg)",
                  }}
                >
                  <img
                    src={HERO_TERTIARY}
                    alt="Local market"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>

                {/* Floating live card */}
                <div
                  className="nf-card"
                  style={{
                    position: "absolute",
                    bottom: 30,
                    left: -10,
                    padding: 18,
                    width: 280,
                    boxShadow: "0 24px 48px rgba(60,80,110,0.22)",
                    background: "rgba(255,253,245,0.96)",
                  }}
                >
                  <div
                    className="flex items-center gap-2"
                    style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", color: "var(--nf-mint)", textTransform: "uppercase", marginBottom: 10 }}
                  >
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: "#22c55e",
                        boxShadow: "0 0 0 4px rgba(34,197,94,0.18)",
                      }}
                    />
                    Live now
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "var(--nf-paper)", marginBottom: 4 }}>
                    Tangeni's Surgery Fund
                  </div>
                  <div style={{ fontSize: 12, color: "rgba(31,41,51,0.6)", marginBottom: 10 }}>
                    N$ 45,000 of N$ 60,000 · 112 donors
                  </div>
                  <div className="nf-progress-track">
                    <div className="nf-progress-fill" style={{ width: "75%" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section
          style={{
            borderTop: "1px solid var(--nf-line)",
            borderBottom: "1px solid var(--nf-line)",
            background: "linear-gradient(180deg, rgba(248,236,184,0.55) 0%, rgba(248,236,184,0.25) 100%)",
          }}
        >
          <div
            className="flex justify-between items-center"
            style={{ maxWidth: 1240, margin: "0 auto", padding: "44px 32px" }}
          >
            {[
              { value: "N$ 2.4M+", label: "Raised for Namibians" },
              { value: "1,200+", label: "Successful campaigns" },
              { value: "8,500+", label: "Generous donors" },
              { value: "14", label: "Regions reached" },
            ].map((stat, i, arr) => (
              <div key={stat.label} className="flex items-center" style={{ gap: 28 }}>
                <div>
                  <div
                    className="nf-display"
                    style={{ fontSize: 38, color: "var(--nf-mint)", letterSpacing: "-0.02em" }}
                  >
                    {stat.value}
                  </div>
                  <div style={{ fontSize: 13, color: "rgba(31,41,51,0.65)", marginTop: 4 }}>
                    {stat.label}
                  </div>
                </div>
                {i < arr.length - 1 && (
                  <div style={{ width: 1, height: 44, background: "var(--nf-line)" }} />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Featured editorial campaigns */}
        <section style={{ padding: "112px 32px 96px" }}>
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div className="flex justify-between items-end" style={{ marginBottom: 56 }}>
              <div style={{ maxWidth: 560 }}>
                <div className="nf-chip" style={{ marginBottom: 16 }}>Featured this week</div>
                <h2
                  className="nf-display"
                  style={{ fontSize: 46, marginBottom: 14, letterSpacing: "-0.025em" }}
                >
                  Stories worth backing today.
                </h2>
                <p style={{ fontSize: 16, color: "rgba(31,41,51,0.7)", lineHeight: 1.6 }}>
                  Hand-picked campaigns from neighbours, families and local heroes across Namibia.
                </p>
              </div>
              <button className="nf-btn nf-btn-ghost">
                View all campaigns <ArrowRight size={16} />
              </button>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.4fr 1fr 1fr",
                gap: 24,
              }}
            >
              {/* Hero campaign card */}
              <article
                className="nf-card"
                style={{
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                <div style={{ position: "relative", height: 380, overflow: "hidden" }}>
                  <img
                    src={CAMPAIGNS[0].img}
                    alt={CAMPAIGNS[0].title}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(31,41,51,0) 40%, rgba(31,41,51,0.65) 100%)",
                    }}
                  />
                  <div
                    className="nf-chip"
                    style={{
                      position: "absolute",
                      top: 18,
                      left: 18,
                      background: "rgba(255,253,245,0.92)",
                      borderColor: "rgba(255,253,245,0.6)",
                      color: "var(--nf-mint-strong)",
                    }}
                  >
                    {CAMPAIGNS[0].category}
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      bottom: 18,
                      left: 18,
                      right: 18,
                      color: "#FBF8EC",
                    }}
                  >
                    <div
                      className="flex items-center gap-2"
                      style={{ fontSize: 12, opacity: 0.85, marginBottom: 8 }}
                    >
                      <MapPin size={12} /> {CAMPAIGNS[0].location} · by {CAMPAIGNS[0].organiser}
                    </div>
                    <h3
                      className="nf-display"
                      style={{ fontSize: 26, lineHeight: 1.2, color: "#FBF8EC" }}
                    >
                      {CAMPAIGNS[0].title}
                    </h3>
                  </div>
                </div>
                <div style={{ padding: 24 }}>
                  <CampaignProgress
                    raised={CAMPAIGNS[0].raised}
                    goal={CAMPAIGNS[0].goal}
                    donors={CAMPAIGNS[0].donors}
                    daysLeft={CAMPAIGNS[0].daysLeft}
                  />
                </div>
              </article>

              {/* Two stacked side cards */}
              {CAMPAIGNS.slice(1).map((c, i) => (
                <article
                  key={i}
                  className="nf-card"
                  style={{ overflow: "hidden", display: "flex", flexDirection: "column", padding: 0, cursor: "pointer" }}
                >
                  <div style={{ position: "relative", height: 220, overflow: "hidden" }}>
                    <img
                      src={c.img}
                      alt={c.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    <div
                      className="nf-chip"
                      style={{
                        position: "absolute",
                        top: 14,
                        left: 14,
                        background: "rgba(255,253,245,0.92)",
                        borderColor: "rgba(255,253,245,0.6)",
                        color: "var(--nf-mint-strong)",
                      }}
                    >
                      {c.category}
                    </div>
                  </div>
                  <div style={{ padding: 22, display: "flex", flexDirection: "column", gap: 16, flex: 1 }}>
                    <div>
                      <div
                        className="flex items-center gap-1.5"
                        style={{ fontSize: 12, color: "rgba(31,41,51,0.6)", marginBottom: 8 }}
                      >
                        <MapPin size={11} /> {c.location}
                      </div>
                      <h3
                        className="nf-display"
                        style={{ fontSize: 18, lineHeight: 1.3, color: "var(--nf-paper)" }}
                      >
                        {c.title}
                      </h3>
                    </div>
                    <div style={{ marginTop: "auto" }}>
                      <CampaignProgress
                        raised={c.raised}
                        goal={c.goal}
                        donors={c.donors}
                        daysLeft={c.daysLeft}
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Secondary row */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 24,
                marginTop: 24,
              }}
            >
              {SECONDARY_CAMPAIGNS.map((c, i) => (
                <article
                  key={i}
                  className="nf-card flex items-center gap-4"
                  style={{ padding: 16, cursor: "pointer" }}
                >
                  <div
                    style={{
                      width: 96,
                      height: 96,
                      borderRadius: 12,
                      overflow: "hidden",
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={c.img}
                      alt={c.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 11,
                        color: "var(--nf-mint)",
                        fontWeight: 600,
                        letterSpacing: "0.05em",
                        textTransform: "uppercase",
                        marginBottom: 4,
                      }}
                    >
                      {c.location}
                    </div>
                    <h4
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: "var(--nf-paper)",
                        marginBottom: 10,
                        lineHeight: 1.35,
                      }}
                    >
                      {c.title}
                    </h4>
                    <div className="nf-progress-track" style={{ marginBottom: 6 }}>
                      <div
                        className="nf-progress-fill"
                        style={{ width: `${Math.min(100, Math.round((c.raised / c.goal) * 100))}%` }}
                      />
                    </div>
                    <div style={{ fontSize: 11, color: "rgba(31,41,51,0.6)" }}>
                      N$ {c.raised.toLocaleString()} raised · {c.donors} donors
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Spotlight story */}
        <section style={{ padding: "0 32px 112px" }}>
          <div
            style={{
              maxWidth: 1240,
              margin: "0 auto",
              borderRadius: 28,
              overflow: "hidden",
              border: "1px solid var(--nf-line-strong)",
              background: "var(--nf-deep)",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              minHeight: 460,
            }}
          >
            <div style={{ position: "relative", overflow: "hidden" }}>
              <img
                src={STORY_IMG}
                alt="Hilma's story"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                className="nf-chip"
                style={{
                  position: "absolute",
                  top: 24,
                  left: 24,
                  background: "rgba(255,253,245,0.94)",
                  borderColor: "rgba(255,253,245,0.6)",
                  color: "var(--nf-mint-strong)",
                }}
              >
                Spotlight · Rundu
              </div>
            </div>
            <div
              style={{
                padding: 56,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <Quote size={32} color="var(--nf-mint)" style={{ opacity: 0.6, marginBottom: 24 }} />
              <p
                className="nf-display"
                style={{
                  fontSize: 28,
                  lineHeight: 1.35,
                  color: "var(--nf-paper)",
                  marginBottom: 32,
                  fontStyle: "italic",
                  fontWeight: 500,
                }}
              >
                When our house in Rundu burned down, we lost everything. Through NamFund our
                community came together and raised enough for us to rebuild — in just two weeks.
              </p>
              <div className="flex items-center gap-4" style={{ marginBottom: 32 }}>
                <img
                  src="https://images.unsplash.com/photo-1531123897727-8f129e1bf38a?w=120&auto=format&fit=crop"
                  alt="Hilma Nangolo"
                  style={{ width: 52, height: 52, borderRadius: "50%", objectFit: "cover" }}
                />
                <div>
                  <div style={{ fontWeight: 600, color: "var(--nf-paper)" }}>Hilma Nangolo</div>
                  <div style={{ fontSize: 13, color: "rgba(31,41,51,0.6)" }}>
                    Campaign organiser · Rundu
                  </div>
                </div>
              </div>
              <div
                className="flex items-center gap-6"
                style={{ paddingTop: 24, borderTop: "1px solid var(--nf-line)" }}
              >
                <div>
                  <div className="nf-display" style={{ fontSize: 22, color: "var(--nf-mint)" }}>
                    N$ 84,200
                  </div>
                  <div style={{ fontSize: 12, color: "rgba(31,41,51,0.6)" }}>raised in 14 days</div>
                </div>
                <div style={{ width: 1, height: 32, background: "var(--nf-line)" }} />
                <div>
                  <div className="nf-display" style={{ fontSize: 22, color: "var(--nf-mint)" }}>
                    312
                  </div>
                  <div style={{ fontSize: 12, color: "rgba(31,41,51,0.6)" }}>neighbours gave</div>
                </div>
                <button
                  className="nf-btn nf-btn-ghost"
                  style={{ marginLeft: "auto", fontSize: 13 }}
                >
                  Read story <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section
          style={{
            padding: "96px 32px",
            background:
              "linear-gradient(180deg, var(--nf-deep) 0%, rgba(248,236,184,0.4) 100%)",
            borderTop: "1px solid var(--nf-line)",
            borderBottom: "1px solid var(--nf-line)",
          }}
        >
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div style={{ textAlign: "center", maxWidth: 620, margin: "0 auto 64px" }}>
              <div className="nf-chip" style={{ marginBottom: 16 }}>How NamFund works</div>
              <h2
                className="nf-display"
                style={{ fontSize: 44, marginBottom: 14, letterSpacing: "-0.025em" }}
              >
                Simple, transparent, built for our context.
              </h2>
              <p style={{ fontSize: 16, color: "rgba(31,41,51,0.7)", lineHeight: 1.6 }}>
                Three steps from your kitchen table to a fully funded campaign.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6">
              {[
                {
                  icon: Heart,
                  step: "01",
                  title: "Tell your story",
                  body: "Add photos or a short video, set your goal in Namibian Dollars, and explain what the funds are for.",
                },
                {
                  icon: Globe,
                  step: "02",
                  title: "Share with everyone",
                  body: "WhatsApp, Facebook, X and SMS — share your link the way Namibians actually share things.",
                },
                {
                  icon: Shield,
                  step: "03",
                  title: "Receive funds securely",
                  body: "Donors pay with e-Wallet, BlueWallet, EFT or Card. Withdraw straight to your local bank account.",
                },
              ].map(({ icon: Icon, step, title, body }) => (
                <div
                  key={step}
                  className="nf-card"
                  style={{ padding: 32, display: "flex", flexDirection: "column", gap: 18 }}
                >
                  <div className="flex items-center justify-between">
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: 14,
                        background:
                          "linear-gradient(135deg, rgba(90,136,171,0.18), rgba(90,136,171,0.04))",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: "1px solid rgba(90,136,171,0.25)",
                      }}
                    >
                      <Icon size={22} color="var(--nf-mint-strong)" />
                    </div>
                    <span
                      className="nf-display"
                      style={{
                        fontSize: 36,
                        color: "rgba(31,41,51,0.18)",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {step}
                    </span>
                  </div>
                  <h3
                    className="nf-display"
                    style={{ fontSize: 22, color: "var(--nf-paper)", marginTop: 4 }}
                  >
                    {title}
                  </h3>
                  <p style={{ fontSize: 14.5, color: "rgba(31,41,51,0.7)", lineHeight: 1.6 }}>
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Photo-led categories */}
        <section style={{ padding: "112px 32px" }}>
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div className="flex justify-between items-end" style={{ marginBottom: 48 }}>
              <div>
                <div className="nf-chip" style={{ marginBottom: 16 }}>Browse by cause</div>
                <h2
                  className="nf-display"
                  style={{ fontSize: 44, letterSpacing: "-0.025em" }}
                >
                  Where your help makes the most difference.
                </h2>
              </div>
              <button className="nf-btn nf-btn-ghost">All categories <ArrowRight size={16} /></button>
            </div>

            <div className="grid grid-cols-3 gap-6">
              {[
                { name: "Medical", desc: "Surgery, treatments and medical travel.", count: 184 },
                { name: "Education", desc: "Tuition, uniforms and university fees.", count: 220 },
                { name: "Funeral", desc: "Honouring loved ones with dignity.", count: 96 },
                { name: "Community", desc: "Neighbourhood projects and support.", count: 142 },
                { name: "Disaster Relief", desc: "Fire, flood and emergency recovery.", count: 38 },
                { name: "Small Business", desc: "Starting or saving local enterprises.", count: 110 },
              ].map((cat) => (
                <a
                  key={cat.name}
                  href="#"
                  className="nf-card"
                  style={{
                    display: "block",
                    overflow: "hidden",
                    textDecoration: "none",
                    color: "inherit",
                    padding: 0,
                    cursor: "pointer",
                  }}
                >
                  <div style={{ position: "relative", height: 180, overflow: "hidden" }}>
                    <img
                      src={CATEGORY_IMAGES[cat.name]}
                      alt={cat.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(180deg, rgba(31,41,51,0) 50%, rgba(31,41,51,0.55) 100%)",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        bottom: 14,
                        left: 16,
                        right: 16,
                        color: "#FBF8EC",
                        display: "flex",
                        alignItems: "flex-end",
                        justifyContent: "space-between",
                      }}
                    >
                      <h3 className="nf-display" style={{ fontSize: 22, color: "#FBF8EC" }}>
                        {cat.name}
                      </h3>
                      <div
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          background: "rgba(255,253,245,0.18)",
                          padding: "4px 8px",
                          borderRadius: 999,
                          backdropFilter: "blur(6px)",
                        }}
                      >
                        {cat.count} live
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between" style={{ padding: "16px 20px" }}>
                    <div style={{ fontSize: 13, color: "rgba(31,41,51,0.7)" }}>{cat.desc}</div>
                    <ArrowUpRight size={16} color="var(--nf-mint)" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials grid */}
        <section style={{ padding: "0 32px 112px" }}>
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <div className="nf-chip" style={{ marginBottom: 16 }}>
                <Users size={12} /> Trusted by Namibians
              </div>
              <h2 className="nf-display" style={{ fontSize: 44, letterSpacing: "-0.025em" }}>
                Real people. Real impact.
              </h2>
            </div>

            <div className="grid grid-cols-3 gap-6">
              {[
                {
                  quote:
                    "Paying with FNB e-Wallet makes giving so accessible. I can see exactly where my money goes.",
                  name: "Selma Iileka",
                  role: "Donor · Walvis Bay",
                  img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop",
                },
                {
                  quote:
                    "We raised N$ 60,000 for Tangeni's surgery in 9 days. The community really showed up for us.",
                  name: "Helena Nakale",
                  role: "Organiser · Oshakati",
                  img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop",
                },
                {
                  quote:
                    "The withdrawal to my Bank Windhoek account was quick and clear. No hidden fees, no fuss.",
                  name: "Petrus Amukoshi",
                  role: "Spaza owner · Katutura",
                  img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&auto=format&fit=crop",
                },
              ].map((t, i) => (
                <div key={i} className="nf-card" style={{ padding: 28 }}>
                  <Quote size={20} color="var(--nf-mint)" style={{ opacity: 0.6, marginBottom: 14 }} />
                  <p
                    style={{
                      fontSize: 15.5,
                      lineHeight: 1.6,
                      color: "var(--nf-paper)",
                      marginBottom: 24,
                    }}
                  >
                    {t.quote}
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={t.img}
                      alt={t.name}
                      style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "cover" }}
                    />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14, color: "var(--nf-paper)" }}>
                        {t.name}
                      </div>
                      <div style={{ fontSize: 12, color: "rgba(31,41,51,0.6)" }}>{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ padding: "0 32px 112px" }}>
          <div
            style={{
              maxWidth: 1240,
              margin: "0 auto",
              borderRadius: 28,
              padding: "72px 56px",
              position: "relative",
              overflow: "hidden",
              background:
                "linear-gradient(135deg, var(--nf-mint-strong) 0%, var(--nf-mint) 60%, #6FA0C2 100%)",
              border: "1px solid rgba(255,255,255,0.15)",
              display: "grid",
              gridTemplateColumns: "1.2fr 1fr",
              gap: 48,
              alignItems: "center",
              boxShadow: "0 30px 60px rgba(63,107,140,0.35)",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(circle at 80% 20%, rgba(244,215,122,0.35) 0%, transparent 55%)",
                pointerEvents: "none",
              }}
            />
            <div style={{ position: "relative", color: "#FBF8EC" }}>
              <div
                className="nf-chip"
                style={{
                  background: "rgba(255,253,245,0.18)",
                  borderColor: "rgba(255,253,245,0.3)",
                  color: "#FBF8EC",
                  marginBottom: 20,
                }}
              >
                Ready when you are
              </div>
              <h2
                className="nf-display"
                style={{
                  fontSize: 52,
                  lineHeight: 1.05,
                  marginBottom: 18,
                  color: "#FBF8EC",
                  letterSpacing: "-0.03em",
                }}
              >
                Your community is{" "}
                <span style={{ fontStyle: "italic", color: "#F8ECB8" }}>waiting to help.</span>
              </h2>
              <p
                style={{
                  fontSize: 17,
                  color: "rgba(251,248,236,0.85)",
                  lineHeight: 1.6,
                  marginBottom: 32,
                  maxWidth: 460,
                }}
              >
                Start your campaign in minutes — no setup fees, no monthly costs, just a small
                platform fee on what you raise.
              </p>
              <div className="flex items-center gap-4">
                <button
                  className="nf-btn"
                  style={{
                    padding: "16px 28px",
                    fontSize: 15,
                    background: "#FBF8EC",
                    color: "var(--nf-mint-strong)",
                  }}
                >
                  Start a campaign <ArrowRight size={16} />
                </button>
                <button
                  className="nf-btn"
                  style={{
                    padding: "16px 28px",
                    fontSize: 15,
                    background: "transparent",
                    color: "#FBF8EC",
                    border: "1px solid rgba(255,253,245,0.35)",
                  }}
                >
                  Browse causes
                </button>
              </div>
            </div>

            <div style={{ position: "relative", height: 320 }}>
              <img
                src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=900&auto=format&fit=crop"
                alt="Namibian community"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: 20,
                  border: "1px solid rgba(255,253,245,0.25)",
                  boxShadow: "0 24px 48px rgba(0,0,0,0.25)",
                }}
              />
              <div
                className="nf-card"
                style={{
                  position: "absolute",
                  bottom: -16,
                  left: -16,
                  padding: 14,
                  width: 200,
                  background: "rgba(255,253,245,0.96)",
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--nf-mint)",
                    marginBottom: 6,
                  }}
                >
                  Avg. setup time
                </div>
                <div className="nf-display" style={{ fontSize: 22, color: "var(--nf-paper)" }}>
                  6 min · then live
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

export default LandingShowcase;
