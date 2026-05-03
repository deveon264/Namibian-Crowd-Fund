import React from "react";
import { MoreHorizontal, ArrowUpRight, ArrowDownLeft, Clock, CheckCircle2, AlertCircle, TrendingUp, Check } from "lucide-react";
import "./_group.css";
import { AppHeader } from "./_shared/Chrome";

export function Dashboard() {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="namfund-root" style={{ minHeight: "100vh", background: "var(--nf-ink)", paddingBottom: 80 }}>
      <AppHeader active="Overview" />
      
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 32px" }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <h1 className="nf-display" style={{ fontSize: 32, color: "var(--nf-paper)", marginBottom: 8 }}>
            Good morning, Tangeni
          </h1>
          <p style={{ color: "rgba(220,227,229,0.7)", fontSize: 14 }}>
            {today}
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-6" style={{ marginBottom: 40 }}>
          <div className="nf-card" style={{ padding: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
              <div style={{ fontSize: 13, color: "rgba(220,227,229,0.7)", fontWeight: 500 }}>Total raised</div>
              <div style={{ background: "rgba(156,201,194,0.15)", color: "var(--nf-mint)", padding: "4px 8px", borderRadius: 6, fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
                <TrendingUp size={14} /> +12%
              </div>
            </div>
            <div className="nf-display" style={{ fontSize: 28, color: "var(--nf-paper)" }}>N$ 142,500</div>
          </div>
          
          <div className="nf-card" style={{ padding: 24 }}>
            <div style={{ fontSize: 13, color: "rgba(220,227,229,0.7)", fontWeight: 500, marginBottom: 16 }}>Active campaigns</div>
            <div className="nf-display" style={{ fontSize: 28, color: "var(--nf-paper)" }}>3</div>
          </div>

          <div className="nf-card" style={{ padding: 24 }}>
            <div style={{ fontSize: 13, color: "rgba(220,227,229,0.7)", fontWeight: 500, marginBottom: 16 }}>Total donors</div>
            <div className="nf-display" style={{ fontSize: 28, color: "var(--nf-paper)" }}>384</div>
          </div>

          <div className="nf-card" style={{ padding: 24 }}>
            <div style={{ fontSize: 13, color: "rgba(220,227,229,0.7)", fontWeight: 500, marginBottom: 16 }}>Pending withdrawal</div>
            <div className="nf-display" style={{ fontSize: 28, color: "var(--nf-paper)" }}>N$ 12,000</div>
          </div>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-12 gap-8">
          
          {/* LEFT COLUMN */}
          <div className="col-span-8 flex flex-col gap-8">
            
            {/* Your Campaigns */}
            <section>
              <div className="flex items-center justify-between" style={{ marginBottom: 20 }}>
                <h2 className="nf-display" style={{ fontSize: 20, color: "var(--nf-paper)" }}>Your campaigns</h2>
                <button className="nf-btn nf-btn-ghost" style={{ padding: "6px 12px", fontSize: 13 }}>View all</button>
              </div>
              <div className="nf-card flex flex-col">
                {[
                  {
                    title: "Rebuild Katutura Community Center",
                    location: "Windhoek, Khomas",
                    raised: 45000,
                    goal: 100000,
                    status: "Active",
                    img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop"
                  },
                  {
                    title: "Medical Fund for Petrus Amukongo",
                    location: "Oshakati, Oshana",
                    raised: 85000,
                    goal: 85000,
                    status: "Goal reached",
                    img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop"
                  },
                  {
                    title: "Swakopmund Youth Soccer Kit",
                    location: "Swakopmund, Erongo",
                    raised: 12500,
                    goal: 25000,
                    status: "Active",
                    img: "https://images.unsplash.com/photo-1518605368461-1e1252220a22?w=800&auto=format&fit=crop"
                  }
                ].map((camp, i, arr) => {
                  const pct = Math.min(100, Math.round((camp.raised / camp.goal) * 100));
                  return (
                    <div key={i}>
                      <div className="flex items-center gap-5" style={{ padding: 20 }}>
                        <div style={{ width: 64, height: 64, borderRadius: 8, overflow: "hidden", flexShrink: 0 }}>
                          <img src={camp.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        </div>
                        <div className="flex-1">
                          <h3 style={{ fontSize: 15, fontWeight: 600, color: "var(--nf-paper)", marginBottom: 4 }}>{camp.title}</h3>
                          <p style={{ fontSize: 13, color: "rgba(220,227,229,0.6)" }}>{camp.location}</p>
                        </div>
                        <div style={{ width: 140 }}>
                          <div className="flex justify-between items-baseline mb-2" style={{ fontSize: 12 }}>
                            <span style={{ color: "var(--nf-paper)", fontWeight: 500 }}>N$ {camp.raised.toLocaleString()}</span>
                            <span style={{ color: "rgba(220,227,229,0.5)" }}>/ {camp.goal.toLocaleString()}</span>
                          </div>
                          <div className="nf-progress-track" style={{ height: 6 }}>
                            <div className="nf-progress-fill" style={{ width: `${pct}%`, background: camp.status === "Goal reached" ? "var(--nf-mint)" : undefined }} />
                          </div>
                        </div>
                        <div style={{ width: 110, textAlign: "right" }}>
                          <span className="nf-chip" style={{ 
                            background: camp.status === "Goal reached" ? "rgba(156,201,194,0.12)" : "rgba(220,227,229,0.06)",
                            color: camp.status === "Goal reached" ? "var(--nf-mint)" : "var(--nf-silver)",
                            borderColor: "transparent"
                          }}>
                            {camp.status}
                          </span>
                        </div>
                        <button className="nf-btn nf-btn-ghost" style={{ padding: 8, border: "none" }}>
                          <MoreHorizontal size={18} />
                        </button>
                      </div>
                      {i < arr.length - 1 && <div className="nf-divider" />}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Recent Donations */}
            <section>
              <div className="flex items-center justify-between" style={{ marginBottom: 20 }}>
                <h2 className="nf-display" style={{ fontSize: 20, color: "var(--nf-paper)" }}>Recent donations</h2>
                <button className="nf-btn nf-btn-ghost" style={{ padding: "6px 12px", fontSize: 13 }}>View report</button>
              </div>
              <div className="nf-card" style={{ overflow: "hidden" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: 13 }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid var(--nf-line)", background: "rgba(220,227,229,0.02)" }}>
                      <th style={{ padding: "16px 20px", color: "rgba(220,227,229,0.6)", fontWeight: 500 }}>Donor</th>
                      <th style={{ padding: "16px 20px", color: "rgba(220,227,229,0.6)", fontWeight: 500 }}>Campaign</th>
                      <th style={{ padding: "16px 20px", color: "rgba(220,227,229,0.6)", fontWeight: 500 }}>Amount</th>
                      <th style={{ padding: "16px 20px", color: "rgba(220,227,229,0.6)", fontWeight: 500 }}>Method</th>
                      <th style={{ padding: "16px 20px", color: "rgba(220,227,229,0.6)", fontWeight: 500 }}>Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: "Hilma Nangolo", camp: "Medical Fund", amt: 500, method: "Bank EFT", time: "2m ago" },
                      { name: "Anonymous", camp: "Katutura Community", amt: 1000, method: "FNB e-Wallet", time: "1h ago" },
                      { name: "Johannes Haufiku", camp: "Katutura Community", amt: 250, method: "Card", time: "3h ago" },
                      { name: "Selma Iileka", camp: "Soccer Kit", amt: 1500, method: "Standard Bank", time: "5h ago" },
                      { name: "David Awarab", camp: "Medical Fund", amt: 300, method: "Bank EFT", time: "1d ago" },
                      { name: "Maria Nakanyala", camp: "Soccer Kit", amt: 200, method: "MTC Money", time: "1d ago" }
                    ].map((row, i) => (
                      <tr key={i} style={{ borderBottom: "1px solid var(--nf-line)", transition: "background 0.2s" }} className="hover:bg-white/5">
                        <td style={{ padding: "16px 20px", color: "var(--nf-paper)", fontWeight: 500 }}>{row.name}</td>
                        <td style={{ padding: "16px 20px", color: "rgba(220,227,229,0.7)" }}>{row.camp}</td>
                        <td style={{ padding: "16px 20px", color: "var(--nf-mint)", fontWeight: 600 }}>N$ {row.amt}</td>
                        <td style={{ padding: "16px 20px", color: "rgba(220,227,229,0.7)" }}>{row.method}</td>
                        <td style={{ padding: "16px 20px", color: "rgba(220,227,229,0.5)" }}>{row.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

          </div>

          {/* RIGHT COLUMN */}
          <div className="col-span-4 flex flex-col gap-8">
            
            {/* Chart Card */}
            <div className="nf-card" style={{ padding: 24 }}>
              <div style={{ marginBottom: 20 }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, color: "var(--nf-paper)", marginBottom: 4 }}>Donations this month</h3>
                <p style={{ fontSize: 13, color: "rgba(220,227,229,0.6)" }}>N$ 45,200 raised in October</p>
              </div>
              <div style={{ height: 140, position: "relative", display: "flex", alignItems: "flex-end" }}>
                {/* SVG Sparkline */}
                <svg viewBox="0 0 400 100" preserveAspectRatio="none" style={{ width: "100%", height: "100%", overflow: "visible" }}>
                  <defs>
                    <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--nf-mint)" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="var(--nf-mint)" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0,80 C50,80 80,40 120,50 C160,60 180,20 220,30 C260,40 280,10 320,15 C360,20 380,5 400,0 L400,100 L0,100 Z" fill="url(#chart-grad)" />
                  <path d="M0,80 C50,80 80,40 120,50 C160,60 180,20 220,30 C260,40 280,10 320,15 C360,20 380,5 400,0" fill="none" stroke="var(--nf-mint)" strokeWidth="3" strokeLinecap="round" />
                  
                  <circle cx="400" cy="0" r="4" fill="var(--nf-ink)" stroke="var(--nf-mint)" strokeWidth="2" />
                </svg>
              </div>
            </div>

            {/* Withdrawals */}
            <div className="nf-card flex flex-col">
              <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--nf-line)" }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, color: "var(--nf-paper)" }}>Withdrawals</h3>
              </div>
              
              <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--nf-line)", display: "flex", gap: 16 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(220,227,229,0.08)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Clock size={16} color="var(--nf-silver)" />
                </div>
                <div style={{ flex: 1 }}>
                  <div className="flex justify-between items-center mb-1">
                    <span style={{ fontSize: 14, fontWeight: 600, color: "var(--nf-paper)" }}>N$ 12,000</span>
                    <span style={{ fontSize: 12, color: "rgba(220,227,229,0.5)" }}>Pending</span>
                  </div>
                  <div style={{ fontSize: 13, color: "rgba(220,227,229,0.6)" }}>FNB Namibia •••• 4589</div>
                </div>
              </div>

              <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--nf-line)", display: "flex", gap: 16 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(156,201,194,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <CheckCircle2 size={16} color="var(--nf-mint)" />
                </div>
                <div style={{ flex: 1 }}>
                  <div className="flex justify-between items-center mb-1">
                    <span style={{ fontSize: 14, fontWeight: 500, color: "var(--nf-paper)" }}>N$ 45,000</span>
                    <span style={{ fontSize: 12, color: "rgba(220,227,229,0.5)" }}>12 Oct</span>
                  </div>
                  <div style={{ fontSize: 13, color: "rgba(220,227,229,0.6)" }}>Bank Windhoek •••• 1120</div>
                </div>
              </div>

              <div style={{ padding: "16px 24px", display: "flex", gap: 16 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(156,201,194,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <CheckCircle2 size={16} color="var(--nf-mint)" />
                </div>
                <div style={{ flex: 1 }}>
                  <div className="flex justify-between items-center mb-1">
                    <span style={{ fontSize: 14, fontWeight: 500, color: "var(--nf-paper)" }}>N$ 10,500</span>
                    <span style={{ fontSize: 12, color: "rgba(220,227,229,0.5)" }}>04 Oct</span>
                  </div>
                  <div style={{ fontSize: 13, color: "rgba(220,227,229,0.6)" }}>FNB Namibia •••• 4589</div>
                </div>
              </div>
              
              <div style={{ padding: "12px 24px 20px" }}>
                <button className="nf-btn nf-btn-ghost" style={{ width: "100%" }}>Request withdrawal</button>
              </div>
            </div>

            {/* Action Items */}
            <div className="nf-card" style={{ padding: 24, background: "linear-gradient(180deg, rgba(20,62,78,0.8) 0%, rgba(15,42,54,0.8) 100%)" }}>
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle size={18} color="var(--nf-mint)" />
                <h3 style={{ fontSize: 16, fontWeight: 600, color: "var(--nf-paper)" }}>Action items</h3>
              </div>
              
              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-3" style={{ background: "rgba(11,26,35,0.4)", padding: 12, borderRadius: 8 }}>
                  <div style={{ width: 18, height: 18, borderRadius: "50%", border: "1px solid var(--nf-line-strong)", display: "flex", alignItems: "center", justifyContent: "center", marginTop: 2 }} />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "var(--nf-paper)", marginBottom: 2 }}>Verify your identity</div>
                    <div style={{ fontSize: 12, color: "rgba(220,227,229,0.6)", marginBottom: 6 }}>Required to receive payouts.</div>
                    <a href="#" style={{ fontSize: 12, color: "var(--nf-mint)", textDecoration: "none", fontWeight: 500 }}>Upload ID →</a>
                  </div>
                </div>

                <div className="flex items-start gap-3" style={{ background: "rgba(11,26,35,0.4)", padding: 12, borderRadius: 8 }}>
                  <div style={{ width: 18, height: 18, borderRadius: "50%", border: "1px solid var(--nf-mint)", background: "var(--nf-mint)", display: "flex", alignItems: "center", justifyContent: "center", marginTop: 2 }}>
                    <Check size={12} color="var(--nf-ink)" strokeWidth={3} />
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "var(--nf-paper)", marginBottom: 2, textDecoration: "line-through", opacity: 0.5 }}>Add bank details</div>
                  </div>
                </div>

                <div className="flex items-start gap-3" style={{ background: "rgba(11,26,35,0.4)", padding: 12, borderRadius: 8 }}>
                  <div style={{ width: 18, height: 18, borderRadius: "50%", border: "1px solid var(--nf-line-strong)", display: "flex", alignItems: "center", justifyContent: "center", marginTop: 2 }} />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "var(--nf-paper)", marginBottom: 2 }}>Respond to 2 messages</div>
                    <a href="#" style={{ fontSize: 12, color: "var(--nf-mint)", textDecoration: "none", fontWeight: 500 }}>View inbox →</a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
