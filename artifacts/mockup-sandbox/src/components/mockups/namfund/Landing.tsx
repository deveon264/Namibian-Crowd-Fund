import React from "react";
import { Heart, Globe, Shield, ArrowRight, CheckCircle2 } from "lucide-react";
import "./_group.css";
import { SiteHeader, SiteFooter } from "./_shared/Chrome";
import { CampaignProgress } from "./_shared/Brand";

export function Landing() {
  return (
    <div className="namfund-root" style={{ minHeight: "100vh", background: "var(--nf-ink)", position: "relative" }}>
      <div className="nf-grain" style={{ position: "absolute", inset: 0, zIndex: 0, opacity: 0.5, pointerEvents: "none" }} />
      
      <div style={{ position: "relative", zIndex: 10 }}>
        <SiteHeader active="Discover" />

        {/* Hero Section */}
        <section style={{ paddingTop: 120, paddingBottom: 80, paddingLeft: 32, paddingRight: 32, overflow: "hidden" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
            <div style={{ 
              position: "absolute", 
              top: -200, 
              right: -200, 
              width: 600, 
              height: 600, 
              background: "radial-gradient(circle, rgba(156,201,194,0.15) 0%, transparent 70%)",
              zIndex: -1 
            }} />
            
            <div className="grid grid-cols-2 gap-16 items-center">
              <div>
                <div className="nf-chip mb-6">
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--nf-mint)", display: "inline-block" }} />
                  The Namibian Crowdfunding Platform
                </div>
                <h1 className="nf-display" style={{ fontSize: 64, lineHeight: 1.1, marginBottom: 24, color: "var(--nf-paper)" }}>
                  Raise for what matters in Namibia.
                </h1>
                <p style={{ fontSize: 20, color: "rgba(220,227,229,0.7)", lineHeight: 1.6, marginBottom: 40, maxWidth: 480 }}>
                  From medical bills to school fees and community projects. Get funded securely with local payment options like e-Wallet, BlueWallet, and EFT.
                </p>
                <div className="flex items-center gap-4">
                  <button className="nf-btn nf-btn-primary" style={{ padding: "16px 28px", fontSize: 16 }}>
                    Start a campaign
                  </button>
                  <button className="nf-btn nf-btn-ghost" style={{ padding: "16px 28px", fontSize: 16 }}>
                    Explore causes
                  </button>
                </div>
              </div>
              
              <div style={{ position: "relative" }}>
                <div 
                  style={{ 
                    position: "absolute", 
                    inset: -20, 
                    background: "var(--nf-deep)", 
                    borderRadius: 24, 
                    transform: "rotate(3deg)",
                    border: "1px solid var(--nf-line)",
                    zIndex: 0
                  }} 
                />
                <img 
                  src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=800&auto=format&fit=crop" 
                  alt="Community gathering" 
                  style={{ 
                    width: "100%", 
                    height: 500, 
                    objectFit: "cover", 
                    borderRadius: 20,
                    position: "relative",
                    zIndex: 1,
                    border: "1px solid rgba(220,227,229,0.15)"
                  }} 
                />
                
                {/* Floating trust card */}
                <div className="nf-card" style={{ 
                  position: "absolute", 
                  bottom: -20, 
                  left: -30, 
                  padding: 20, 
                  zIndex: 2,
                  width: 280,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.4)"
                }}>
                  <div className="flex items-center gap-4 mb-3">
                    <div style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--nf-teal)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <CheckCircle2 size={20} color="var(--nf-mint)" />
                    </div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "var(--nf-paper)" }}>N$ 45,000 raised</div>
                      <div style={{ fontSize: 12, color: "rgba(220,227,229,0.6)" }}>Tangeni's Medical Fund</div>
                    </div>
                  </div>
                  <div className="nf-progress-track">
                    <div className="nf-progress-fill" style={{ width: "85%" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Signals */}
        <section style={{ borderTop: "1px solid var(--nf-line)", borderBottom: "1px solid var(--nf-line)", background: "rgba(15,42,54,0.3)" }}>
          <div className="flex justify-between items-center" style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 32px" }}>
            <div>
              <div className="nf-display" style={{ fontSize: 36, color: "var(--nf-mint)" }}>N$ 2.4M+</div>
              <div style={{ fontSize: 14, color: "rgba(220,227,229,0.6)", marginTop: 4 }}>Raised for Namibians</div>
            </div>
            <div style={{ width: 1, height: 40, background: "var(--nf-line)" }} />
            <div>
              <div className="nf-display" style={{ fontSize: 36, color: "var(--nf-mint)" }}>1,200+</div>
              <div style={{ fontSize: 14, color: "rgba(220,227,229,0.6)", marginTop: 4 }}>Successful campaigns</div>
            </div>
            <div style={{ width: 1, height: 40, background: "var(--nf-line)" }} />
            <div>
              <div className="nf-display" style={{ fontSize: 36, color: "var(--nf-mint)" }}>8,500+</div>
              <div style={{ fontSize: 14, color: "rgba(220,227,229,0.6)", marginTop: 4 }}>Generous donors</div>
            </div>
            <div style={{ width: 1, height: 40, background: "var(--nf-line)" }} />
            <div className="flex -space-x-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--nf-slate)", border: "2px solid var(--nf-ink)", zIndex: 6 - i }}>
                  <img src={`https://images.unsplash.com/photo-15${30000000000 + i}?w=100&auto=format&fit=crop`} alt="Donor" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Campaigns */}
        <section style={{ padding: "100px 32px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="nf-display" style={{ fontSize: 36, marginBottom: 12 }}>Featured Campaigns</h2>
                <p style={{ fontSize: 16, color: "rgba(220,227,229,0.7)" }}>Support these urgent causes in our community today.</p>
              </div>
              <button className="nf-btn nf-btn-ghost">View all <ArrowRight size={16} /></button>
            </div>

            <div className="grid grid-cols-4 gap-6">
              {[
                {
                  img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&auto=format&fit=crop",
                  title: "Help Maria finish her Nursing Degree at UNAM",
                  location: "Windhoek",
                  raised: 12500,
                  goal: 25000,
                  donors: 34,
                  daysLeft: 12
                },
                {
                  img: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&auto=format&fit=crop",
                  title: "Emergency Surgery for Baby Tangeni",
                  location: "Oshakati",
                  raised: 45000,
                  goal: 60000,
                  donors: 112,
                  daysLeft: 5
                },
                {
                  img: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&auto=format&fit=crop",
                  title: "Rebuild Petrus's Spaza Shop after Fire",
                  location: "Katutura",
                  raised: 8200,
                  goal: 15000,
                  donors: 18,
                  daysLeft: 20
                },
                {
                  img: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=400&auto=format&fit=crop",
                  title: "Swakopmund Youth Soccer Team Kit",
                  location: "Swakopmund",
                  raised: 3500,
                  goal: 10000,
                  donors: 9,
                  daysLeft: 25
                }
              ].map((campaign, i) => (
                <div key={i} className="nf-card flex flex-col overflow-hidden transition-transform hover:-translate-y-1" style={{ cursor: "pointer" }}>
                  <div style={{ height: 180, overflow: "hidden" }}>
                    <img src={campaign.img} alt={campaign.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div className="flex-1 p-5 flex flex-col justify-between">
                    <div className="mb-6">
                      <div style={{ fontSize: 11, color: "var(--nf-mint)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>
                        {campaign.location}
                      </div>
                      <h3 style={{ fontSize: 16, fontWeight: 600, color: "var(--nf-paper)", lineHeight: 1.4 }}>
                        {campaign.title}
                      </h3>
                    </div>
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
          </div>
        </section>

        {/* How it Works */}
        <section style={{ padding: "80px 32px", background: "var(--nf-deep)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
            <h2 className="nf-display" style={{ fontSize: 36, marginBottom: 12 }}>How NamFund Works</h2>
            <p style={{ fontSize: 16, color: "rgba(220,227,229,0.7)", marginBottom: 64 }}>Simple, transparent, and built for our local context.</p>

            <div className="grid grid-cols-3 gap-12 text-left">
              <div className="nf-card" style={{ padding: 32 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(156,201,194,0.1)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
                  <Heart size={24} color="var(--nf-mint)" />
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 12 }}>1. Create your campaign</h3>
                <p style={{ fontSize: 15, color: "rgba(220,227,229,0.7)", lineHeight: 1.6 }}>
                  Tell your story. Add photos or videos, set your goal in Namibian Dollars, and explain what the funds are for.
                </p>
              </div>
              <div className="nf-card" style={{ padding: 32 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(156,201,194,0.1)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
                  <Globe size={24} color="var(--nf-mint)" />
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 12 }}>2. Share with everyone</h3>
                <p style={{ fontSize: 15, color: "rgba(220,227,229,0.7)", lineHeight: 1.6 }}>
                  Share your link on WhatsApp, Facebook, or Twitter. The more you share, the more support you can gather.
                </p>
              </div>
              <div className="nf-card" style={{ padding: 32 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(156,201,194,0.1)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
                  <Shield size={24} color="var(--nf-mint)" />
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 12 }}>3. Receive funds securely</h3>
                <p style={{ fontSize: 15, color: "rgba(220,227,229,0.7)", lineHeight: 1.6 }}>
                  Donors can pay via e-Wallet, BlueWallet, EFT, or Card. Withdraw funds directly to your local bank account.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section style={{ padding: "100px 32px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <h2 className="nf-display" style={{ fontSize: 36, marginBottom: 48 }}>Browse Categories</h2>
            
            <div className="grid grid-cols-3 gap-6">
              {[
                { name: "Medical", desc: "Surgery, treatments, medical travel." },
                { name: "Education", desc: "Tuition, uniforms, university fees." },
                { name: "Funeral", desc: "Honouring loved ones with dignity." },
                { name: "Community", desc: "Neighbourhood projects and support." },
                { name: "Disaster Relief", desc: "Fire, flood, and emergency recovery." },
                { name: "Small Business", desc: "Starting or saving local enterprises." }
              ].map((cat, i) => (
                <div key={i} className="nf-card flex items-center gap-4 p-5 hover:bg-opacity-80 transition-colors" style={{ cursor: "pointer", background: "var(--nf-deep)" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 16, fontWeight: 600, color: "var(--nf-paper)", marginBottom: 4 }}>{cat.name}</div>
                    <div style={{ fontSize: 13, color: "rgba(220,227,229,0.6)" }}>{cat.desc}</div>
                  </div>
                  <ArrowRight size={16} color="var(--nf-mint)" style={{ opacity: 0.5 }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section style={{ padding: "80px 32px", borderTop: "1px solid var(--nf-line)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <h2 className="nf-display" style={{ fontSize: 36, marginBottom: 48, textAlign: "center" }}>Trusted by Namibians</h2>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="nf-card" style={{ padding: 40 }}>
                <div style={{ fontSize: 24, color: "var(--nf-mint)", fontFamily: "Georgia, serif", opacity: 0.5, marginBottom: 16 }}>"</div>
                <p style={{ fontSize: 18, lineHeight: 1.6, marginBottom: 32 }}>
                  When our house in Rundu burned down, we lost everything. Through NamFund, our community came together and raised enough for us to rebuild in just two weeks. The platform was easy to use and withdrawing the money was straightforward.
                </p>
                <div className="flex items-center gap-4">
                  <div style={{ width: 48, height: 48, borderRadius: "50%", background: "var(--nf-teal)" }}>
                    <img src="https://images.unsplash.com/photo-1531123897727-8f129e1bf38a?w=100&auto=format&fit=crop" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600 }}>Hilma Nangolo</div>
                    <div style={{ fontSize: 13, color: "rgba(220,227,229,0.6)" }}>Campaign Organiser, Rundu</div>
                  </div>
                </div>
              </div>
              <div className="nf-card" style={{ padding: 40 }}>
                <div style={{ fontSize: 24, color: "var(--nf-mint)", fontFamily: "Georgia, serif", opacity: 0.5, marginBottom: 16 }}>"</div>
                <p style={{ fontSize: 18, lineHeight: 1.6, marginBottom: 32 }}>
                  As a regular donor, I love that I can support causes right here at home. Paying with FNB e-Wallet makes it so accessible. I can see exactly where my money is going and the impact it makes in my own country.
                </p>
                <div className="flex items-center gap-4">
                  <div style={{ width: 48, height: 48, borderRadius: "50%", background: "var(--nf-teal)" }}>
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600 }}>Selma Iileka</div>
                    <div style={{ fontSize: 13, color: "rgba(220,227,229,0.6)" }}>Donor, Walvis Bay</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ padding: "100px 32px", textAlign: "center" }}>
          <div className="nf-card" style={{ maxWidth: 800, margin: "0 auto", padding: "64px 40px", background: "linear-gradient(180deg, var(--nf-teal) 0%, var(--nf-deep) 100%)" }}>
            <h2 className="nf-display" style={{ fontSize: 48, marginBottom: 16 }}>Ready to make a difference?</h2>
            <p style={{ fontSize: 18, color: "rgba(220,227,229,0.8)", marginBottom: 40, maxWidth: 500, margin: "0 auto 40px" }}>
              Whether you need help or want to help others, NamFund is here for you. Start your journey today.
            </p>
            <div className="flex items-center justify-center gap-4">
              <button className="nf-btn nf-btn-primary" style={{ padding: "16px 32px", fontSize: 16 }}>
                Start a campaign
              </button>
              <button className="nf-btn nf-btn-ghost" style={{ padding: "16px 32px", fontSize: 16 }}>
                Browse causes
              </button>
            </div>
          </div>
        </section>

        <SiteFooter />
      </div>
    </div>
  );
}
