import React, { useState } from "react";
import { Heart, Share2, Bookmark, CheckCircle2, MapPin, Clock, ShieldCheck, ChevronRight } from "lucide-react";
import "./_group.css";
import { SiteHeader, SiteFooter } from "./_shared/Chrome";
import { CampaignProgress } from "./_shared/Brand";

export function CampaignDetail() {
  const [activeTab, setActiveTab] = useState<"story" | "updates" | "donors">("story");

  return (
    <div className="namfund-root" style={{ minHeight: "100vh", background: "var(--nf-ink)" }}>
      <SiteHeader />
      
      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 32px" }}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column - Main Content */}
          <div className="lg:col-span-7 xl:col-span-8">
            <div style={{ borderRadius: 16, overflow: "hidden", marginBottom: 32 }}>
              <img 
                src="https://images.unsplash.com/photo-1538356111053-748a48e1acb8?w=800&auto=format&fit=crop" 
                alt="Selma smiling in hospital ward" 
                style={{ width: "100%", height: 400, objectFit: "cover" }}
              />
            </div>

            <div className="flex items-center gap-4 mb-4">
              <div className="nf-chip">
                Medical
              </div>
              <div className="flex items-center gap-1.5" style={{ fontSize: 13, color: "rgba(220,227,229,0.7)" }}>
                <MapPin size={14} />
                <span>Oshakati, Namibia</span>
              </div>
            </div>

            <h1 className="nf-display" style={{ fontSize: 42, lineHeight: 1.1, marginBottom: 24 }}>
              Help Selma fight leukemia
            </h1>

            <div className="flex items-center gap-4 mb-8">
              <img 
                src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&auto=format&fit=crop" 
                alt="Hilma Nangolo"
                style={{ width: 48, height: 48, borderRadius: "50%", objectFit: "cover" }}
              />
              <div>
                <div style={{ fontSize: 14, color: "rgba(220,227,229,0.7)" }}>Organized by</div>
                <div className="flex items-center gap-2">
                  <strong style={{ fontSize: 16, color: "var(--nf-paper)" }}>Hilma Nangolo</strong>
                  <CheckCircle2 size={14} style={{ color: "var(--nf-mint)" }} />
                  <span style={{ fontSize: 12, color: "var(--nf-mint)" }}>Verified Organizer</span>
                </div>
              </div>
            </div>

            <div className="nf-divider mb-8" />

            {/* Tabs */}
            <div className="flex items-center gap-8 mb-8" style={{ borderBottom: "1px solid var(--nf-line-strong)" }}>
              {(["story", "updates", "donors"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    background: "none",
                    border: "none",
                    padding: "0 0 12px 0",
                    fontSize: 15,
                    fontWeight: activeTab === tab ? 600 : 500,
                    color: activeTab === tab ? "var(--nf-mint)" : "rgba(220,227,229,0.6)",
                    borderBottom: activeTab === tab ? "2px solid var(--nf-mint)" : "2px solid transparent",
                    marginBottom: -1,
                    cursor: "pointer",
                    textTransform: "capitalize"
                  }}
                >
                  {tab}
                  {tab === "updates" && <span style={{ marginLeft: 6, background: "var(--nf-mint)", color: "var(--nf-ink)", padding: "2px 6px", borderRadius: 999, fontSize: 11 }}>2</span>}
                  {tab === "donors" && <span style={{ marginLeft: 6, background: "rgba(220,227,229,0.1)", color: "var(--nf-paper)", padding: "2px 6px", borderRadius: 999, fontSize: 11 }}>184</span>}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === "story" && (
              <div style={{ fontSize: 16, lineHeight: 1.7, color: "rgba(220,227,229,0.85)" }}>
                <p className="mb-6">
                  Our vibrant 8-year-old daughter, Selma, was recently diagnosed with Acute Lymphoblastic Leukemia (ALL). What started as persistent fatigue and unexplained bruising turned our world upside down when we received the news at Oshakati State Hospital last month.
                </p>
                <p className="mb-6">
                  Selma is a fighter. She loves school, playing netball with her friends, and dreams of becoming a nurse one day. Despite the grueling chemotherapy treatments, her spirit remains unbroken.
                </p>
                
                <blockquote style={{ 
                  borderLeft: "3px solid var(--nf-mint)", 
                  paddingLeft: 20, 
                  margin: "32px 0",
                  fontStyle: "italic",
                  fontSize: 18,
                  color: "var(--nf-paper)"
                }}>
                  "I want to get better so I can go back to school and play with my friends. The doctors are nice, but I miss home."
                </blockquote>

                <p className="mb-6">
                  While the state hospital covers her basic treatments, we need to travel to Windhoek for specialized care every two weeks. The costs of transport, accommodation in Windhoek, and out-of-pocket medications are overwhelming for our family.
                </p>
                
                <h3 className="nf-display" style={{ fontSize: 20, color: "var(--nf-paper)", marginTop: 40, marginBottom: 16 }}>How the funds will be used:</h3>
                <ul style={{ paddingLeft: 20, marginBottom: 32, display: "flex", flexDirection: "column", gap: 12 }}>
                  <li><strong>N$ 60,000</strong> - Travel and accommodation in Windhoek for the next 6 months</li>
                  <li><strong>N$ 45,000</strong> - Specialized nutritional supplements and out-of-pocket medications</li>
                  <li><strong>N$ 20,000</strong> - Loss of income support (Hilma had to take unpaid leave to care for Selma)</li>
                </ul>

                <p>
                  Any contribution, no matter how small, will help ease this financial burden so we can focus entirely on Selma's recovery. If you cannot donate, sharing this campaign with your network means just as much.
                </p>
                <p className="mt-6">
                  Thank you and God bless.
                </p>
              </div>
            )}

            {activeTab === "updates" && (
              <div className="flex flex-col gap-8">
                <div className="nf-card" style={{ padding: 24 }}>
                  <div className="flex items-center gap-2 mb-4" style={{ fontSize: 13, color: "rgba(220,227,229,0.6)" }}>
                    <Clock size={14} />
                    <span>2 days ago</span>
                  </div>
                  <h3 className="nf-display" style={{ fontSize: 20, marginBottom: 12 }}>First round of chemo completed!</h3>
                  <p style={{ color: "rgba(220,227,229,0.85)", lineHeight: 1.6 }}>
                    Selma was incredibly brave during her first week of intensive treatment in Windhoek. She experienced some nausea, but her smile returned when we read all the wonderful messages of support from this campaign. Thank you all for carrying us through this difficult week.
                  </p>
                </div>
                <div className="nf-card" style={{ padding: 24 }}>
                  <div className="flex items-center gap-2 mb-4" style={{ fontSize: 13, color: "rgba(220,227,229,0.6)" }}>
                    <Clock size={14} />
                    <span>12 days ago</span>
                  </div>
                  <h3 className="nf-display" style={{ fontSize: 20, marginBottom: 12 }}>Campaign Launched</h3>
                  <p style={{ color: "rgba(220,227,229,0.85)", lineHeight: 1.6 }}>
                    We have officially launched Selma's fund. We are deeply grateful to the community members in Oshakati who encouraged us to reach out for help.
                  </p>
                </div>
              </div>
            )}

            {activeTab === "donors" && (
              <div className="flex flex-col gap-6">
                {[
                  { name: "Petrus Amukongo", amount: 1500, time: "2 hours ago", msg: "Keep fighting, little one. Our prayers are with you." },
                  { name: "Anonymous", amount: 500, time: "5 hours ago", msg: "" },
                  { name: "Johannes Haufiku", amount: 2000, time: "1 day ago", msg: "From the team at Northern Auto." },
                  { name: "Maria Nakanyala", amount: 250, time: "1 day ago", msg: "God is in control. Stay strong Hilma." },
                  { name: "David Awarab", amount: 1000, time: "2 days ago", msg: "Wishing Selma a speedy recovery!" },
                  { name: "Anonymous", amount: 100, time: "2 days ago", msg: "" },
                  { name: "Tangeni Shilongo", amount: 5000, time: "3 days ago", msg: "" },
                ].map((donor, i) => (
                  <div key={i} className="flex gap-4 p-4" style={{ background: "rgba(220,227,229,0.02)", borderRadius: 12 }}>
                    <div style={{ 
                      width: 40, height: 40, borderRadius: "50%", background: "var(--nf-teal)",
                      display: "flex", alignItems: "center", justifyContent: "center", color: "var(--nf-mint)"
                    }}>
                      <Heart size={18} />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-baseline mb-1">
                        <strong style={{ fontSize: 15 }}>{donor.name}</strong>
                        <span style={{ fontSize: 14, fontWeight: 600, color: "var(--nf-mint)" }}>N$ {donor.amount.toLocaleString()}</span>
                      </div>
                      <div style={{ fontSize: 12, color: "rgba(220,227,229,0.5)", marginBottom: donor.msg ? 8 : 0 }}>
                        {donor.time}
                      </div>
                      {donor.msg && (
                        <div style={{ fontSize: 14, color: "rgba(220,227,229,0.8)" }}>
                          "{donor.msg}"
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                <button className="nf-btn nf-btn-ghost w-full mt-4">
                  Load more donors
                </button>
              </div>
            )}
          </div>

          {/* Right Column - Sticky Sidebar */}
          <div className="lg:col-span-5 xl:col-span-4">
            <div style={{ position: "sticky", top: 100 }}>
              <div className="nf-card" style={{ padding: 32, marginBottom: 24 }}>
                <CampaignProgress raised={125000} goal={125000} donors={184} daysLeft={14} />
                
                <button className="nf-btn nf-btn-primary w-full" style={{ marginTop: 24, fontSize: 16, padding: "16px 24px" }}>
                  Donate now
                </button>
                
                <div className="grid grid-cols-2 gap-3 mt-3">
                  <button className="nf-btn nf-btn-ghost w-full">
                    <Share2 size={18} /> Share
                  </button>
                  <button className="nf-btn nf-btn-ghost w-full">
                    <Bookmark size={18} /> Save
                  </button>
                </div>

                <div className="mt-6" style={{ fontSize: 12, color: "rgba(220,227,229,0.6)", textAlign: "center" }}>
                  Accepted payment methods:
                  <div className="flex items-center justify-center gap-3 mt-2 flex-wrap">
                    <span className="nf-chip" style={{ background: "transparent", border: "1px solid var(--nf-line-strong)", color: "rgba(220,227,229,0.8)", fontSize: 10 }}>Bank EFT</span>
                    <span className="nf-chip" style={{ background: "transparent", border: "1px solid var(--nf-line-strong)", color: "rgba(220,227,229,0.8)", fontSize: 10 }}>e-Wallet</span>
                    <span className="nf-chip" style={{ background: "transparent", border: "1px solid var(--nf-line-strong)", color: "rgba(220,227,229,0.8)", fontSize: 10 }}>Visa / Mastercard</span>
                  </div>
                </div>
              </div>

              <div className="nf-card" style={{ padding: 24 }}>
                <div className="flex items-center gap-3 mb-4">
                  <ShieldCheck size={20} style={{ color: "var(--nf-mint)" }} />
                  <span className="nf-display" style={{ fontSize: 18 }}>Trust & Safety</span>
                </div>
                <ul className="flex flex-col gap-3" style={{ fontSize: 13, color: "rgba(220,227,229,0.7)" }}>
                  <li className="flex gap-2">
                    <CheckCircle2 size={14} style={{ color: "var(--nf-mint)", marginTop: 2, flexShrink: 0 }} />
                    <span>Identity of organizer verified via Namibian ID.</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 size={14} style={{ color: "var(--nf-mint)", marginTop: 2, flexShrink: 0 }} />
                    <span>Funds held securely and paid directly to verified bank account.</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 size={14} style={{ color: "var(--nf-mint)", marginTop: 2, flexShrink: 0 }} />
                    <span>Protected by NamFund Guarantee.</span>
                  </li>
                </ul>
              </div>

            </div>
          </div>

        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
