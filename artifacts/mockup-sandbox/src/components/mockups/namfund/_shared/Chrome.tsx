import { Search, Bell, ChevronDown } from "lucide-react";
import { NamFundLogo } from "./Brand";

const NAV = ["Discover", "Categories", "How it works", "About"];

export function SiteHeader({ active }: { active?: string }) {
  return (
    <header
      style={{
        borderBottom: "1px solid var(--nf-line)",
        background: "rgba(11,26,35,0.85)",
        backdropFilter: "blur(10px)",
        position: "sticky",
        top: 0,
        zIndex: 30,
      }}
    >
      <div className="flex items-center justify-between" style={{ maxWidth: 1200, margin: "0 auto", padding: "16px 32px" }}>
        <div className="flex items-center gap-10">
          <NamFundLogo />
          <nav className="flex items-center gap-7">
            {NAV.map((item) => (
              <a
                key={item}
                href="#"
                style={{
                  fontSize: 13,
                  fontWeight: active === item ? 600 : 500,
                  color: active === item ? "var(--nf-mint)" : "rgba(220,227,229,0.75)",
                  textDecoration: "none",
                }}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <div
            className="flex items-center gap-2"
            style={{
              background: "rgba(220,227,229,0.06)",
              border: "1px solid var(--nf-line)",
              borderRadius: 10,
              padding: "8px 12px",
              width: 240,
            }}
          >
            <Search size={14} style={{ color: "rgba(220,227,229,0.5)" }} />
            <span style={{ fontSize: 12, color: "rgba(220,227,229,0.5)" }}>Search campaigns…</span>
          </div>
          <button className="nf-btn nf-btn-ghost" style={{ padding: "10px 14px", fontSize: 13 }}>Sign in</button>
          <button className="nf-btn nf-btn-primary" style={{ padding: "10px 16px", fontSize: 13 }}>
            Start a campaign
          </button>
        </div>
      </div>
    </header>
  );
}

export function AppHeader({ active }: { active?: string }) {
  const items = ["Overview", "My campaigns", "Donations", "Withdrawals", "Settings"];
  return (
    <header
      style={{
        borderBottom: "1px solid var(--nf-line)",
        background: "rgba(11,26,35,0.85)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div className="flex items-center justify-between" style={{ maxWidth: 1200, margin: "0 auto", padding: "16px 32px" }}>
        <div className="flex items-center gap-10">
          <NamFundLogo size={26} />
          <nav className="flex items-center gap-6">
            {items.map((item) => (
              <a
                key={item}
                href="#"
                style={{
                  fontSize: 13,
                  fontWeight: active === item ? 600 : 500,
                  color: active === item ? "var(--nf-mint)" : "rgba(220,227,229,0.7)",
                  textDecoration: "none",
                  paddingBottom: 4,
                  borderBottom: active === item ? "2px solid var(--nf-mint)" : "2px solid transparent",
                }}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Bell size={16} style={{ color: "rgba(220,227,229,0.7)" }} />
          <div
            className="flex items-center gap-2"
            style={{ padding: "6px 10px", border: "1px solid var(--nf-line)", borderRadius: 999 }}
          >
            <div
              style={{
                width: 26, height: 26, borderRadius: "50%",
                background: "linear-gradient(135deg, var(--nf-mint), var(--nf-accent-deep))",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, fontWeight: 700, color: "var(--nf-ink)",
              }}
            >
              TS
            </div>
            <span style={{ fontSize: 12, color: "var(--nf-paper)", fontWeight: 500 }}>Tangeni S.</span>
            <ChevronDown size={12} style={{ color: "rgba(220,227,229,0.6)" }} />
          </div>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer style={{ borderTop: "1px solid var(--nf-line)", padding: "48px 32px 32px", marginTop: 80 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="grid grid-cols-4 gap-10" style={{ paddingBottom: 32, borderBottom: "1px solid var(--nf-line)" }}>
          <div style={{ gridColumn: "span 1" }}>
            <NamFundLogo />
            <p style={{ fontSize: 12, color: "rgba(220,227,229,0.6)", marginTop: 14, lineHeight: 1.6 }}>
              Crowdfunding made for Namibia. Raise for what matters — from Windhoek to Walvis Bay.
            </p>
          </div>
          {[
            { title: "Platform", links: ["Discover campaigns", "Start a campaign", "How it works", "Trust & safety"] },
            { title: "Categories", links: ["Medical", "Education", "Funeral", "Community", "Small business"] },
            { title: "Support", links: ["Help centre", "Payment methods", "Contact us", "Report a campaign"] },
          ].map((col) => (
            <div key={col.title}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--nf-mint)", marginBottom: 14 }}>
                {col.title}
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                {col.links.map((l) => (
                  <li key={l}><a href="#" style={{ fontSize: 13, color: "rgba(220,227,229,0.7)", textDecoration: "none" }}>{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between" style={{ paddingTop: 24 }}>
          <span style={{ fontSize: 12, color: "rgba(220,227,229,0.5)" }}>© 2026 NamFund (Pty) Ltd. Windhoek, Namibia.</span>
          <div className="flex items-center gap-5" style={{ fontSize: 12, color: "rgba(220,227,229,0.5)" }}>
            <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Privacy</a>
            <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Terms</a>
            <a href="#" style={{ color: "inherit", textDecoration: "none" }}>POPIA</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
