import { Menu, Search } from "lucide-react";
import { NamFundLogo } from "./Brand";

export function MobileHeader() {
  return (
    <header
      style={{
        borderBottom: "1px solid var(--nf-line)",
        background: "rgba(11,26,35,0.92)",
        backdropFilter: "blur(10px)",
        position: "sticky",
        top: 0,
        zIndex: 30,
      }}
    >
      <div
        className="flex items-center justify-between"
        style={{ padding: "12px 16px" }}
      >
        <NamFundLogo size={24} />
        <div className="flex items-center gap-2">
          <button
            aria-label="Search"
            style={{
              width: 36,
              height: 36,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(220,227,229,0.06)",
              border: "1px solid var(--nf-line)",
              borderRadius: 10,
              color: "var(--nf-paper)",
            }}
          >
            <Search size={16} />
          </button>
          <button
            aria-label="Menu"
            style={{
              width: 36,
              height: 36,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(220,227,229,0.06)",
              border: "1px solid var(--nf-line)",
              borderRadius: 10,
              color: "var(--nf-paper)",
            }}
          >
            <Menu size={16} />
          </button>
        </div>
      </div>
    </header>
  );
}

export function MobileFooter() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--nf-line)",
        padding: "28px 16px 24px",
        marginTop: 48,
      }}
    >
      <NamFundLogo size={22} />
      <p
        style={{
          fontSize: 12,
          color: "rgba(220,227,229,0.6)",
          marginTop: 12,
          lineHeight: 1.6,
        }}
      >
        Crowdfunding made for Namibia. Raise for what matters — from Windhoek to
        Walvis Bay.
      </p>
      <div
        className="flex items-center gap-4"
        style={{
          marginTop: 16,
          fontSize: 11,
          color: "rgba(220,227,229,0.5)",
        }}
      >
        <a href="#" style={{ color: "inherit", textDecoration: "none" }}>
          Privacy
        </a>
        <a href="#" style={{ color: "inherit", textDecoration: "none" }}>
          Terms
        </a>
        <a href="#" style={{ color: "inherit", textDecoration: "none" }}>
          POPIA
        </a>
      </div>
      <div
        style={{
          fontSize: 11,
          color: "rgba(220,227,229,0.4)",
          marginTop: 14,
        }}
      >
        © 2026 NamFund (Pty) Ltd.
      </div>
    </footer>
  );
}
