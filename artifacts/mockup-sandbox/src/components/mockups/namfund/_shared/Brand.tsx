export function NamFundLogo({ size = 28 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2.5" style={{ color: "var(--nf-paper)" }}>
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden>
        <path
          d="M16 2 L28 9 L28 23 L16 30 L4 23 L4 9 Z"
          stroke="var(--nf-mint)"
          strokeWidth="1.5"
          fill="rgba(156,201,194,0.08)"
        />
        <path
          d="M11 22 L11 11 L21 21 L21 10"
          stroke="var(--nf-mint)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      <span className="nf-display" style={{ fontSize: size * 0.7, fontWeight: 700, letterSpacing: "-0.02em" }}>
        NamFund
      </span>
    </div>
  );
}

export function CampaignProgress({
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
      <div className="flex items-baseline justify-between mb-2">
        <div>
          <div className="nf-display" style={{ fontSize: 26, fontWeight: 700, color: "var(--nf-paper)" }}>
            N$ {raised.toLocaleString()}
          </div>
          <div style={{ fontSize: 12, color: "rgba(220,227,229,0.6)", marginTop: 2 }}>
            raised of N$ {goal.toLocaleString()} goal
          </div>
        </div>
        <div style={{ fontSize: 12, color: "var(--nf-mint)", fontWeight: 600 }}>{pct}%</div>
      </div>
      <div className="nf-progress-track">
        <div className="nf-progress-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="flex items-center gap-4 mt-3" style={{ fontSize: 12, color: "rgba(220,227,229,0.65)" }}>
        <span><strong style={{ color: "var(--nf-paper)" }}>{donors}</strong> donors</span>
        <span style={{ width: 3, height: 3, borderRadius: "50%", background: "rgba(220,227,229,0.3)" }} />
        <span><strong style={{ color: "var(--nf-paper)" }}>{daysLeft}</strong> days left</span>
      </div>
    </div>
  );
}
