import React, { useState } from "react";
import { Check, Upload, Image as ImageIcon, X, Plus } from "lucide-react";
import "./_group.css";
import { SiteHeader } from "./_shared/Chrome";

export function StartCampaign() {
  const [title, setTitle] = useState("Help Selma Finish Her Nursing Degree");
  const [tagline, setTagline] = useState("Supporting a dedicated student in her final year at UNAM.");
  const [story, setStory] = useState(
    "My name is Selma Iileka, and I am in my final year of studying Nursing at the University of Namibia (UNAM) in Windhoek. \n\nI have always dreamed of becoming a nurse to serve my community in Oshakati, where access to quality healthcare is often a challenge. I have worked incredibly hard to maintain my grades over the past three years, but recently my family has faced severe financial difficulties. My parents are no longer able to afford my tuition fees for this final semester.\n\nWithout these funds, I will not be able to complete my clinical rotations and graduate. I am reaching out to the community to help me raise N$ 45,000 to cover the outstanding fees and essential medical equipment for my practicals."
  );

  const steps = [
    { id: 1, title: "Category & basics", status: "complete" },
    { id: 2, title: "Goal & timeline", status: "complete" },
    { id: 3, title: "Your story", status: "active" },
    { id: 4, title: "Verification & payout", status: "upcoming" },
  ];

  return (
    <div className="namfund-root" style={{ minHeight: "100vh", background: "var(--nf-ink)" }}>
      <SiteHeader />

      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 32px 100px", display: "flex", gap: "60px", alignItems: "flex-start" }}>
        {/* Left Form Area */}
        <div style={{ flex: "1 1 0", minWidth: 0 }}>
          <div className="nf-display" style={{ fontSize: "36px", marginBottom: "40px" }}>
            Start a campaign
          </div>

          {/* Step Indicator */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "48px" }}>
            {steps.map((step, index) => (
              <div key={step.id}>
                <div style={{ display: "flex", alignItems: "center", gap: "16px", opacity: step.status === "upcoming" ? 0.5 : 1 }}>
                  <div
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "14px",
                      fontWeight: 600,
                      background: step.status === "complete" ? "var(--nf-mint)" : step.status === "active" ? "rgba(156,201,194,0.15)" : "rgba(220,227,229,0.06)",
                      color: step.status === "complete" ? "var(--nf-ink)" : step.status === "active" ? "var(--nf-mint)" : "var(--nf-paper)",
                      border: step.status === "active" ? "1px solid var(--nf-mint)" : "1px solid transparent",
                    }}
                  >
                    {step.status === "complete" ? <Check size={16} strokeWidth={3} /> : step.id}
                  </div>
                  <div style={{ fontSize: "16px", fontWeight: step.status === "active" ? 600 : 500, color: step.status === "active" ? "var(--nf-paper)" : "rgba(220,227,229,0.7)" }}>
                    {step.title}
                  </div>
                </div>

                {step.status === "active" && (
                  <div style={{ marginLeft: "16px", paddingLeft: "32px", borderLeft: "1px solid var(--nf-line)", marginTop: "24px", marginBottom: "8px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
                      
                      {/* Form Fields */}
                      <div>
                        <label style={{ display: "block", fontSize: "14px", fontWeight: 500, marginBottom: "8px", color: "rgba(220,227,229,0.85)" }}>
                          Campaign title
                        </label>
                        <input
                          type="text"
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          placeholder="What is your campaign about?"
                        />
                        <div style={{ fontSize: "12px", color: "rgba(220,227,229,0.5)", marginTop: "6px" }}>
                          Keep it clear and specific.
                        </div>
                      </div>

                      <div>
                        <label style={{ display: "block", fontSize: "14px", fontWeight: 500, marginBottom: "8px", color: "rgba(220,227,229,0.85)" }}>
                          Short tagline
                        </label>
                        <input
                          type="text"
                          value={tagline}
                          onChange={(e) => setTagline(e.target.value)}
                          placeholder="A brief summary to appear on the campaign card"
                        />
                      </div>

                      <div>
                        <label style={{ display: "block", fontSize: "14px", fontWeight: 500, marginBottom: "8px", color: "rgba(220,227,229,0.85)" }}>
                          Full story
                        </label>
                        <textarea
                          rows={8}
                          value={story}
                          onChange={(e) => setStory(e.target.value)}
                          placeholder="Introduce yourself, what you're raising funds for, and why it matters."
                          style={{ resize: "vertical" }}
                        />
                      </div>

                      {/* Media Upload */}
                      <div>
                        <label style={{ display: "block", fontSize: "14px", fontWeight: 500, marginBottom: "8px", color: "rgba(220,227,229,0.85)" }}>
                          Photos
                        </label>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
                          <div style={{ position: "relative", aspectRatio: "4/3", borderRadius: "10px", overflow: "hidden", border: "1px solid var(--nf-line-strong)" }}>
                            <img src="https://images.unsplash.com/photo-1579386341270-e67c85ba46b6?w=800&auto=format&fit=crop" alt="Student" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                            <button style={{ position: "absolute", top: "8px", right: "8px", background: "rgba(11,26,35,0.7)", border: "none", color: "#fff", width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", backdropFilter: "blur(4px)" }}>
                              <X size={14} />
                            </button>
                          </div>
                          <div style={{ position: "relative", aspectRatio: "4/3", borderRadius: "10px", overflow: "hidden", border: "1px solid var(--nf-line-strong)" }}>
                            <img src="https://images.unsplash.com/photo-1544928147-79a2dbc1f389?w=800&auto=format&fit=crop" alt="Campus" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                            <button style={{ position: "absolute", top: "8px", right: "8px", background: "rgba(11,26,35,0.7)", border: "none", color: "#fff", width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", backdropFilter: "blur(4px)" }}>
                              <X size={14} />
                            </button>
                          </div>
                          <button
                            style={{
                              aspectRatio: "4/3",
                              borderRadius: "10px",
                              border: "1px dashed rgba(220,227,229,0.3)",
                              background: "rgba(220,227,229,0.02)",
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: "8px",
                              color: "var(--nf-mint)",
                              cursor: "pointer",
                              transition: "all 0.2s",
                            }}
                          >
                            <Plus size={20} />
                            <span style={{ fontSize: "13px", fontWeight: 500 }}>Add photo</span>
                          </button>
                        </div>
                      </div>

                      {/* Beneficiary */}
                      <div className="nf-card" style={{ padding: "20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div>
                          <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--nf-paper)", marginBottom: "4px" }}>Who is the beneficiary?</div>
                          <div style={{ fontSize: "13px", color: "rgba(220,227,229,0.6)" }}>Funds will be raised for yourself.</div>
                        </div>
                        <button className="nf-btn nf-btn-ghost" style={{ padding: "8px 12px", fontSize: "13px" }}>Change</button>
                      </div>

                    </div>
                  </div>
                )}
                
                {step.status !== "active" && index !== steps.length - 1 && (
                  <div style={{ marginLeft: "16px", height: "24px", borderLeft: step.status === "complete" ? "1px solid var(--nf-mint-strong)" : "1px solid var(--nf-line)", margin: "8px 0" }} />
                )}
              </div>
            ))}
          </div>

        </div>

        {/* Right Preview Area */}
        <div style={{ width: "380px", flexShrink: 0, position: "sticky", top: "100px" }}>
          <div style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", color: "rgba(220,227,229,0.5)", marginBottom: "16px" }}>
            Preview
          </div>
          
          <div className="nf-card" style={{ overflow: "hidden", pointerEvents: "none" }}>
            <div style={{ width: "100%", aspectRatio: "16/9", background: "var(--nf-deep)", position: "relative" }}>
              <img 
                src="https://images.unsplash.com/photo-1579386341270-e67c85ba46b6?w=800&auto=format&fit=crop" 
                alt="Preview cover" 
                style={{ width: "100%", height: "100%", objectFit: "cover" }} 
              />
            </div>
            
            <div style={{ padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                <span className="nf-chip">Education</span>
                <span style={{ fontSize: "12px", color: "rgba(220,227,229,0.5)" }}>Windhoek</span>
              </div>
              
              <h3 className="nf-display" style={{ fontSize: "20px", marginBottom: "12px", lineHeight: 1.3 }}>
                {title || "Campaign Title"}
              </h3>
              
              <p style={{ fontSize: "14px", color: "rgba(220,227,229,0.7)", lineHeight: 1.5, marginBottom: "20px", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                {tagline || "Your short tagline will appear here."}
              </p>

              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <div>
                    <div className="nf-display" style={{ fontSize: "20px", fontWeight: 700, color: "var(--nf-paper)" }}>
                      N$ 0
                    </div>
                    <div style={{ fontSize: "12px", color: "rgba(220,227,229,0.6)", marginTop: 2 }}>
                      raised of N$ 45,000 goal
                    </div>
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--nf-mint)", fontWeight: 600 }}>0%</div>
                </div>
                <div className="nf-progress-track">
                  <div className="nf-progress-fill" style={{ width: `0%` }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Action Bar */}
      <div 
        style={{ 
          position: "fixed", 
          bottom: 0, 
          left: 0, 
          right: 0, 
          background: "rgba(11,26,35,0.9)", 
          backdropFilter: "blur(12px)", 
          borderTop: "1px solid var(--nf-line)", 
          padding: "20px 32px",
          zIndex: 40
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button className="nf-btn nf-btn-ghost">
            Back
          </button>
          <div style={{ display: "flex", gap: "12px" }}>
            <button className="nf-btn nf-btn-ghost">
              Save as draft
            </button>
            <button className="nf-btn nf-btn-primary">
              Continue
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
