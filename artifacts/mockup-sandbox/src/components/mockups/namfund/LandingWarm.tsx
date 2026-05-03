import { Heart, Sparkles, Sun, HandHeart, Smile, ArrowRight, MapPin, Star, Users, Gift } from "lucide-react";
import "./_group.css";
import { SiteHeader, SiteFooter } from "./_shared/Chrome";
import { CampaignProgress } from "./_shared/Brand";

const SUNRISE = "linear-gradient(135deg, #FFE7A8 0%, #F8C97A 45%, #F4A361 100%)";
const SUNSET = "linear-gradient(180deg, #FFF1C9 0%, #FFD89A 100%)";

const HERO_IMG =
  "https://images.unsplash.com/photo-1517022812141-23620dba5c23?w=1100&auto=format&fit=crop&q=70";
const HERO_INSET_A =
  "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=500&auto=format&fit=crop";
const HERO_INSET_B =
  "https://images.unsplash.com/photo-1531123897727-8f129e1bf38a?w=400&auto=format&fit=crop";

const GOOD_NEWS = [
  { emoji: "💛", text: "Maria covered her UNAM tuition this morning — 34 friends helped." },
  { emoji: "🌻", text: "Tangeni's surgery is fully funded. Operation booked for Friday." },
  { emoji: "🤝", text: "Petrus reopened his spaza shop — N$ 8,200 raised in 3 days." },
  { emoji: "✨", text: "Swakopmund U-15s got new boots. The season is on." },
];

const CAMPAIGNS = [
  {
    img: "https://images.unsplash.com/photo-1532635241-17e820acc59f?w=900&auto=format&fit=crop",
    title: "Help Maria finish her Nursing Degree at UNAM",
    location: "Windhoek",
    organiser: "Maria Shikongo",
    blurb: "One semester left. A whole nursing career ahead.",
    raised: 12500, goal: 25000, donors: 34, daysLeft: 12,
    accent: "#F4A361",
  },
  {
    img: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=900&auto=format&fit=crop",
    title: "Emergency Surgery for Baby Tangeni",
    location: "Oshakati",
    organiser: "Helena Nakale",
    blurb: "Five days to raise the rest. Almost there 💛",
    raised: 45000, goal: 60000, donors: 112, daysLeft: 5,
    accent: "#E8845A",
  },
  {
    img: "https://images.unsplash.com/photo-1604881988758-f76ad2f7aac1?w=900&auto=format&fit=crop",
    title: "Rebuild Petrus's Spaza Shop after the fire",
    location: "Katutura",
    organiser: "Petrus Amukoshi",
    blurb: "From ash to open doors. The community is showing up.",
    raised: 8200, goal: 15000, donors: 18, daysLeft: 20,
    accent: "#F4D77A",
  },
];

const HOW_IT_WORKS = [
  {
    icon: <Heart size={22} />,
    title: "Tell us your story",
    body: "Pictures, a goal in N$, and a few honest words. That's all the magic needs.",
    tint: "#FFE7A8",
  },
  {
    icon: <HandHeart size={22} />,
    title: "Share with your people",
    body: "WhatsApp aunties, Facebook friends, your church group — every share opens a door.",
    tint: "#FFD0A8",
  },
  {
    icon: <Gift size={22} />,
    title: "Receive love (and funds)",
    body: "e-Wallet, BlueWallet, EFT, Card. Withdraw to any Namibian bank in one working day.",
    tint: "#FBC78A",
  },
];

const TESTIMONIALS = [
  {
    body: "Our house in Rundu burned down on a Tuesday. By the next Tuesday we had keys to a builder. I still cry when I scroll the donor list.",
    name: "Hilma Nangolo",
    role: "Campaign Organiser, Rundu",
    img: "https://images.unsplash.com/photo-1531123897727-8f129e1bf38a?w=200&auto=format&fit=crop",
    rating: 5,
  },
  {
    body: "I give a little every payday. Last month it was a textbook for a girl in Gobabis. Best N$ 50 I spend all month, every month.",
    name: "Selma Iileka",
    role: "Donor, Walvis Bay",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop",
    rating: 5,
  },
  {
    body: "We funded school shoes for 80 learners in three days. Three days! Namibians really do show up when you give them a clean way to.",
    name: "Pastor Ndeshi",
    role: "Community Leader, Khomas",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop",
    rating: 5,
  },
];

const CATEGORIES = [
  { name: "Medical", emoji: "🏥", count: "248 active", tint: "#FFE7A8" },
  { name: "Education", emoji: "🎓", count: "186 active", tint: "#FFD89A" },
  { name: "Funeral", emoji: "🕊️", count: "94 active", tint: "#F8C97A" },
  { name: "Community", emoji: "🤝", count: "132 active", tint: "#FBE08A" },
  { name: "Disaster Relief", emoji: "🆘", count: "41 active", tint: "#F4A361" },
  { name: "Small Business", emoji: "🛍️", count: "117 active", tint: "#FCD7A0" },
];

export function LandingWarm() {
  return (
    <div
      className="namfund-root"
      style={{ minHeight: "100vh", background: "var(--nf-ink)", position: "relative" }}
    >
      <div
        className="nf-grain"
        style={{ position: "absolute", inset: 0, zIndex: 0, opacity: 0.4, pointerEvents: "none" }}
      />

      {/* Sunrise wash behind the hero */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 880,
          background:
            "radial-gradient(900px 520px at 75% 18%, rgba(248,201,122,0.55) 0%, rgba(255,231,168,0.25) 45%, transparent 75%), radial-gradient(700px 420px at 12% 8%, rgba(255,231,168,0.6) 0%, transparent 70%)",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 10 }}>
        <SiteHeader active="Discover" />

        {/* Hero */}
        <section style={{ padding: "72px 32px 96px" }}>
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.05fr 1fr",
                gap: 64,
                alignItems: "center",
              }}
            >
              <div>
                <div
                  className="nf-chip"
                  style={{
                    marginBottom: 28,
                    background: "rgba(244,163,97,0.18)",
                    color: "#A85A1F",
                    borderColor: "rgba(244,163,97,0.42)",
                  }}
                >
                  <Sun size={12} /> Made in Namibia, with love
                </div>

                <h1
                  className="nf-display"
                  style={{
                    fontSize: 80,
                    lineHeight: 1.02,
                    marginBottom: 24,
                    color: "var(--nf-paper)",
                    letterSpacing: "-0.035em",
                  }}
                >
                  Good things happen when{" "}
                  <span
                    style={{
                      background: SUNRISE,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      fontStyle: "italic",
                      fontWeight: 700,
                    }}
                  >
                    we show up
                  </span>{" "}
                  for each other.
                </h1>

                <p
                  style={{
                    fontSize: 19,
                    color: "rgba(31,41,51,0.72)",
                    lineHeight: 1.65,
                    marginBottom: 36,
                    maxWidth: 540,
                  }}
                >
                  NamFund is the warm, friendly way to raise money for the people and places you
                  love — from Tsumeb to Lüderitz. Pay with e-Wallet, BlueWallet, EFT or Card. Land
                  the funds in any Namibian bank.
                </p>

                <div className="flex items-center gap-4" style={{ marginBottom: 40 }}>
                  <button
                    className="nf-btn"
                    style={{
                      padding: "16px 28px",
                      fontSize: 15,
                      background: SUNRISE,
                      color: "#3a2410",
                      border: "1px solid rgba(168,90,31,0.25)",
                      boxShadow: "0 12px 28px rgba(244,163,97,0.4)",
                    }}
                  >
                    Start a campaign <ArrowRight size={16} />
                  </button>
                  <button className="nf-btn nf-btn-ghost" style={{ padding: "16px 28px", fontSize: 15 }}>
                    Browse causes
                  </button>
                </div>

                <div
                  className="flex items-center gap-5"
                  style={{
                    paddingTop: 24,
                    borderTop: "1px dashed rgba(31,41,51,0.18)",
                  }}
                >
                  <div className="flex -space-x-3">
                    {[
                      "https://images.unsplash.com/photo-1531123897727-8f129e1bf38a?w=120&auto=format&fit=crop",
                      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop",
                      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop",
                      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&auto=format&fit=crop",
                      "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=120&auto=format&fit=crop",
                    ].map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt=""
                        style={{
                          width: 38,
                          height: 38,
                          borderRadius: "50%",
                          objectFit: "cover",
                          border: "2px solid var(--nf-ink)",
                          zIndex: 5 - i,
                        }}
                      />
                    ))}
                  </div>
                  <div style={{ fontSize: 13, color: "rgba(31,41,51,0.72)", lineHeight: 1.5 }}>
                    <strong style={{ color: "var(--nf-paper)" }}>312 Namibians</strong> donated
                    today. <span style={{ color: "#A85A1F", fontWeight: 600 }}>Join them ☀️</span>
                  </div>
                </div>
              </div>

              {/* Sunny photo collage */}
              <div style={{ position: "relative", height: 600 }}>
                {/* Soft sun behind */}
                <div
                  style={{
                    position: "absolute",
                    top: -40,
                    right: -40,
                    width: 320,
                    height: 320,
                    borderRadius: "50%",
                    background: SUNRISE,
                    opacity: 0.55,
                    filter: "blur(4px)",
                    zIndex: 0,
                  }}
                />

                {/* Main image */}
                <div
                  style={{
                    position: "absolute",
                    top: 24,
                    right: 0,
                    width: "82%",
                    height: 460,
                    borderRadius: 28,
                    overflow: "hidden",
                    border: "1px solid rgba(168,90,31,0.18)",
                    boxShadow: "0 30px 60px rgba(168,90,31,0.18)",
                    zIndex: 2,
                  }}
                >
                  <img
                    src={HERO_IMG}
                    alt="Namibian children laughing"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>

                {/* Tilted polaroid */}
                <div
                  style={{
                    position: "absolute",
                    top: 280,
                    left: -10,
                    width: 220,
                    background: "#FFFCF0",
                    padding: 12,
                    paddingBottom: 28,
                    borderRadius: 8,
                    boxShadow: "0 24px 48px rgba(60,40,20,0.25)",
                    transform: "rotate(-6deg)",
                    zIndex: 3,
                    border: "1px solid rgba(31,41,51,0.08)",
                  }}
                >
                  <div style={{ borderRadius: 4, overflow: "hidden", height: 180 }}>
                    <img
                      src={HERO_INSET_A}
                      alt="Local market"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div
                    className="nf-mono"
                    style={{
                      marginTop: 10,
                      fontSize: 11,
                      textAlign: "center",
                      color: "rgba(31,41,51,0.6)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    Saturday in Katutura ☀️
                  </div>
                </div>

                {/* Floating "thank you" card */}
                <div
                  className="nf-card"
                  style={{
                    position: "absolute",
                    bottom: 0,
                    right: 12,
                    padding: 18,
                    width: 290,
                    zIndex: 4,
                    background: "#FFFCF0",
                    border: "1px solid rgba(244,163,97,0.35)",
                    boxShadow: "0 24px 48px rgba(168,90,31,0.18)",
                    borderRadius: 18,
                  }}
                >
                  <div className="flex items-center gap-3" style={{ marginBottom: 12 }}>
                    <img
                      src={HERO_INSET_B}
                      alt=""
                      style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "cover" }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "var(--nf-paper)" }}>
                        Hilma just donated 💛
                      </div>
                      <div style={{ fontSize: 11, color: "rgba(31,41,51,0.6)" }}>
                        N$ 200 to Tangeni's Surgery Fund · 2 min ago
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "rgba(31,41,51,0.78)",
                      fontStyle: "italic",
                      borderLeft: "3px solid #F4A361",
                      paddingLeft: 10,
                      lineHeight: 1.45,
                    }}
                  >
                    "Sending love from Walvis Bay. You've got this little one." 🌻
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Good news ticker */}
        <section style={{ padding: "0 32px 64px" }}>
          <div
            style={{
              maxWidth: 1240,
              margin: "0 auto",
              padding: "20px 28px",
              borderRadius: 999,
              background: SUNSET,
              border: "1px solid rgba(168,90,31,0.18)",
              boxShadow: "0 14px 30px rgba(244,163,97,0.18)",
              display: "flex",
              alignItems: "center",
              gap: 24,
              overflow: "hidden",
            }}
          >
            <div
              className="nf-mono"
              style={{
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#A85A1F",
                whiteSpace: "nowrap",
                paddingRight: 18,
                borderRight: "1px solid rgba(168,90,31,0.25)",
              }}
            >
              ☀️ Good news today
            </div>
            <div style={{ display: "flex", gap: 36, flex: 1, overflow: "hidden", alignItems: "center" }}>
              {GOOD_NEWS.map((item, i) => (
                <div
                  key={i}
                  style={{
                    fontSize: 14,
                    color: "var(--nf-paper)",
                    whiteSpace: "nowrap",
                    display: "flex",
                    gap: 8,
                    alignItems: "center",
                  }}
                >
                  <span style={{ fontSize: 16 }}>{item.emoji}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured campaigns */}
        <section style={{ padding: "32px 32px 96px" }}>
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div className="flex justify-between items-end" style={{ marginBottom: 48 }}>
              <div style={{ maxWidth: 580 }}>
                <div
                  className="nf-chip"
                  style={{
                    marginBottom: 16,
                    background: "rgba(244,215,122,0.4)",
                    color: "#7A5414",
                    borderColor: "rgba(168,90,31,0.25)",
                  }}
                >
                  <Sparkles size={12} /> Bright stories this week
                </div>
                <h2
                  className="nf-display"
                  style={{ fontSize: 46, marginBottom: 14, letterSpacing: "-0.025em" }}
                >
                  Causes worth waking up for.
                </h2>
                <p style={{ fontSize: 16, color: "rgba(31,41,51,0.7)", lineHeight: 1.6 }}>
                  Hand-picked by our community team — and warmed up by the donors who showed up
                  first.
                </p>
              </div>
              <button className="nf-btn nf-btn-ghost">
                See every campaign <ArrowRight size={16} />
              </button>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 28,
              }}
            >
              {CAMPAIGNS.map((c, i) => (
                <article
                  key={i}
                  style={{
                    background: "#FFFCF0",
                    borderRadius: 24,
                    overflow: "hidden",
                    border: "1px solid rgba(31,41,51,0.08)",
                    boxShadow: "0 16px 36px rgba(60,40,20,0.10)",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  }}
                >
                  <div style={{ position: "relative", height: 220, overflow: "hidden" }}>
                    <img
                      src={c.img}
                      alt={c.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        top: 14,
                        left: 14,
                        padding: "6px 12px",
                        borderRadius: 999,
                        background: "rgba(255,252,240,0.94)",
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        color: "#A85A1F",
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <MapPin size={10} /> {c.location}
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        top: 14,
                        right: 14,
                        width: 36,
                        height: 36,
                        borderRadius: "50%",
                        background: c.accent,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 6px 14px rgba(60,40,20,0.2)",
                      }}
                    >
                      <Heart size={16} color="#fff" fill="#fff" />
                    </div>
                  </div>
                  <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 18, flex: 1 }}>
                    <div>
                      <h3
                        className="nf-display"
                        style={{ fontSize: 22, lineHeight: 1.25, color: "var(--nf-paper)", marginBottom: 8 }}
                      >
                        {c.title}
                      </h3>
                      <p style={{ fontSize: 14, color: "rgba(31,41,51,0.7)", lineHeight: 1.55 }}>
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
                          marginTop: 18,
                          width: "100%",
                          background: SUNRISE,
                          color: "#3a2410",
                          padding: "12px 16px",
                          fontSize: 14,
                          border: "1px solid rgba(168,90,31,0.18)",
                        }}
                      >
                        <Heart size={14} /> Donate now
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How it works — warm cards */}
        <section style={{ padding: "96px 32px", background: "linear-gradient(180deg, transparent 0%, rgba(255,231,168,0.45) 100%)" }}>
          <div style={{ maxWidth: 1180, margin: "0 auto", textAlign: "center" }}>
            <div
              className="nf-chip"
              style={{
                background: "rgba(244,163,97,0.22)",
                color: "#A85A1F",
                borderColor: "rgba(244,163,97,0.4)",
                marginBottom: 18,
              }}
            >
              <Smile size={12} /> Easier than you'd think
            </div>
            <h2
              className="nf-display"
              style={{ fontSize: 46, marginBottom: 16, letterSpacing: "-0.025em" }}
            >
              Three little steps. One big difference.
            </h2>
            <p
              style={{
                fontSize: 17,
                color: "rgba(31,41,51,0.7)",
                lineHeight: 1.6,
                maxWidth: 620,
                margin: "0 auto 64px",
              }}
            >
              No paperwork. No foreign processors. No reasons to wait.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 28,
                textAlign: "left",
              }}
            >
              {HOW_IT_WORKS.map((s, i) => (
                <div
                  key={i}
                  style={{
                    background: "#FFFCF0",
                    borderRadius: 24,
                    padding: 32,
                    border: "1px solid rgba(168,90,31,0.18)",
                    boxShadow: "0 14px 30px rgba(60,40,20,0.08)",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 18,
                      background: s.tint,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 22,
                      color: "#A85A1F",
                      boxShadow: "0 8px 16px rgba(244,163,97,0.25)",
                    }}
                  >
                    {s.icon}
                  </div>
                  <div
                    className="nf-mono"
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "#A85A1F",
                      marginBottom: 8,
                    }}
                  >
                    Step 0{i + 1}
                  </div>
                  <h3
                    className="nf-display"
                    style={{ fontSize: 22, marginBottom: 12, color: "var(--nf-paper)" }}
                  >
                    {s.title}
                  </h3>
                  <p style={{ fontSize: 15, color: "rgba(31,41,51,0.72)", lineHeight: 1.6 }}>
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section style={{ padding: "96px 32px" }}>
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div className="flex justify-between items-end" style={{ marginBottom: 40 }}>
              <h2
                className="nf-display"
                style={{ fontSize: 40, letterSpacing: "-0.025em", margin: 0 }}
              >
                Find a cause that fits your heart.
              </h2>
              <div style={{ fontSize: 14, color: "rgba(31,41,51,0.6)" }}>
                818 active campaigns across 14 regions
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 20,
              }}
            >
              {CATEGORIES.map((c) => (
                <div
                  key={c.name}
                  style={{
                    padding: 28,
                    borderRadius: 22,
                    background: c.tint,
                    border: "1px solid rgba(168,90,31,0.18)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 20,
                    transition: "transform 0.15s ease",
                  }}
                >
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 16,
                      background: "rgba(255,252,240,0.85)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 28,
                    }}
                  >
                    {c.emoji}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      className="nf-display"
                      style={{ fontSize: 20, color: "var(--nf-paper)", marginBottom: 4 }}
                    >
                      {c.name}
                    </div>
                    <div
                      className="nf-mono"
                      style={{
                        fontSize: 11,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "#7A5414",
                      }}
                    >
                      {c.count}
                    </div>
                  </div>
                  <ArrowRight size={18} color="#7A5414" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats — sunlit */}
        <section style={{ padding: "0 32px 96px" }}>
          <div
            style={{
              maxWidth: 1240,
              margin: "0 auto",
              borderRadius: 32,
              padding: "56px 48px",
              background: SUNRISE,
              border: "1px solid rgba(168,90,31,0.25)",
              boxShadow: "0 30px 60px rgba(244,163,97,0.3)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -100,
                right: -60,
                width: 320,
                height: 320,
                borderRadius: "50%",
                background: "rgba(255,252,240,0.35)",
                filter: "blur(2px)",
              }}
            />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.2fr repeat(4, 1fr)",
                gap: 32,
                alignItems: "center",
                position: "relative",
              }}
            >
              <div>
                <div
                  className="nf-mono"
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "#5C2E0A",
                    marginBottom: 12,
                  }}
                >
                  Since day one
                </div>
                <div
                  className="nf-display"
                  style={{ fontSize: 30, lineHeight: 1.15, color: "#3a2410" }}
                >
                  Look at what we've done together.
                </div>
              </div>
              {[
                { value: "N$ 2.4M+", label: "Raised, all in N$" },
                { value: "1,204", label: "Campaigns funded" },
                { value: "8,517", label: "Donors who showed up" },
                { value: "94%", label: "Goals fully met" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    paddingLeft: 24,
                    borderLeft: "1px solid rgba(60,32,8,0.18)",
                  }}
                >
                  <div
                    className="nf-display"
                    style={{ fontSize: 40, color: "#3a2410", letterSpacing: "-0.02em", lineHeight: 1 }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "rgba(60,32,8,0.78)",
                      marginTop: 8,
                      fontWeight: 500,
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section style={{ padding: "32px 32px 96px" }}>
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <div
                className="nf-chip"
                style={{
                  background: "rgba(244,215,122,0.4)",
                  color: "#7A5414",
                  borderColor: "rgba(168,90,31,0.25)",
                  marginBottom: 16,
                }}
              >
                <Users size={12} /> Real Namibians, real warmth
              </div>
              <h2
                className="nf-display"
                style={{ fontSize: 44, letterSpacing: "-0.025em", margin: 0 }}
              >
                Letters from the people we've helped.
              </h2>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 28,
              }}
            >
              {TESTIMONIALS.map((t, i) => (
                <div
                  key={i}
                  style={{
                    padding: 32,
                    borderRadius: 24,
                    background: "#FFFCF0",
                    border: "1px solid rgba(31,41,51,0.08)",
                    boxShadow: "0 14px 28px rgba(60,40,20,0.08)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 24,
                  }}
                >
                  <div className="flex items-center gap-1">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} size={16} fill="#F4A361" color="#F4A361" />
                    ))}
                  </div>
                  <p
                    style={{
                      fontSize: 16,
                      lineHeight: 1.6,
                      color: "var(--nf-paper)",
                      flex: 1,
                    }}
                  >
                    "{t.body}"
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={t.img}
                      alt=""
                      style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover" }}
                    />
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "var(--nf-paper)" }}>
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
        <section style={{ padding: "32px 32px 120px" }}>
          <div
            style={{
              maxWidth: 980,
              margin: "0 auto",
              padding: "72px 48px",
              borderRadius: 32,
              background: "#FFFCF0",
              border: "1px solid rgba(244,163,97,0.4)",
              boxShadow: "0 30px 60px rgba(168,90,31,0.18)",
              textAlign: "center",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -120,
                left: "50%",
                transform: "translateX(-50%)",
                width: 480,
                height: 240,
                background: SUNRISE,
                opacity: 0.45,
                filter: "blur(40px)",
              }}
            />
            <div style={{ position: "relative" }}>
              <div style={{ fontSize: 40, marginBottom: 18 }}>☀️🤝💛</div>
              <h2
                className="nf-display"
                style={{ fontSize: 52, marginBottom: 18, letterSpacing: "-0.025em", lineHeight: 1.05 }}
              >
                Your story starts the moment{" "}
                <span style={{ color: "#A85A1F", fontStyle: "italic" }}>you click</span>.
              </h2>
              <p
                style={{
                  fontSize: 18,
                  color: "rgba(31,41,51,0.72)",
                  marginBottom: 36,
                  maxWidth: 560,
                  margin: "0 auto 36px",
                  lineHeight: 1.6,
                }}
              >
                Whether you're raising for someone you love or giving to a stranger you'll never
                meet — you're part of something good today.
              </p>
              <div className="flex items-center justify-center gap-4">
                <button
                  className="nf-btn"
                  style={{
                    padding: "16px 32px",
                    fontSize: 15,
                    background: SUNRISE,
                    color: "#3a2410",
                    border: "1px solid rgba(168,90,31,0.25)",
                    boxShadow: "0 12px 28px rgba(244,163,97,0.4)",
                  }}
                >
                  Start a campaign <ArrowRight size={16} />
                </button>
                <button className="nf-btn nf-btn-ghost" style={{ padding: "16px 32px", fontSize: 15 }}>
                  Browse causes
                </button>
              </div>
              <div
                className="nf-mono"
                style={{
                  marginTop: 28,
                  fontSize: 11,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "rgba(31,41,51,0.55)",
                }}
              >
                No setup fee · Withdraw to any Namibian bank
              </div>
            </div>
          </div>
        </section>

        <SiteFooter />
      </div>
    </div>
  );
}
