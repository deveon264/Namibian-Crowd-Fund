import React, { useState } from "react";
import { ArrowLeft, Lock, CheckCircle2, ChevronRight, Info } from "lucide-react";
import "./_group.css";
import { SiteHeader, SiteFooter } from "./_shared/Chrome";
import { CampaignProgress } from "./_shared/Brand";

export function Donate() {
  const [amount, setAmount] = useState<number>(250);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [tipPct, setTipPct] = useState<number>(10);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");

  const amounts = [50, 100, 250, 500, 1000, 2500];
  const tips = [0, 5, 10, 15];

  const handleAmountClick = (val: number) => {
    setAmount(val);
    setCustomAmount("");
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    const parsed = parseInt(e.target.value, 10);
    if (!isNaN(parsed)) {
      setAmount(parsed);
    } else {
      setAmount(0);
    }
  };

  const tipAmount = Math.round((amount * tipPct) / 100);
  const total = amount + tipAmount;

  return (
    <div className="namfund-root" style={{ minHeight: "100vh", background: "var(--nf-ink)" }}>
      <SiteHeader active="Discover" />
      
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 32px 80px" }}>
        <div className="flex items-center gap-2 mb-8">
          <a href="#" className="flex items-center gap-2" style={{ color: "rgba(220,227,229,0.7)", textDecoration: "none", fontSize: 14, fontWeight: 500 }}>
            <ArrowLeft size={16} />
            Back to campaign
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT COLUMN - FLOW */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-10">
            <div>
              <h1 className="nf-display mb-6" style={{ fontSize: 36, color: "var(--nf-paper)" }}>
                Make a donation
              </h1>
              
              {/* Campaign Summary */}
              <div className="nf-card p-4 flex gap-5 items-center mb-8" style={{ background: "rgba(20,62,78,0.3)" }}>
                <img 
                  src="https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&auto=format&fit=crop" 
                  alt="Students in classroom" 
                  style={{ width: 100, height: 80, objectFit: "cover", borderRadius: 8 }}
                />
                <div className="flex-1">
                  <h3 className="nf-display mb-1" style={{ fontSize: 18, color: "var(--nf-paper)" }}>
                    New Desks for Omulunga Primary School
                  </h3>
                  <p style={{ fontSize: 13, color: "rgba(220,227,229,0.7)", marginBottom: 12 }}>
                    Organised by <strong>Hilma Nangolo</strong> • Ondangwa
                  </p>
                  <CampaignProgress raised={12450} goal={45000} donors={42} daysLeft={18} />
                </div>
              </div>
            </div>

            {/* Section 1: Amount */}
            <section>
              <h2 className="nf-display mb-4" style={{ fontSize: 22, color: "var(--nf-paper)" }}>1. Choose an amount</h2>
              <div className="grid grid-cols-3 sm:grid-cols-3 gap-3 mb-4">
                {amounts.map((val) => (
                  <button
                    key={val}
                    onClick={() => handleAmountClick(val)}
                    style={{
                      background: amount === val && !customAmount ? "rgba(156,201,194,0.1)" : "rgba(15,42,54,0.5)",
                      border: amount === val && !customAmount ? "1.5px solid var(--nf-mint)" : "1px solid var(--nf-line)",
                      borderRadius: 10,
                      padding: "16px 0",
                      color: amount === val && !customAmount ? "var(--nf-mint)" : "var(--nf-paper)",
                      fontSize: 18,
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "all 0.15s ease"
                    }}
                  >
                    N$ {val}
                  </button>
                ))}
              </div>
              <div className="relative">
                <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "rgba(220,227,229,0.5)", fontWeight: 500 }}>N$</span>
                <input 
                  type="text" 
                  placeholder="Custom amount" 
                  value={customAmount}
                  onChange={handleCustomAmountChange}
                  style={{ paddingLeft: 45, height: 54, fontSize: 16 }}
                />
              </div>
            </section>

            <div className="nf-divider" />

            {/* Section 2: Tip */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="nf-display" style={{ fontSize: 22, color: "var(--nf-paper)" }}>2. Add a tip to NamFund</h2>
                <div className="flex items-center gap-1 text-xs" style={{ color: "rgba(220,227,229,0.5)" }}>
                  <Info size={14} /> Optional
                </div>
              </div>
              <p style={{ fontSize: 14, color: "rgba(220,227,229,0.7)", marginBottom: 20, lineHeight: 1.5 }}>
                NamFund has a 0% platform fee. We rely on the generosity of donors like you to operate our service safely and securely for Namibians.
              </p>
              <div className="flex bg-opacity-50 p-1 rounded-xl mb-4" style={{ background: "rgba(11,26,35,0.6)", border: "1px solid var(--nf-line)" }}>
                {tips.map((pct) => (
                  <button
                    key={pct}
                    onClick={() => setTipPct(pct)}
                    style={{
                      flex: 1,
                      padding: "10px 0",
                      borderRadius: 8,
                      background: tipPct === pct ? "var(--nf-teal)" : "transparent",
                      color: tipPct === pct ? "var(--nf-paper)" : "rgba(220,227,229,0.6)",
                      fontWeight: tipPct === pct ? 600 : 500,
                      fontSize: 14,
                      border: "none",
                      cursor: "pointer",
                      transition: "all 0.15s ease",
                      boxShadow: tipPct === pct ? "0 2px 4px rgba(0,0,0,0.2)" : "none"
                    }}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </section>

            <div className="nf-divider" />

            {/* Section 3: Details */}
            <section>
              <h2 className="nf-display mb-6" style={{ fontSize: 22, color: "var(--nf-paper)" }}>3. Your details</h2>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "rgba(220,227,229,0.7)", marginBottom: 8 }}>First name</label>
                  <input type="text" placeholder="Tangeni" />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "rgba(220,227,229,0.7)", marginBottom: 8 }}>Last name</label>
                  <input type="text" placeholder="Shilongo" />
                </div>
              </div>
              <div className="mb-4">
                <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "rgba(220,227,229,0.7)", marginBottom: 8 }}>Email address</label>
                <input type="email" placeholder="tangeni@example.com" />
              </div>
              <div className="mb-6">
                <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "rgba(220,227,229,0.7)", marginBottom: 8 }}>Message of support (Optional)</label>
                <textarea placeholder="Write a message of encouragement..." rows={3}></textarea>
              </div>

              <label className="flex items-center gap-3 cursor-pointer p-4 rounded-xl" style={{ background: "rgba(15,42,54,0.4)", border: "1px solid var(--nf-line)" }}>
                <div 
                  className="flex items-center justify-center" 
                  style={{ 
                    width: 20, height: 20, borderRadius: 4, 
                    border: isAnonymous ? "1px solid var(--nf-mint)" : "1px solid rgba(220,227,229,0.4)",
                    background: isAnonymous ? "var(--nf-mint)" : "transparent"
                  }}
                  onClick={() => setIsAnonymous(!isAnonymous)}
                >
                  {isAnonymous && <CheckCircle2 size={14} color="var(--nf-ink)" />}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "var(--nf-paper)" }}>Donate anonymously</div>
                  <div style={{ fontSize: 12, color: "rgba(220,227,229,0.6)", marginTop: 2 }}>Your name will be hidden from the public campaign page.</div>
                </div>
              </label>
            </section>

            <div className="nf-divider" />

            {/* Section 4: Payment */}
            <section>
              <h2 className="nf-display mb-6" style={{ fontSize: 22, color: "var(--nf-paper)" }}>4. Payment method</h2>
              
              <div className="flex flex-col gap-3">
                {[
                  { id: "card", label: "Credit or Debit Card", desc: "Visa, Mastercard" },
                  { id: "fnb", label: "FNB eWallet", desc: "Pay with your mobile number" },
                  { id: "eft", label: "Bank EFT", desc: "Direct transfer from your bank" },
                  { id: "standard", label: "Standard Bank Instant Money", desc: "Voucher payment" }
                ].map((method) => (
                  <div 
                    key={method.id}
                    className="rounded-xl overflow-hidden"
                    style={{ 
                      border: paymentMethod === method.id ? "1.5px solid var(--nf-mint)" : "1px solid var(--nf-line)",
                      background: paymentMethod === method.id ? "rgba(20,62,78,0.3)" : "rgba(11,26,35,0.6)",
                      transition: "all 0.2s ease"
                    }}
                  >
                    <div 
                      className="p-4 flex items-center gap-4 cursor-pointer"
                      onClick={() => setPaymentMethod(method.id)}
                    >
                      <div 
                        style={{ 
                          width: 20, height: 20, borderRadius: "50%", 
                          border: paymentMethod === method.id ? "6px solid var(--nf-mint)" : "1.5px solid rgba(220,227,229,0.4)",
                          background: "transparent"
                        }}
                      />
                      <div>
                        <div style={{ fontSize: 15, fontWeight: 600, color: "var(--nf-paper)" }}>{method.label}</div>
                        <div style={{ fontSize: 12, color: "rgba(220,227,229,0.6)", marginTop: 2 }}>{method.desc}</div>
                      </div>
                    </div>

                    {/* Expandable content for Card */}
                    {method.id === "card" && paymentMethod === "card" && (
                      <div className="p-4 pt-0 border-t border-transparent" style={{ borderTopColor: "var(--nf-line)" }}>
                        <div className="mt-4">
                          <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "rgba(220,227,229,0.7)", marginBottom: 8 }}>Card number</label>
                          <input type="text" placeholder="0000 0000 0000 0000" />
                        </div>
                        <div className="grid grid-cols-2 gap-4 mt-4">
                          <div>
                            <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "rgba(220,227,229,0.7)", marginBottom: 8 }}>Expiry date</label>
                            <input type="text" placeholder="MM/YY" />
                          </div>
                          <div>
                            <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "rgba(220,227,229,0.7)", marginBottom: 8 }}>CVC</label>
                            <input type="text" placeholder="123" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN - SUMMARY (STICKY) */}
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="nf-card sticky top-24">
              <div className="p-6 border-b" style={{ borderColor: "var(--nf-line)" }}>
                <h3 className="nf-display" style={{ fontSize: 20, color: "var(--nf-paper)", marginBottom: 24 }}>Donation summary</h3>
                
                <div className="flex justify-between items-center mb-4">
                  <span style={{ fontSize: 15, color: "rgba(220,227,229,0.8)" }}>Your donation</span>
                  <span style={{ fontSize: 16, fontWeight: 600, color: "var(--nf-paper)" }}>N$ {amount.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between items-center mb-4">
                  <span style={{ fontSize: 15, color: "rgba(220,227,229,0.8)" }}>NamFund tip ({tipPct}%)</span>
                  <span style={{ fontSize: 16, fontWeight: 600, color: "var(--nf-paper)" }}>N$ {tipAmount.toFixed(2)}</span>
                </div>
              </div>
              
              <div className="p-6 bg-black bg-opacity-20">
                <div className="flex justify-between items-end mb-6">
                  <span style={{ fontSize: 16, fontWeight: 500, color: "var(--nf-paper)" }}>Total due</span>
                  <div className="text-right">
                    <span className="nf-display block" style={{ fontSize: 32, color: "var(--nf-mint)", lineHeight: 1 }}>
                      N$ {total.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button 
                  className="nf-btn nf-btn-primary w-full py-4 text-lg"
                  style={{ borderRadius: 12, height: 56 }}
                >
                  Complete donation
                </button>
                
                <div className="flex items-center justify-center gap-2 mt-6" style={{ color: "rgba(220,227,229,0.5)", fontSize: 12 }}>
                  <Lock size={14} />
                  <span>Secure, encrypted payment</span>
                </div>
              </div>
            </div>
            
            <div className="mt-8 p-5 rounded-xl text-sm" style={{ background: "rgba(220,227,229,0.03)", color: "rgba(220,227,229,0.6)", lineHeight: 1.6 }}>
              <strong style={{ color: "rgba(220,227,229,0.8)", display: "block", marginBottom: 8 }}>NamFund Guarantee</strong>
              In the rare event that something isn't right, we will work with you to understand what happened and offer a full refund if there has been misuse.
            </div>
          </div>
          
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
