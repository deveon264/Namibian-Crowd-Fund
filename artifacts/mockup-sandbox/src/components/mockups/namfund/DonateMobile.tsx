import React, { useState } from "react";
import { ArrowLeft, Lock, CheckCircle2, Info } from "lucide-react";
import "./_group.css";
import { MobileHeader, MobileFooter } from "./_shared/MobileChrome";
import { CampaignProgress } from "./_shared/Brand";

export function DonateMobile() {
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
    setAmount(isNaN(parsed) ? 0 : parsed);
  };

  const tipAmount = Math.round((amount * tipPct) / 100);
  const total = amount + tipAmount;

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: 12,
    fontWeight: 500,
    color: "rgba(220,227,229,0.7)",
    marginBottom: 6,
  };

  return (
    <div
      className="namfund-root"
      style={{
        minHeight: "100vh",
        background: "var(--nf-ink)",
        width: "100%",
      }}
    >
      <MobileHeader />

      <main style={{ padding: "20px 16px 24px" }}>
        <a
          href="#"
          className="flex items-center gap-2"
          style={{
            color: "rgba(220,227,229,0.7)",
            textDecoration: "none",
            fontSize: 13,
            fontWeight: 500,
            marginBottom: 20,
          }}
        >
          <ArrowLeft size={14} />
          Back to campaign
        </a>

        <h1
          className="nf-display"
          style={{
            fontSize: 26,
            marginBottom: 16,
            color: "var(--nf-paper)",
          }}
        >
          Make a donation
        </h1>

        {/* Campaign Summary */}
        <div
          className="nf-card"
          style={{
            padding: 12,
            display: "flex",
            gap: 12,
            background: "rgba(20,62,78,0.3)",
            marginBottom: 24,
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&auto=format&fit=crop"
            alt="Students in classroom"
            style={{
              width: 72,
              height: 72,
              objectFit: "cover",
              borderRadius: 8,
              flexShrink: 0,
            }}
          />
          <div style={{ minWidth: 0, flex: 1 }}>
            <h3
              className="nf-display"
              style={{
                fontSize: 14,
                color: "var(--nf-paper)",
                marginBottom: 4,
                lineHeight: 1.3,
              }}
            >
              New Desks for Omulunga Primary
            </h3>
            <p
              style={{
                fontSize: 11,
                color: "rgba(220,227,229,0.7)",
              }}
            >
              By <strong>Hilma Nangolo</strong> · Ondangwa
            </p>
          </div>
        </div>

        {/* Section 1: Amount */}
        <section style={{ marginBottom: 24 }}>
          <h2
            className="nf-display"
            style={{
              fontSize: 17,
              marginBottom: 12,
              color: "var(--nf-paper)",
            }}
          >
            1. Choose an amount
          </h2>
          <div className="grid grid-cols-3" style={{ gap: 8, marginBottom: 12 }}>
            {amounts.map((val) => {
              const active = amount === val && !customAmount;
              return (
                <button
                  key={val}
                  onClick={() => handleAmountClick(val)}
                  style={{
                    background: active
                      ? "rgba(156,201,194,0.1)"
                      : "rgba(15,42,54,0.5)",
                    border: active
                      ? "1.5px solid var(--nf-mint)"
                      : "1px solid var(--nf-line)",
                    borderRadius: 10,
                    padding: "12px 0",
                    color: active ? "var(--nf-mint)" : "var(--nf-paper)",
                    fontSize: 15,
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                >
                  N$ {val}
                </button>
              );
            })}
          </div>
          <div style={{ position: "relative" }}>
            <span
              style={{
                position: "absolute",
                left: 14,
                top: "50%",
                transform: "translateY(-50%)",
                color: "rgba(220,227,229,0.5)",
                fontWeight: 500,
                fontSize: 14,
              }}
            >
              N$
            </span>
            <input
              type="text"
              placeholder="Custom amount"
              value={customAmount}
              onChange={handleCustomAmountChange}
              style={{ paddingLeft: 40, height: 48, fontSize: 15 }}
            />
          </div>
        </section>

        <div className="nf-divider" style={{ margin: "24px 0" }} />

        {/* Section 2: Tip */}
        <section style={{ marginBottom: 24 }}>
          <div
            className="flex items-center justify-between"
            style={{ marginBottom: 10 }}
          >
            <h2
              className="nf-display"
              style={{ fontSize: 17, color: "var(--nf-paper)" }}
            >
              2. Tip NamFund
            </h2>
            <div
              className="flex items-center gap-1"
              style={{ fontSize: 11, color: "rgba(220,227,229,0.5)" }}
            >
              <Info size={12} /> Optional
            </div>
          </div>
          <p
            style={{
              fontSize: 12,
              color: "rgba(220,227,229,0.7)",
              marginBottom: 14,
              lineHeight: 1.5,
            }}
          >
            NamFund has a 0% platform fee. Tips help us operate safely.
          </p>
          <div
            className="flex"
            style={{
              padding: 4,
              borderRadius: 12,
              background: "rgba(11,26,35,0.6)",
              border: "1px solid var(--nf-line)",
            }}
          >
            {tips.map((pct) => (
              <button
                key={pct}
                onClick={() => setTipPct(pct)}
                style={{
                  flex: 1,
                  padding: "10px 0",
                  borderRadius: 8,
                  background: tipPct === pct ? "var(--nf-teal)" : "transparent",
                  color:
                    tipPct === pct
                      ? "var(--nf-paper)"
                      : "rgba(220,227,229,0.6)",
                  fontWeight: tipPct === pct ? 600 : 500,
                  fontSize: 13,
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                }}
              >
                {pct}%
              </button>
            ))}
          </div>
        </section>

        <div className="nf-divider" style={{ margin: "24px 0" }} />

        {/* Section 3: Details */}
        <section style={{ marginBottom: 24 }}>
          <h2
            className="nf-display"
            style={{
              fontSize: 17,
              marginBottom: 14,
              color: "var(--nf-paper)",
            }}
          >
            3. Your details
          </h2>
          <div
            className="grid grid-cols-2"
            style={{ gap: 10, marginBottom: 12 }}
          >
            <div>
              <label style={labelStyle}>First name</label>
              <input type="text" placeholder="Tangeni" />
            </div>
            <div>
              <label style={labelStyle}>Last name</label>
              <input type="text" placeholder="Shilongo" />
            </div>
          </div>
          <div style={{ marginBottom: 12 }}>
            <label style={labelStyle}>Email</label>
            <input type="email" placeholder="tangeni@example.com" />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Message (optional)</label>
            <textarea placeholder="Write a message of support…" rows={3} />
          </div>
          <label
            className="flex items-center gap-3"
            style={{
              padding: 12,
              borderRadius: 12,
              background: "rgba(15,42,54,0.4)",
              border: "1px solid var(--nf-line)",
              cursor: "pointer",
            }}
          >
            <div
              className="flex items-center justify-center"
              style={{
                width: 18,
                height: 18,
                borderRadius: 4,
                border: isAnonymous
                  ? "1px solid var(--nf-mint)"
                  : "1px solid rgba(220,227,229,0.4)",
                background: isAnonymous ? "var(--nf-mint)" : "transparent",
                flexShrink: 0,
              }}
              onClick={() => setIsAnonymous(!isAnonymous)}
            >
              {isAnonymous && <CheckCircle2 size={12} color="var(--nf-ink)" />}
            </div>
            <div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "var(--nf-paper)",
                }}
              >
                Donate anonymously
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "rgba(220,227,229,0.6)",
                  marginTop: 2,
                  lineHeight: 1.4,
                }}
              >
                Your name will be hidden on the campaign page.
              </div>
            </div>
          </label>
        </section>

        <div className="nf-divider" style={{ margin: "24px 0" }} />

        {/* Section 4: Payment */}
        <section style={{ marginBottom: 24 }}>
          <h2
            className="nf-display"
            style={{
              fontSize: 17,
              marginBottom: 14,
              color: "var(--nf-paper)",
            }}
          >
            4. Payment method
          </h2>
          <div className="flex flex-col gap-2">
            {[
              { id: "card", label: "Credit / Debit Card", desc: "Visa, Mastercard" },
              { id: "fnb", label: "FNB eWallet", desc: "Pay with your mobile" },
              { id: "eft", label: "Bank EFT", desc: "Direct bank transfer" },
              { id: "standard", label: "Instant Money", desc: "Standard Bank voucher" },
            ].map((method) => {
              const active = paymentMethod === method.id;
              return (
                <div
                  key={method.id}
                  style={{
                    border: active
                      ? "1.5px solid var(--nf-mint)"
                      : "1px solid var(--nf-line)",
                    background: active
                      ? "rgba(20,62,78,0.3)"
                      : "rgba(11,26,35,0.6)",
                    borderRadius: 12,
                    overflow: "hidden",
                    transition: "all 0.2s ease",
                  }}
                >
                  <div
                    className="flex items-center gap-3"
                    style={{ padding: 12, cursor: "pointer" }}
                    onClick={() => setPaymentMethod(method.id)}
                  >
                    <div
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: "50%",
                        border: active
                          ? "5px solid var(--nf-mint)"
                          : "1.5px solid rgba(220,227,229,0.4)",
                        background: "transparent",
                        flexShrink: 0,
                      }}
                    />
                    <div>
                      <div
                        style={{
                          fontSize: 14,
                          fontWeight: 600,
                          color: "var(--nf-paper)",
                        }}
                      >
                        {method.label}
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: "rgba(220,227,229,0.6)",
                          marginTop: 2,
                        }}
                      >
                        {method.desc}
                      </div>
                    </div>
                  </div>
                  {method.id === "card" && active && (
                    <div
                      style={{
                        padding: 12,
                        paddingTop: 0,
                        borderTop: "1px solid var(--nf-line)",
                      }}
                    >
                      <div style={{ marginTop: 12 }}>
                        <label style={labelStyle}>Card number</label>
                        <input type="text" placeholder="0000 0000 0000 0000" />
                      </div>
                      <div
                        className="grid grid-cols-2"
                        style={{ gap: 10, marginTop: 10 }}
                      >
                        <div>
                          <label style={labelStyle}>Expiry</label>
                          <input type="text" placeholder="MM/YY" />
                        </div>
                        <div>
                          <label style={labelStyle}>CVC</label>
                          <input type="text" placeholder="123" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Summary */}
        <div className="nf-card" style={{ marginBottom: 16 }}>
          <div
            style={{
              padding: 16,
              borderBottom: "1px solid var(--nf-line)",
            }}
          >
            <h3
              className="nf-display"
              style={{
                fontSize: 16,
                color: "var(--nf-paper)",
                marginBottom: 14,
              }}
            >
              Donation summary
            </h3>
            <div
              className="flex justify-between items-center"
              style={{ marginBottom: 8 }}
            >
              <span style={{ fontSize: 13, color: "rgba(220,227,229,0.8)" }}>
                Your donation
              </span>
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--nf-paper)",
                }}
              >
                N$ {amount.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span style={{ fontSize: 13, color: "rgba(220,227,229,0.8)" }}>
                Tip ({tipPct}%)
              </span>
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--nf-paper)",
                }}
              >
                N$ {tipAmount.toFixed(2)}
              </span>
            </div>
          </div>
          <div style={{ padding: 16, background: "rgba(0,0,0,0.2)" }}>
            <div
              className="flex justify-between items-end"
              style={{ marginBottom: 14 }}
            >
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  color: "var(--nf-paper)",
                }}
              >
                Total due
              </span>
              <span
                className="nf-display"
                style={{
                  fontSize: 26,
                  color: "var(--nf-mint)",
                  lineHeight: 1,
                }}
              >
                N$ {total.toFixed(2)}
              </span>
            </div>
            <button
              className="nf-btn nf-btn-primary"
              style={{
                borderRadius: 12,
                height: 52,
                width: "100%",
                fontSize: 15,
              }}
            >
              Complete donation
            </button>
            <div
              className="flex items-center justify-center gap-2"
              style={{
                marginTop: 14,
                color: "rgba(220,227,229,0.5)",
                fontSize: 11,
              }}
            >
              <Lock size={12} />
              <span>Secure, encrypted payment</span>
            </div>
          </div>
        </div>

        {/* Mini progress for context */}
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(220,227,229,0.03)",
            marginBottom: 8,
          }}
        >
          <CampaignProgress raised={12450} goal={45000} donors={42} daysLeft={18} />
        </div>
      </main>

      <MobileFooter />
    </div>
  );
}
