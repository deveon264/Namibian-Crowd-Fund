import React, { useState } from "react";
import "./_group.css";
import { SiteHeader, SiteFooter } from "./_shared/Chrome";
import { CampaignProgress } from "./_shared/Brand";
import { MapPin, ArrowRight } from "lucide-react";

const CAMPAIGNS = [
  {
    id: 1,
    title: "Help little Tangeni beat leukemia",
    organizer: "Hilma Nangolo",
    location: "Windhoek",
    category: "Medical",
    urgent: true,
    raised: 125000,
    goal: 250000,
    donors: 342,
    daysLeft: 5,
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "New roof for Katutura Primary School",
    organizer: "Petrus Amukongo",
    location: "Katutura",
    category: "Education",
    urgent: false,
    raised: 45000,
    goal: 120000,
    donors: 89,
    daysLeft: 14,
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Rebuild Maria's Kapana Stall",
    organizer: "Maria Nakanyala",
    location: "Oshakati",
    category: "Small business",
    urgent: false,
    raised: 8500,
    goal: 15000,
    donors: 42,
    daysLeft: 21,
    image: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=800&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "In loving memory of Johannes Haufiku",
    organizer: "Selma Iileka",
    location: "Swakopmund",
    category: "Funeral",
    urgent: true,
    raised: 22000,
    goal: 30000,
    donors: 115,
    daysLeft: 3,
    image: "https://images.unsplash.com/photo-1517400508447-f8dd518b86db?w=800&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "Flood relief for Rundu families",
    organizer: "David Awarab",
    location: "Rundu",
    category: "Disaster relief",
    urgent: true,
    raised: 89000,
    goal: 200000,
    donors: 210,
    daysLeft: 10,
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&auto=format&fit=crop"
  },
  {
    id: 6,
    title: "Solar water pump for our village",
    organizer: "Tangeni Shilongo",
    location: "Keetmanshoop",
    category: "Community",
    urgent: false,
    raised: 15000,
    goal: 45000,
    donors: 38,
    daysLeft: 45,
    image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800&auto=format&fit=crop"
  },
  {
    id: 7,
    title: "Wheelchair needed for my grandfather",
    organizer: "Hilma Nangolo",
    location: "Walvis Bay",
    category: "Medical",
    urgent: false,
    raised: 3500,
    goal: 8000,
    donors: 12,
    daysLeft: 18,
    image: "https://images.unsplash.com/photo-1584067981508-3011c7504f21?w=800&auto=format&fit=crop"
  },
  {
    id: 8,
    title: "Kits for Otjiwarongo Youth Soccer Club",
    organizer: "Petrus Amukongo",
    location: "Otjiwarongo",
    category: "Sports & youth",
    urgent: false,
    raised: 12000,
    goal: 25000,
    donors: 45,
    daysLeft: 30,
    image: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?w=800&auto=format&fit=crop"
  },
  {
    id: 9,
    title: "University fees for Selma",
    organizer: "Selma Iileka",
    location: "Windhoek",
    category: "Education",
    urgent: false,
    raised: 18000,
    goal: 40000,
    donors: 65,
    daysLeft: 25,
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop"
  }
];

const CATEGORIES = ["All", "Medical", "Education", "Funeral", "Community", "Disaster relief", "Small business", "Faith"];

export function Browse() {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <div className="namfund-root" style={{ minHeight: "100vh", background: "var(--nf-ink)" }}>
      <SiteHeader active="Discover" />
      
      <main className="nf-grain" style={{ paddingBottom: 120 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 32px 0" }}>
          
          {/* Header */}
          <div className="mb-12">
            <h1 className="nf-display" style={{ fontSize: 48, marginBottom: 16 }}>Discover campaigns</h1>
            <p style={{ fontSize: 18, color: "rgba(220,227,229,0.7)", maxWidth: 600, lineHeight: 1.5 }}>
              Browse verified campaigns from across Namibia. Your support can change a life today.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: "8px 16px",
                    borderRadius: 999,
                    fontSize: 14,
                    fontWeight: activeCategory === cat ? 600 : 500,
                    background: activeCategory === cat ? "var(--nf-mint)" : "transparent",
                    color: activeCategory === cat ? "var(--nf-ink)" : "var(--nf-paper)",
                    border: activeCategory === cat ? "1px solid var(--nf-mint)" : "1px solid var(--nf-line-strong)",
                    cursor: "pointer",
                    transition: "all 0.2s ease"
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
            
            <div className="flex gap-4">
              <select style={{ width: 180 }}>
                <option value="all">All locations</option>
                <option value="windhoek">Windhoek</option>
                <option value="walvis">Walvis Bay</option>
                <option value="swakopmund">Swakopmund</option>
                <option value="oshakati">Oshakati</option>
                <option value="rundu">Rundu</option>
                <option value="katutura">Katutura</option>
                <option value="otjiwarongo">Otjiwarongo</option>
                <option value="keetmanshoop">Keetmanshoop</option>
              </select>
              <select style={{ width: 180 }}>
                <option value="urgent">Most urgent</option>
                <option value="newest">Newest</option>
                <option value="closest">Closest to goal</option>
              </select>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CAMPAIGNS.map(campaign => (
              <div key={campaign.id} className="nf-card flex flex-col overflow-hidden group">
                <div className="relative h-56 overflow-hidden">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url(${campaign.image})` }}
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(11,26,35,0.4) 0%, transparent 40%)" }} />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {campaign.urgent && (
                      <span className="nf-chip" style={{ background: "rgba(220, 38, 38, 0.2)", color: "#fca5a5", borderColor: "rgba(220, 38, 38, 0.3)" }}>
                        Urgent
                      </span>
                    )}
                    <span className="nf-chip" style={{ background: "rgba(11, 26, 35, 0.6)", color: "var(--nf-paper)", borderColor: "var(--nf-line-strong)", backdropFilter: "blur(4px)" }}>
                      {campaign.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="nf-display" style={{ fontSize: 22, lineHeight: 1.3, marginBottom: 12 }}>
                    {campaign.title}
                  </h3>
                  
                  <div className="flex items-center gap-2 mb-6" style={{ fontSize: 13, color: "rgba(220,227,229,0.6)" }}>
                    <span>By {campaign.organizer}</span>
                    <span style={{ width: 3, height: 3, borderRadius: "50%", background: "rgba(220,227,229,0.3)" }} />
                    <div className="flex items-center gap-1">
                      <MapPin size={12} />
                      <span>{campaign.location}</span>
                    </div>
                  </div>
                  
                  <div className="mt-auto">
                    <CampaignProgress 
                      raised={campaign.raised} 
                      goal={campaign.goal} 
                      donors={campaign.donors} 
                      daysLeft={campaign.daysLeft} 
                    />
                    
                    <button 
                      className="nf-btn w-full mt-6 flex justify-between items-center" 
                      style={{ 
                        background: "rgba(220,227,229,0.04)", 
                        border: "1px solid var(--nf-line-strong)",
                        color: "var(--nf-paper)"
                      }}
                    >
                      <span>Donate now</span>
                      <ArrowRight size={16} style={{ color: "var(--nf-mint)" }} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-16">
            <div className="flex items-center gap-2">
              <button className="nf-btn nf-btn-ghost" style={{ padding: "8px 16px" }} disabled>Previous</button>
              <button className="nf-btn" style={{ padding: "8px 16px", background: "var(--nf-mint)", color: "var(--nf-ink)", borderRadius: 8 }}>1</button>
              <button className="nf-btn nf-btn-ghost" style={{ padding: "8px 16px" }}>2</button>
              <button className="nf-btn nf-btn-ghost" style={{ padding: "8px 16px" }}>3</button>
              <button className="nf-btn nf-btn-ghost" style={{ padding: "8px 16px" }}>Next</button>
            </div>
          </div>

        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
