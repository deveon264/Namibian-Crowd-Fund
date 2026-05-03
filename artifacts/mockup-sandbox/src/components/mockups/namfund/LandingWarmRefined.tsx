import {
  Heart,
  Sparkles,
  Sun,
  HandHeart,
  Smile,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Star,
  Users,
  Gift,
  ShieldCheck,
  Quote,
} from "lucide-react";
import "./_group.css";
import { SiteHeader, SiteFooter } from "./_shared/Chrome";
import { CampaignProgress } from "./_shared/Brand";

const SUNRISE = "linear-gradient(135deg, #FFE7A8 0%, #F8C97A 48%, #F4A361 100%)";
const SUNSET = "linear-gradient(180deg, #FFF1C9 0%, #FFD89A 100%)";
const AMBER_DEEP = "#A85A1F";
const AMBER_INK = "#5C2E0A";
const AMBER_TEXT = "#3a2410";
const PAPER = "#FFFCF0";
const PAPER_SOFT = "#FCF6E5";

const HERO_IMG =
  "https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=1100&auto=format&fit=crop&q=70";
const HERO_INSET_A =
  "https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=500&auto=format&fit=crop";
const HERO_INSET_B =
  "https://images.unsplash.com/photo-1531123897727-8f129e1bf38a?w=400&auto=format&fit=crop";

const GOOD_NEWS = [
  { emoji: "💛", text: "Maria covered her UNAM tuition this morning — 34 friends helped." },
  { emoji: "🌻", text: "Tangeni's surgery is fully funded. Operation booked for Friday." },
  { emoji: "🤝", text: "Petrus reopened his spaza shop — N$ 8,200 raised in 3 days." },
  { emoji: "✨", text: "Swakopmund U-15s got new boots. The season is on." },
  { emoji: "📚", text: "80 learners in Khomas walked into class with new shoes today." },
];

const CAMPAIGNS = [
  {
    img: "https://images.unsplash.com/photo-1532635241-17e820acc59f?w=900&auto=format&fit=crop",
    title: "Help Maria finish her Nursing Degree at UNAM",
    location: "Windhoek",
    organiser: "Maria Shikongo",
    blurb: "One semester left. A whole nursing career ahead.",
    raised: 12500,
    goal: 25000,
    donors: 34,
    daysLeft: 12,
    accent: "#F4A361",
    tag: "Education",
  },
  {
    img: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=900&auto=format&fit=crop",
    title: "Emergency Surgery for Baby Tangeni",
    location: "Oshakati",
    organiser: "Helena Nakale",
    blurb: "Five days to raise the rest. Almost there 💛",
    raised: 45000,
    goal: 60000,
    donors: 112,
    daysLeft: 5,
    accent: "#E8845A",
    tag: "Medical · Urgent",
  },
  {
    img: "https://images.unsplash.com/photo-1604881988758-f76ad2f7aac1?w=900&auto=format&fit=crop",
    title: "Rebuild Petrus's Spaza Shop after the fire",
    location: "Katutura",
    organiser: "Petrus Amukoshi",
    blurb: "From ash to open doors. The community is showing up.",
    raised: 8200,
    goal: 15000,
    donors: 18,
    daysLeft: 20,
    accent: "#F4D77A",
    tag: "Small Business",
  },
];

const HOW_IT_WORKS = [
  {
    icon: <Heart size={20} />,
    title: "Tell us your story",
    body: "Pictures, a goal in N$, and a few honest words. That's all the magic needs.",
    tint: "#FFE7A8",
  },
  {
    icon: <HandHeart size={20} />,
    title: "Share with your people",
    body: "WhatsApp aunties, Facebook friends, your church group — every share opens a door.",
    tint: "#FFD0A8",
  },
  {
    icon: <Gift size={20} />,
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
  { name: "Medical", emoji: "🏥", count: "248", tint: "#FFE7A8" },
  { name: "Education", emoji: "🎓", count: "186", tint: "#FFD89A" },
  { name: "Funeral", emoji: "🕊️", count: "94", tint: "#F8C97A" },
  { name: "Community", emoji: "🤝", count: "132", tint: "#FBE08A" },
  { name: "Disaster Relief", emoji: "🆘", count: "41", tint: "#F4A361" },
  { name: "Small Business", emoji: "🛍️", count: "117", tint: "#FCD7A0" },
];

const TRUST = [
  { label: "PCI-DSS Secured", icon: <ShieldCheck size={14} /> },
  { label: "BoN-licensed payouts", icon: <ShieldCheck size={14} /> },
  { label: "POPIA compliant", icon: <ShieldCheck size={14} /> },
];

function Eyebrow({
  children,
  tone = "amber",
}: {
  children: React.ReactNode;
  tone?: "amber" | "honey";
}) {
  const palette =
    tone === "amber"
      ? {
          bg: "rgba(244,163,97,0.18)",
          color: AMBER_DEEP,
          border: "rgba(244,163,97,0.42)",
        }
      : {
          bg: "rgba(244,215,122,0.42)",
          color: "#7A5414",
          border: "rgba(168,90,31,0.25)",
        };
  return (
    <div
      className="nf-chip"
      style={{
        background: palette.bg,
        color: palette.color,
        borderColor: palette.border,
      }}
    >
      {children}
    </div>
  );
}

export function LandingWarmRefined() {
  return (
    <div
      className="namfund-root"
      style={{ minHeight: "100vh", background: "var(--nf-ink)", position: "relative" }}
    >
      <div
        className="nf-grain"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          opacity: 0.35,
          pointerEvents: "none",
        }}
      />

      {/* Sunrise wash */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 920,
          background:
            "radial-gradient(900px 540px at 78% 16%, rgba(248,201,122,0.55) 0%, rgba(255,231,168,0.22) 48%, transparent 78%), radial-gradient(680px 420px at 8% 6%, rgba(255,231,168,0.55) 0%, transparent 70%)",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 10 }}>
        <SiteHeader active="Discover" />

        {/* HERO */}
        <section style={{ padding: "80px 32px 88px" }}>
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.08fr 1fr",
                gap: 72,
                alignItems: "center",
              }}
            >
              <div>
                <Eyebrow tone="amber">
                  <Sun size={12} /> Made in Namibia, with love
                </Eyebrow>

                <h1
                  className="nf-display"
                  style={{
                    fontSize: 76,
                    lineHeight: 1.02,
                    margin: "26px 0 22px",
                    color: "var(--nf-paper)",
                    letterSpacing: "-0.038em",
                    fontWeight: 600,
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
                    fontSize: 18,
                    color: "rgba(31,41,51,0.72)",
                    lineHeight: 1.65,
                    marginBottom: 36,
                    maxWidth: 520,
                  }}
                >
                  Pamwe is the warm, friendly way to raise money for the people and places you
                  love — from Tsumeb to Lüderitz. Pay with e-Wallet, BlueWallet, EFT or Card.
                  Land the funds in any Namibian bank.
                </p>

                <div className="flex items-center gap-4" style={{ marginBottom: 36 }}>
                  <button
                    className="nf-btn"
                    style={{
                      padding: "15px 26px",
                      fontSize: 14.5,
                      background: SUNRISE,
                      color: AMBER_TEXT,
                      border: "1px solid rgba(168,90,31,0.28)",
                      boxShadow:
                        "0 1px 0 rgba(255,255,255,0.55) inset, 0 14px 30px rgba(244,163,97,0.42)",
                      borderRadius: 12,
                      fontWeight: 700,
                    }}
                  >
                    Start a campaign <ArrowRight size={15} />
                  </button>
                  <button
                    className="nf-btn nf-btn-ghost"
                    style={{
                      padding: "15px 24px",
                      fontSize: 14.5,
                      borderRadius: 12,
                      borderColor: "rgba(168,90,31,0.32)",
                      color: AMBER_INK,
                    }}
                  >
                    Browse causes
                  </button>
                </div>

                <div
                  className="flex items-center gap-5"
                  style={{
                    paddingTop: 22,
                    borderTop: "1px dashed rgba(168,90,31,0.28)",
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
                          width: 36,
                          height: 36,
                          borderRadius: "50%",
                          objectFit: "cover",
                          border: "2px solid #FBF8EC",
                          boxShadow: "0 2px 6px rgba(60,40,20,0.18)",
                          zIndex: 5 - i,
                        }}
                      />
                    ))}
                  </div>
                  <div style={{ fontSize: 13, color: "rgba(31,41,51,0.72)", lineHeight: 1.5 }}>
                    <strong style={{ color: "var(--nf-paper)" }}>312 Namibians</strong> donated
                    today.{" "}
                    <span style={{ color: AMBER_DEEP, fontWeight: 600 }}>Join them ☀️</span>
                  </div>
                </div>
              </div>

              {/* Refined collage */}
              <div style={{ position: "relative", height: 600 }}>
                <div
                  style={{
                    position: "absolute",
                    top: -30,
                    right: -30,
                    width: 280,
                    height: 280,
                    borderRadius: "50%",
                    background: SUNRISE,
                    opacity: 0.5,
                    filter: "blur(6px)",
                    zIndex: 0,
                  }}
                />

                {/* Hero photo */}
                <div
                  style={{
                    position: "absolute",
                    top: 16,
                    right: 0,
                    width: "84%",
                    height: 470,
                    borderRadius: 24,
                    overflow: "hidden",
                    border: "1px solid rgba(168,90,31,0.18)",
                    boxShadow:
                      "0 1px 0 rgba(255,255,255,0.5) inset, 0 36px 64px rgba(168,90,31,0.22)",
                    zIndex: 2,
                  }}
                >
                  <img
                    src={HERO_IMG}
                    alt="Namibian children laughing"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  {/* Caption strip */}
                  <div
                    style={{
                      position: "absolute",
                      left: 18,
                      bottom: 18,
                      padding: "8px 12px",
                      background: "rgba(28,18,8,0.55)",
                      backdropFilter: "blur(8px)",
                      borderRadius: 999,
                      color: "#FFF1C9",
                      fontSize: 11,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      fontWeight: 600,
                    }}
                  >
                    <MapPin size={11} /> Otjikoto · Sunday
                  </div>
                </div>

                {/* Polaroid */}
                <div
                  style={{
                    position: "absolute",
                    top: 286,
                    left: -12,
                    width: 208,
                    background: PAPER,
                    padding: 11,
                    paddingBottom: 26,
                    borderRadius: 6,
                    boxShadow: "0 28px 50px rgba(60,40,20,0.28)",
                    transform: "rotate(-6deg)",
                    zIndex: 3,
                    border: "1px solid rgba(31,41,51,0.08)",
                  }}
                >
                  <div style={{ borderRadius: 4, overflow: "hidden", height: 168 }}>
                    <img
                      src={HERO_INSET_A}
                      alt="Local market"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div
                    className="nf-mono"
                    style={{
                      marginTop: 9,
                      fontSize: 10.5,
                      textAlign: "center",
                      color: "rgba(31,41,51,0.6)",
                      letterSpacing: "0.06em",
                    }}
                  >
                    Saturday in Katutura ☀️
                  </div>
                </div>

                {/* Donation card */}
                <div
                  style={{
                    position: "absolute",
                    bottom: -8,
                    right: 14,
                    padding: 18,
                    width: 300,
                    zIndex: 4,
                    background: PAPER,
                    border: "1px solid rgba(244,163,97,0.4)",
                    boxShadow:
                      "0 1px 0 rgba(255,255,255,0.7) inset, 0 26px 50px rgba(168,90,31,0.22)",
                    borderRadius: 18,
                  }}
                >
                  <div className="flex items-center gap-3" style={{ marginBottom: 12 }}>
                    <img
                      src={HERO_INSET_B}
                      alt=""
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        objectFit: "cover",
                        border: "2px solid #FFE7A8",
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontSize: 13,
                          fontWeight: 700,
                          color: "var(--nf-paper)",
                          lineHeight: 1.25,
                        }}
                      >
                        Hilma just donated 💛
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: "rgba(31,41,51,0.6)",
                          marginTop: 2,
                        }}
                      >
                        N$ 200 to Tangeni's Surgery · 2 min ago
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: 12.5,
                      color: "rgba(31,41,51,0.78)",
                      fontStyle: "italic",
                      borderLeft: "3px solid #F4A361",
                      paddingLeft: 11,
                      lineHeight: 1.5,
                    }}
                  >
                    "Sending love from Walvis Bay. You've got this little one." 🌻
                  </div>
                </div>

                {/* Tiny stat tab */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 24,
                    zIndex: 4,
                    padding: "10px 14px",
                    background: PAPER,
                    border: "1px solid rgba(168,90,31,0.22)",
                    borderRadius: 14,
                    boxShadow: "0 12px 28px rgba(60,40,20,0.14)",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 8,
                      background: SUNRISE,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: AMBER_TEXT,
                    }}
                  >
                    <Sparkles size={14} />
                  </div>
                  <div>
                    <div
                      className="nf-display"
                      style={{ fontSize: 14, fontWeight: 700, color: "var(--nf-paper)" }}
                    >
                      N$ 14,820
                    </div>
                    <div
                      className="nf-mono"
                      style={{
                        fontSize: 9.5,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: AMBER_DEEP,
                      }}
                    >
                      Raised in last hour
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* GOOD NEWS TICKER */}
        <section style={{ padding: "0 32px 72px" }}>
          <div
            style={{
              maxWidth: 1240,
              margin: "0 auto",
              padding: "18px 26px",
              borderRadius: 999,
              background: SUNSET,
              border: "1px solid rgba(168,90,31,0.22)",
              boxShadow:
                "0 1px 0 rgba(255,255,255,0.6) inset, 0 16px 32px rgba(244,163,97,0.18)",
              display: "flex",
              alignItems: "center",
              gap: 22,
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
                color: AMBER_DEEP,
                whiteSpace: "nowrap",
                paddingRight: 18,
                borderRight: "1px solid rgba(168,90,31,0.28)",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: AMBER_DEEP,
                  boxShadow: "0 0 0 4px rgba(168,90,31,0.18)",
                }}
              />
              Good news today
            </div>
            <div
              style={{
                display: "flex",
                gap: 38,
                flex: 1,
                overflow: "hidden",
                alignItems: "center",
              }}
            >
              {GOOD_NEWS.map((item, i) => (
                <div
                  key={i}
                  style={{
                    fontSize: 13.5,
                    color: "var(--nf-paper)",
                    whiteSpace: "nowrap",
                    display: "flex",
                    gap: 10,
                    alignItems: "center",
                  }}
                >
                  <span style={{ fontSize: 16 }}>{item.emoji}</span>
                  <span>{item.text}</span>
                  {i < GOOD_NEWS.length - 1 && (
                    <span
                      style={{
                        marginLeft: 28,
                        width: 4,
                        height: 4,
                        borderRadius: "50%",
                        background: "rgba(168,90,31,0.4)",
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CAMPAIGNS */}
        <section style={{ padding: "16px 32px 96px" }}>
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div className="flex justify-between items-end" style={{ marginBottom: 44 }}>
              <div style={{ maxWidth: 600 }}>
                <Eyebrow tone="honey">
                  <Sparkles size={12} /> Bright stories this week
                </Eyebrow>
                <h2
                  className="nf-display"
                  style={{
                    fontSize: 44,
                    margin: "16px 0 12px",
                    letterSpacing: "-0.028em",
                    lineHeight: 1.08,
                  }}
                >
                  Causes worth waking up for.
                </h2>
                <p
                  style={{
                    fontSize: 15.5,
                    color: "rgba(31,41,51,0.7)",
                    lineHeight: 1.6,
                  }}
                >
                  Hand-picked by our community team — and warmed up by the donors who showed up
                  first.
                </p>
              </div>
              <button
                className="nf-btn nf-btn-ghost"
                style={{
                  borderRadius: 12,
                  borderColor: "rgba(168,90,31,0.32)",
                  color: AMBER_INK,
                  padding: "12px 18px",
                }}
              >
                See every campaign <ArrowUpRight size={15} />
              </button>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 26,
              }}
            >
              {CAMPAIGNS.map((c, i) => (
                <article
                  key={i}
                  style={{
                    background: PAPER,
                    borderRadius: 22,
                    overflow: "hidden",
                    border: "1px solid rgba(31,41,51,0.08)",
                    boxShadow:
                      "0 1px 0 rgba(255,255,255,0.7) inset, 0 18px 36px rgba(60,40,20,0.10)",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div style={{ position: "relative", height: 210, overflow: "hidden" }}>
                    <img
                      src={c.img}
                      alt={c.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(180deg, rgba(28,18,8,0.0) 55%, rgba(28,18,8,0.42) 100%)",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        top: 13,
                        left: 13,
                        padding: "5px 10px",
                        borderRadius: 999,
                        background: "rgba(255,252,240,0.94)",
                        fontSize: 10.5,
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: AMBER_DEEP,
                        display: "flex",
                        alignItems: "center",
                        gap: 5,
                      }}
                    >
                      <MapPin size={10} /> {c.location}
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        top: 13,
                        right: 13,
                        padding: "5px 10px",
                        borderRadius: 999,
                        background: "rgba(28,18,8,0.55)",
                        backdropFilter: "blur(6px)",
                        fontSize: 10.5,
                        fontWeight: 600,
                        letterSpacing: "0.06em",
                        color: "#FFF1C9",
                      }}
                    >
                      {c.tag}
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        bottom: 13,
                        right: 13,
                        width: 36,
                        height: 36,
                        borderRadius: "50%",
                        background: c.accent,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 8px 16px rgba(60,40,20,0.28)",
                        border: "2px solid rgba(255,252,240,0.85)",
                      }}
                    >
                      <Heart size={15} color="#fff" fill="#fff" />
                    </div>
                  </div>
                  <div
                    style={{
                      padding: 22,
                      display: "flex",
                      flexDirection: "column",
                      gap: 16,
                      flex: 1,
                    }}
                  >
                    <div>
                      <h3
                        className="nf-display"
                        style={{
                          fontSize: 21,
                          lineHeight: 1.25,
                          color: "var(--nf-paper)",
                          marginBottom: 8,
                          letterSpacing: "-0.018em",
                        }}
                      >
                        {c.title}
                      </h3>
                      <p
                        style={{
                          fontSize: 13.5,
                          color: "rgba(31,41,51,0.7)",
                          lineHeight: 1.55,
                        }}
                      >
                        {c.blurb}
                      </p>
                    </div>
                    <div
                      className="nf-mono"
                      style={{
                        fontSize: 10.5,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "rgba(31,41,51,0.5)",
                      }}
                    >
                      Organised by {c.organiser}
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
                          color: AMBER_TEXT,
                          padding: "12px 16px",
                          fontSize: 13.5,
                          border: "1px solid rgba(168,90,31,0.22)",
                          borderRadius: 11,
                          fontWeight: 700,
                          boxShadow:
                            "0 1px 0 rgba(255,255,255,0.55) inset, 0 8px 18px rgba(244,163,97,0.32)",
                        }}
                      >
                        <Heart size={13} /> Donate now
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section
          style={{
            padding: "96px 32px",
            background:
              "linear-gradient(180deg, transparent 0%, rgba(255,231,168,0.45) 100%)",
          }}
        >
          <div style={{ maxWidth: 1180, margin: "0 auto", textAlign: "center" }}>
            <Eyebrow tone="amber">
              <Smile size={12} /> Easier than you'd think
            </Eyebrow>
            <h2
              className="nf-display"
              style={{
                fontSize: 44,
                margin: "18px 0 14px",
                letterSpacing: "-0.028em",
                lineHeight: 1.08,
              }}
            >
              Three little steps. One big difference.
            </h2>
            <p
              style={{
                fontSize: 16,
                color: "rgba(31,41,51,0.7)",
                lineHeight: 1.6,
                maxWidth: 600,
                margin: "0 auto 56px",
              }}
            >
              No paperwork. No foreign processors. No reasons to wait.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 24,
                textAlign: "left",
                position: "relative",
              }}
            >
              {/* connector line */}
              <div
                style={{
                  position: "absolute",
                  top: 56,
                  left: "16.6%",
                  right: "16.6%",
                  height: 1,
                  background:
                    "repeating-linear-gradient(90deg, rgba(168,90,31,0.32) 0 6px, transparent 6px 12px)",
                  zIndex: 0,
                }}
              />
              {HOW_IT_WORKS.map((s, i) => (
                <div
                  key={i}
                  style={{
                    background: PAPER,
                    borderRadius: 22,
                    padding: 28,
                    border: "1px solid rgba(168,90,31,0.18)",
                    boxShadow:
                      "0 1px 0 rgba(255,255,255,0.6) inset, 0 16px 32px rgba(60,40,20,0.08)",
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 16,
                      background: s.tint,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 20,
                      color: AMBER_DEEP,
                      boxShadow: "0 8px 16px rgba(244,163,97,0.28)",
                      border: "1px solid rgba(168,90,31,0.22)",
                    }}
                  >
                    {s.icon}
                  </div>
                  <div
                    className="nf-mono"
                    style={{
                      fontSize: 10.5,
                      fontWeight: 800,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: AMBER_DEEP,
                      marginBottom: 8,
                    }}
                  >
                    Step 0{i + 1}
                  </div>
                  <h3
                    className="nf-display"
                    style={{
                      fontSize: 21,
                      marginBottom: 10,
                      color: "var(--nf-paper)",
                      letterSpacing: "-0.018em",
                    }}
                  >
                    {s.title}
                  </h3>
                  <p
                    style={{
                      fontSize: 14.5,
                      color: "rgba(31,41,51,0.72)",
                      lineHeight: 1.6,
                    }}
                  >
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section style={{ padding: "96px 32px" }}>
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div className="flex justify-between items-end" style={{ marginBottom: 36 }}>
              <h2
                className="nf-display"
                style={{
                  fontSize: 38,
                  letterSpacing: "-0.028em",
                  margin: 0,
                  lineHeight: 1.1,
                }}
              >
                Find a cause that fits your heart.
              </h2>
              <div
                className="nf-mono"
                style={{
                  fontSize: 11,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: AMBER_DEEP,
                }}
              >
                818 active · 14 regions
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 18,
              }}
            >
              {CATEGORIES.map((c) => (
                <div
                  key={c.name}
                  style={{
                    padding: 24,
                    borderRadius: 20,
                    background: c.tint,
                    border: "1px solid rgba(168,90,31,0.2)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    boxShadow: "0 1px 0 rgba(255,255,255,0.55) inset",
                  }}
                >
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 14,
                      background: "rgba(255,252,240,0.9)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 26,
                      border: "1px solid rgba(168,90,31,0.18)",
                    }}
                  >
                    {c.emoji}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      className="nf-display"
                      style={{
                        fontSize: 19,
                        color: "var(--nf-paper)",
                        marginBottom: 3,
                        letterSpacing: "-0.018em",
                      }}
                    >
                      {c.name}
                    </div>
                    <div
                      className="nf-mono"
                      style={{
                        fontSize: 10.5,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: "#7A5414",
                      }}
                    >
                      {c.count} active
                    </div>
                  </div>
                  <ArrowUpRight size={18} color="#7A5414" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* STATS */}
        <section style={{ padding: "0 32px 96px" }}>
          <div
            style={{
              maxWidth: 1240,
              margin: "0 auto",
              borderRadius: 28,
              padding: "52px 48px",
              background: SUNRISE,
              border: "1px solid rgba(168,90,31,0.28)",
              boxShadow:
                "0 1px 0 rgba(255,255,255,0.55) inset, 0 30px 60px rgba(244,163,97,0.32)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -120,
                right: -80,
                width: 320,
                height: 320,
                borderRadius: "50%",
                background: "rgba(255,252,240,0.32)",
                filter: "blur(4px)",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: -100,
                left: -60,
                width: 240,
                height: 240,
                borderRadius: "50%",
                background: "rgba(255,252,240,0.18)",
                filter: "blur(8px)",
              }}
            />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.25fr repeat(4, 1fr)",
                gap: 28,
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
                    color: AMBER_INK,
                    marginBottom: 12,
                  }}
                >
                  Since day one
                </div>
                <div
                  className="nf-display"
                  style={{
                    fontSize: 30,
                    lineHeight: 1.12,
                    color: AMBER_TEXT,
                    letterSpacing: "-0.022em",
                  }}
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
                    paddingLeft: 22,
                    borderLeft: "1px solid rgba(60,32,8,0.22)",
                  }}
                >
                  <div
                    className="nf-display"
                    style={{
                      fontSize: 38,
                      color: AMBER_TEXT,
                      letterSpacing: "-0.025em",
                      lineHeight: 1,
                    }}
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

        {/* TESTIMONIALS */}
        <section style={{ padding: "16px 32px 96px" }}>
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 52 }}>
              <Eyebrow tone="honey">
                <Users size={12} /> Real Namibians, real warmth
              </Eyebrow>
              <h2
                className="nf-display"
                style={{
                  fontSize: 42,
                  letterSpacing: "-0.028em",
                  margin: "16px 0 0",
                  lineHeight: 1.1,
                }}
              >
                Letters from the people we've helped.
              </h2>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 24,
              }}
            >
              {TESTIMONIALS.map((t, i) => (
                <div
                  key={i}
                  style={{
                    padding: 28,
                    borderRadius: 22,
                    background: PAPER,
                    border: "1px solid rgba(31,41,51,0.08)",
                    boxShadow:
                      "0 1px 0 rgba(255,255,255,0.65) inset, 0 16px 30px rgba(60,40,20,0.08)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 20,
                    position: "relative",
                  }}
                >
                  <Quote
                    size={28}
                    color="#F4A361"
                    style={{ opacity: 0.5, marginBottom: -8 }}
                  />
                  <p
                    style={{
                      fontSize: 15.5,
                      lineHeight: 1.6,
                      color: "var(--nf-paper)",
                      flex: 1,
                      margin: 0,
                    }}
                  >
                    {t.body}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      paddingTop: 18,
                      borderTop: "1px dashed rgba(168,90,31,0.25)",
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={t.img}
                        alt=""
                        style={{
                          width: 42,
                          height: 42,
                          borderRadius: "50%",
                          objectFit: "cover",
                          border: "2px solid #FFE7A8",
                        }}
                      />
                      <div>
                        <div
                          style={{
                            fontSize: 13.5,
                            fontWeight: 700,
                            color: "var(--nf-paper)",
                          }}
                        >
                          {t.name}
                        </div>
                        <div style={{ fontSize: 11.5, color: "rgba(31,41,51,0.6)" }}>
                          {t.role}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} size={13} fill="#F4A361" color="#F4A361" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TRUST STRIP */}
        <section style={{ padding: "0 32px 80px" }}>
          <div
            style={{
              maxWidth: 1240,
              margin: "0 auto",
              padding: "20px 28px",
              borderRadius: 16,
              background: PAPER_SOFT,
              border: "1px solid rgba(168,90,31,0.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 24,
              flexWrap: "wrap",
            }}
          >
            <div
              className="nf-mono"
              style={{
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: AMBER_DEEP,
              }}
            >
              Safe to give. Safe to receive.
            </div>
            <div className="flex items-center gap-7" style={{ flexWrap: "wrap" }}>
              {TRUST.map((t) => (
                <div
                  key={t.label}
                  className="flex items-center gap-2"
                  style={{
                    fontSize: 12.5,
                    color: "rgba(31,41,51,0.78)",
                    fontWeight: 500,
                  }}
                >
                  <span style={{ color: AMBER_DEEP }}>{t.icon}</span>
                  {t.label}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ padding: "0 32px 120px" }}>
          <div
            style={{
              maxWidth: 980,
              margin: "0 auto",
              padding: "72px 48px",
              borderRadius: 30,
              background: PAPER,
              border: "1px solid rgba(244,163,97,0.42)",
              boxShadow:
                "0 1px 0 rgba(255,255,255,0.7) inset, 0 30px 60px rgba(168,90,31,0.18)",
              textAlign: "center",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -130,
                left: "50%",
                transform: "translateX(-50%)",
                width: 520,
                height: 260,
                background: SUNRISE,
                opacity: 0.5,
                filter: "blur(48px)",
              }}
            />
            <div style={{ position: "relative" }}>
              <div style={{ fontSize: 36, marginBottom: 14 }}>☀️🤝💛</div>
              <h2
                className="nf-display"
                style={{
                  fontSize: 50,
                  marginBottom: 18,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.05,
                }}
              >
                Your story starts the moment{" "}
                <span style={{ color: AMBER_DEEP, fontStyle: "italic" }}>you click</span>.
              </h2>
              <p
                style={{
                  fontSize: 17,
                  color: "rgba(31,41,51,0.72)",
                  marginBottom: 32,
                  maxWidth: 560,
                  margin: "0 auto 32px",
                  lineHeight: 1.6,
                }}
              >
                Whether you're raising for someone you love or giving to a stranger you'll never
                meet — you're part of something good today.
              </p>
              <div className="flex items-center justify-center gap-3">
                <button
                  className="nf-btn"
                  style={{
                    padding: "16px 30px",
                    fontSize: 15,
                    background: SUNRISE,
                    color: AMBER_TEXT,
                    border: "1px solid rgba(168,90,31,0.28)",
                    boxShadow:
                      "0 1px 0 rgba(255,255,255,0.55) inset, 0 14px 30px rgba(244,163,97,0.42)",
                    borderRadius: 12,
                    fontWeight: 700,
                  }}
                >
                  Start a campaign <ArrowRight size={15} />
                </button>
                <button
                  className="nf-btn nf-btn-ghost"
                  style={{
                    padding: "16px 28px",
                    fontSize: 15,
                    borderRadius: 12,
                    borderColor: "rgba(168,90,31,0.32)",
                    color: AMBER_INK,
                  }}
                >
                  Browse causes
                </button>
              </div>
              <div
                className="nf-mono"
                style={{
                  marginTop: 26,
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
