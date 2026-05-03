import { Heart, Globe, Shield, ArrowRight, CheckCircle2 } from "lucide-react";
import "./_group.css";
import { MobileHeader, MobileFooter } from "./_shared/MobileChrome";
import { CampaignProgress } from "./_shared/Brand";

const FEATURED = [
  {
    img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&auto=format&fit=crop",
    title: "Help Maria finish her Nursing Degree at UNAM",
    location: "Windhoek",
    raised: 12500,
    goal: 25000,
    donors: 34,
    daysLeft: 12,
  },
  {
    img: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&auto=format&fit=crop",
    title: "Emergency Surgery for Baby Tangeni",
    location: "Oshakati",
    raised: 45000,
    goal: 60000,
    donors: 112,
    daysLeft: 5,
  },
  {
    img: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&auto=format&fit=crop",
    title: "Rebuild Petrus's Spaza Shop after Fire",
    location: "Katutura",
    raised: 8200,
    goal: 15000,
    donors: 18,
    daysLeft: 20,
  },
];

const CATEGORIES = [
  { name: "Medical", desc: "Surgery & treatments" },
  { name: "Education", desc: "Tuition & school fees" },
  { name: "Funeral", desc: "Honouring loved ones" },
  { name: "Community", desc: "Neighbourhood projects" },
  { name: "Disaster Relief", desc: "Fire, flood, emergency" },
  { name: "Small Business", desc: "Saving local enterprises" },
];

export function LandingMobile() {
  return (
    <div
      className="namfund-root"
      style={{
        minHeight: "100vh",
        background: "var(--nf-ink)",
        position: "relative",
        width: "100%",
      }}
    >
      <div
        className="nf-grain"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          opacity: 0.4,
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 10 }}>
        <MobileHeader />

        {/* Hero */}
        <section style={{ padding: "32px 16px 40px" }}>
          <div className="nf-chip" style={{ marginBottom: 16 }}>
            <span
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: "var(--nf-mint)",
                display: "inline-block",
              }}
            />
            Namibian Crowdfunding
          </div>
          <h1
            className="nf-display"
            style={{
              fontSize: 36,
              lineHeight: 1.1,
              marginBottom: 16,
              color: "var(--nf-paper)",
            }}
          >
            Raise for what matters in Namibia.
          </h1>
          <p
            style={{
              fontSize: 15,
              color: "rgba(220,227,229,0.7)",
              lineHeight: 1.55,
              marginBottom: 24,
            }}
          >
            Medical bills, school fees and community projects. Get funded with
            local options like e-Wallet, BlueWallet, and EFT.
          </p>
          <div className="flex flex-col gap-3" style={{ marginBottom: 28 }}>
            <button
              className="nf-btn nf-btn-primary"
              style={{ padding: "14px 20px", fontSize: 15, width: "100%" }}
            >
              Start a campaign
            </button>
            <button
              className="nf-btn nf-btn-ghost"
              style={{ padding: "14px 20px", fontSize: 15, width: "100%" }}
            >
              Explore causes
            </button>
          </div>

          <div style={{ position: "relative" }}>
            <img
              src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=800&auto=format&fit=crop"
              alt="Community gathering"
              style={{
                width: "100%",
                height: 220,
                objectFit: "cover",
                borderRadius: 16,
                border: "1px solid rgba(220,227,229,0.15)",
              }}
            />
            <div
              className="nf-card"
              style={{
                position: "absolute",
                bottom: -16,
                left: 12,
                right: 12,
                padding: 14,
                boxShadow: "0 14px 32px rgba(0,0,0,0.4)",
              }}
            >
              <div
                className="flex items-center gap-3"
                style={{ marginBottom: 10 }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: "var(--nf-teal)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <CheckCircle2 size={16} color="var(--nf-mint)" />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "var(--nf-paper)",
                    }}
                  >
                    N$ 45,000 raised
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "rgba(220,227,229,0.6)",
                    }}
                  >
                    Tangeni's Medical Fund
                  </div>
                </div>
              </div>
              <div className="nf-progress-track">
                <div className="nf-progress-fill" style={{ width: "85%" }} />
              </div>
            </div>
          </div>
        </section>

        {/* Trust Stats */}
        <section
          style={{
            borderTop: "1px solid var(--nf-line)",
            borderBottom: "1px solid var(--nf-line)",
            background: "rgba(15,42,54,0.3)",
            marginTop: 32,
            padding: "24px 16px",
          }}
        >
          <div
            className="grid grid-cols-3"
            style={{ gap: 12, textAlign: "center" }}
          >
            <div>
              <div
                className="nf-display"
                style={{ fontSize: 22, color: "var(--nf-mint)" }}
              >
                N$2.4M
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "rgba(220,227,229,0.6)",
                  marginTop: 4,
                  lineHeight: 1.3,
                }}
              >
                Raised
              </div>
            </div>
            <div>
              <div
                className="nf-display"
                style={{ fontSize: 22, color: "var(--nf-mint)" }}
              >
                1,200+
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "rgba(220,227,229,0.6)",
                  marginTop: 4,
                  lineHeight: 1.3,
                }}
              >
                Campaigns
              </div>
            </div>
            <div>
              <div
                className="nf-display"
                style={{ fontSize: 22, color: "var(--nf-mint)" }}
              >
                8,500+
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "rgba(220,227,229,0.6)",
                  marginTop: 4,
                  lineHeight: 1.3,
                }}
              >
                Donors
              </div>
            </div>
          </div>
        </section>

        {/* Featured Campaigns */}
        <section style={{ padding: "40px 16px 16px" }}>
          <div
            className="flex items-end justify-between"
            style={{ marginBottom: 20 }}
          >
            <h2
              className="nf-display"
              style={{ fontSize: 22, color: "var(--nf-paper)" }}
            >
              Featured
            </h2>
            <a
              href="#"
              style={{
                fontSize: 13,
                color: "var(--nf-mint)",
                fontWeight: 600,
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              View all <ArrowRight size={14} />
            </a>
          </div>

          <div className="flex flex-col gap-4">
            {FEATURED.map((campaign, i) => (
              <div
                key={i}
                className="nf-card overflow-hidden"
                style={{ display: "flex", flexDirection: "column" }}
              >
                <div style={{ height: 160, overflow: "hidden" }}>
                  <img
                    src={campaign.img}
                    alt={campaign.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
                <div style={{ padding: 16 }}>
                  <div
                    style={{
                      fontSize: 10,
                      color: "var(--nf-mint)",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      marginBottom: 6,
                    }}
                  >
                    {campaign.location}
                  </div>
                  <h3
                    style={{
                      fontSize: 15,
                      fontWeight: 600,
                      color: "var(--nf-paper)",
                      lineHeight: 1.4,
                      marginBottom: 14,
                    }}
                  >
                    {campaign.title}
                  </h3>
                  <CampaignProgress
                    raised={campaign.raised}
                    goal={campaign.goal}
                    donors={campaign.donors}
                    daysLeft={campaign.daysLeft}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section
          style={{
            padding: "40px 16px",
            background: "var(--nf-deep)",
            marginTop: 24,
          }}
        >
          <h2
            className="nf-display"
            style={{
              fontSize: 22,
              marginBottom: 8,
              color: "var(--nf-paper)",
            }}
          >
            How NamFund works
          </h2>
          <p
            style={{
              fontSize: 13,
              color: "rgba(220,227,229,0.7)",
              marginBottom: 20,
            }}
          >
            Simple, transparent, built for the local context.
          </p>

          <div className="flex flex-col gap-3">
            {[
              {
                Icon: Heart,
                title: "1. Create your campaign",
                desc: "Tell your story, add photos, and set a goal in N$.",
              },
              {
                Icon: Globe,
                title: "2. Share with everyone",
                desc: "Send your link via WhatsApp, Facebook, or Twitter.",
              },
              {
                Icon: Shield,
                title: "3. Receive funds securely",
                desc: "Withdraw to your local bank account quickly.",
              },
            ].map(({ Icon, title, desc }, i) => (
              <div key={i} className="nf-card" style={{ padding: 16 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: "rgba(156,201,194,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 12,
                  }}
                >
                  <Icon size={18} color="var(--nf-mint)" />
                </div>
                <h3
                  style={{
                    fontSize: 15,
                    fontWeight: 600,
                    marginBottom: 6,
                    color: "var(--nf-paper)",
                  }}
                >
                  {title}
                </h3>
                <p
                  style={{
                    fontSize: 13,
                    color: "rgba(220,227,229,0.7)",
                    lineHeight: 1.55,
                  }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section style={{ padding: "40px 16px" }}>
          <h2
            className="nf-display"
            style={{
              fontSize: 22,
              marginBottom: 16,
              color: "var(--nf-paper)",
            }}
          >
            Browse categories
          </h2>
          <div className="grid grid-cols-2" style={{ gap: 10 }}>
            {CATEGORIES.map((cat, i) => (
              <div
                key={i}
                className="nf-card"
                style={{
                  padding: 12,
                  background: "var(--nf-deep)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
              >
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "var(--nf-paper)",
                  }}
                >
                  {cat.name}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: "rgba(220,227,229,0.6)",
                    lineHeight: 1.4,
                  }}
                >
                  {cat.desc}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section style={{ padding: "16px 16px 8px" }}>
          <div
            className="nf-card"
            style={{
              padding: "32px 20px",
              background:
                "linear-gradient(180deg, var(--nf-teal) 0%, var(--nf-deep) 100%)",
              textAlign: "center",
            }}
          >
            <h2
              className="nf-display"
              style={{
                fontSize: 26,
                marginBottom: 10,
                color: "var(--nf-paper)",
              }}
            >
              Ready to make a difference?
            </h2>
            <p
              style={{
                fontSize: 14,
                color: "rgba(220,227,229,0.8)",
                marginBottom: 20,
                lineHeight: 1.5,
              }}
            >
              Whether you need help or want to help others, NamFund is here.
            </p>
            <button
              className="nf-btn nf-btn-primary"
              style={{ padding: "14px 24px", fontSize: 15, width: "100%" }}
            >
              Start a campaign
            </button>
          </div>
        </section>

        <MobileFooter />
      </div>
    </div>
  );
}
