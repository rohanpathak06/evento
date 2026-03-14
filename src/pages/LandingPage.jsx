import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES, TESTIMONIALS, FAQ_DATA, PRICING_PLANS } from '../data';

// ==========================================
// LANDING PAGE — All 13 Sections
// ==========================================

export default function LandingPage() {
    return (
        <div>
            <AnnouncementBanner />
            <HeroSection />
            <LogosStrip />
            <FeaturesBento />
            <HowItWorks />
            <ServiceCategories />
            <SellersBento />
            <TestimonialsSection />
            <PricingSection />
            <FAQSection />
            <FooterCTA />
        </div>
    );
}

/* ────────────────────────────────────────
   7.2 Announcement Banner
   ──────────────────────────────────────── */
function AnnouncementBanner() {
    const [dismissed, setDismissed] = useState(false);
    if (dismissed) return null;

    return (
        <div className="anim-slide-down" style={{ background: 'var(--amber-50)', padding: '10px 24px', textAlign: 'center', position: 'relative' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 500, color: '#92400E' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--amber)' }} />
                Evento now supports 12 new event categories
                <a href="#categories" style={{ color: '#92400E', fontWeight: 600, textDecoration: 'none', marginLeft: 4 }}>See what's new →</a>
            </span>
            <button onClick={() => setDismissed(true)} aria-label="Dismiss" style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', background: 'transparent', fontSize: 16, color: '#92400E', cursor: 'pointer', padding: 4 }}>×</button>
        </div>
    );
}

/* ────────────────────────────────────────
   7.3 Hero Section
   ──────────────────────────────────────── */
function HeroSection() {
    return (
        <section style={{ padding: '128px 0 96px', position: 'relative', overflow: 'hidden' }}>
            {/* Radial glow */}
            <div style={{ position: 'absolute', top: '-20%', right: '-10%', width: '70%', height: '120%', background: 'radial-gradient(circle, #EDF2FF 0%, transparent 70%)', opacity: 0.4, pointerEvents: 'none' }} />

            <div className="container" style={{ display: 'grid', gridTemplateColumns: '55% 45%', gap: 64, alignItems: 'center', position: 'relative' }}>
                {/* Left: Text */}
                <div>
                    <h1 className="display-1 anim-headline" style={{ color: 'var(--gray-900)', marginBottom: 24 }}>
                        The platform for<br />unforgettable events.
                    </h1>
                    <p className="body-large anim-subtext" style={{ color: 'var(--gray-500)', maxWidth: 480, marginBottom: 32 }}>
                        Event planning is chaotic because information is scattered everywhere. Evento puts it all in one organized, searchable platform.
                    </p>
                    <div className="anim-ctas" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                        <Link to="/browse" className="btn btn-primary btn-lg">Start planning for free</Link>
                        <Link to="/auth?tab=signup&role=seller" className="btn btn-secondary btn-lg">
                            Sell your services
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
                        </Link>
                    </div>
                    <div className="anim-ctas" style={{ display: 'flex', gap: 24, marginTop: 24 }}>
                        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--gray-400)' }}>4,200+ services listed</span>
                        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--gray-400)' }}>Trusted by 18,000 planners</span>
                    </div>
                </div>

                {/* Right: App Screenshot Mockup */}
                <div className="anim-screenshot" style={{ position: 'relative' }}>
                    <div style={{
                        borderRadius: 12, overflow: 'hidden', boxShadow: 'var(--shadow-3)',
                        background: 'var(--white)', border: '1px solid var(--gray-200)',
                        transform: 'perspective(1000px) rotateY(-2deg)',
                    }}>
                        {/* Browser chrome */}
                        <div style={{ background: 'var(--gray-50)', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1px solid var(--gray-200)' }}>
                            <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#EF4444' }} />
                            <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#F59E0B' }} />
                            <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#10B981' }} />
                            <div style={{ flex: 1, background: 'var(--white)', borderRadius: 6, padding: '6px 12px', marginLeft: 8, fontSize: 12, color: 'var(--gray-400)' }}>
                                evento.com/browse
                            </div>
                        </div>
                        {/* Mock app content */}
                        <div style={{ padding: 24, minHeight: 300, background: 'var(--gray-50)' }}>
                            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                                {['All', 'Venues', 'Catering', 'Photography'].map((cat, i) => (
                                    <span key={cat} style={{ padding: '6px 14px', borderRadius: 100, fontSize: 12, fontWeight: 500, background: i === 0 ? 'var(--indigo-600)' : 'var(--white)', color: i === 0 ? 'var(--white)' : 'var(--gray-700)', border: i === 0 ? 'none' : '1px solid var(--gray-200)' }}>{cat}</span>
                                ))}
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
                                {[
                                    { name: 'Royal Grand Banquet', price: '₹75,000', rating: '4.8' },
                                    { name: 'Flavours of India', price: '₹800/plate', rating: '4.9' },
                                    { name: 'Shutter Stories', price: '₹35,000', rating: '4.9' },
                                    { name: 'Ethereal Decor', price: '₹45,000', rating: '4.7' },
                                ].map(svc => (
                                    <div key={svc.name} style={{ background: 'var(--white)', borderRadius: 8, overflow: 'hidden', border: '1px solid var(--gray-200)' }}>
                                        <div style={{ height: 80, background: 'linear-gradient(135deg, var(--indigo-50), var(--gray-100))' }} />
                                        <div style={{ padding: 10 }}>
                                            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--gray-900)' }}>{svc.name}</div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                                                <span style={{ fontSize: 10, color: 'var(--gray-400)' }}>⭐ {svc.rating}</span>
                                                <span style={{ fontSize: 10, fontWeight: 600, color: 'var(--indigo-600)' }}>{svc.price}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 768px) {
          section:first-of-type .container {
            grid-template-columns: 1fr !important;
          }
          section:first-of-type { padding: 80px 0 64px !important; }
        }
      `}</style>
        </section>
    );
}

/* ────────────────────────────────────────
   7.4 Social Proof Logos Strip
   ──────────────────────────────────────── */
function LogosStrip() {
    const logos = ['Accenture', 'Infosys', 'Zomato', 'Myntra', 'PhonePe', 'Razorpay', 'Swiggy', 'Flipkart'];
    return (
        <section className="fade-in" style={{ background: 'var(--gray-50)', padding: '32px 0', overflow: 'hidden' }}>
            <p style={{ textAlign: 'center', fontSize: 14, fontWeight: 500, color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 24 }}>
                Trusted by planners at top companies
            </p>
            <div style={{ overflow: 'hidden', height: 40 }}>
                <div className="logo-ticker">
                    {[...logos, ...logos].map((name, i) => (
                        <span key={i} style={{ fontSize: 18, fontWeight: 700, color: 'var(--gray-900)', opacity: 0.12, whiteSpace: 'nowrap', letterSpacing: '-0.02em' }}>
                            {name}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ────────────────────────────────────────
   7.5 Features Bento Grid
   ──────────────────────────────────────── */
function FeaturesBento() {
    return (
        <section id="features" className="section-lg fade-in">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: 64 }}>
                    <p className="overline" style={{ marginBottom: 12 }}>THE TOOLS FOR ALL YOUR NEEDS</p>
                    <h2 className="heading-1" style={{ maxWidth: 560, margin: '0 auto' }}>Everything you need to plan an unforgettable event.</h2>
                </div>

                <div className="bento-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: 'auto auto', gridTemplateAreas: '"discover discover booking" "reviews dashboard dashboard"' }}>
                    {/* Cell A: Discover Services */}
                    <div className="bento-cell accent-indigo fade-in-child" style={{ gridArea: 'discover' }}>
                        <h3 className="heading-3" style={{ marginBottom: 8 }}>Discover Services</h3>
                        <p style={{ fontSize: 14, color: 'var(--gray-500)', marginBottom: 20 }}>Browse thousands of verified vendors across 12+ categories with smart filters.</p>
                        {/* Mini UI mockup */}
                        <div style={{ background: 'var(--gray-50)', borderRadius: 8, padding: 16 }}>
                            <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
                                {['Venues', 'Catering', 'Music'].map((c, i) => (
                                    <span key={c} style={{ padding: '4px 12px', borderRadius: 100, fontSize: 11, background: i === 0 ? 'var(--indigo-600)' : 'var(--white)', color: i === 0 ? 'white' : 'var(--gray-500)', border: '1px solid var(--gray-200)' }}>{c}</span>
                                ))}
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                                {[1, 2].map(i => (
                                    <div key={i} style={{ background: 'var(--white)', borderRadius: 6, padding: 10, border: '1px solid var(--gray-200)' }}>
                                        <div style={{ height: 40, background: 'var(--indigo-50)', borderRadius: 4, marginBottom: 8 }} />
                                        <div style={{ height: 8, background: 'var(--gray-200)', borderRadius: 4, width: '70%', marginBottom: 4 }} />
                                        <div style={{ height: 6, background: 'var(--gray-100)', borderRadius: 4, width: '50%' }} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Cell B: Instant Booking */}
                    <div className="bento-cell accent-green fade-in-child" style={{ gridArea: 'booking' }}>
                        <h3 className="heading-3" style={{ marginBottom: 8 }}>Instant Booking</h3>
                        <p style={{ fontSize: 14, color: 'var(--gray-500)', marginBottom: 20 }}>Book services instantly with transparent pricing and secure checkout.</p>
                        <div style={{ background: 'var(--gray-50)', borderRadius: 8, padding: 16, textAlign: 'center' }}>
                            <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#D1FAE5', margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>✓</div>
                            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-900)' }}>Booking Confirmed</div>
                            <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 4 }}>EVT-284759</div>
                            <div style={{ marginTop: 12, padding: '8px 16px', background: 'var(--success)', color: 'white', borderRadius: 6, fontSize: 12, fontWeight: 500, display: 'inline-block' }}>View Details</div>
                        </div>
                    </div>

                    {/* Cell C: Review & Trust */}
                    <div className="bento-cell accent-amber fade-in-child" style={{ gridArea: 'reviews' }}>
                        <h3 className="heading-3" style={{ marginBottom: 8 }}>Review & Trust</h3>
                        <p style={{ fontSize: 14, color: 'var(--gray-500)', marginBottom: 20 }}>Verified reviews from real customers help you choose with confidence.</p>
                        <div style={{ background: 'var(--gray-50)', borderRadius: 8, padding: 16 }}>
                            {[5, 4, 5].map((stars, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: i < 2 ? 8 : 0 }}>
                                    <div style={{ display: 'flex', gap: 2 }}>{Array(5).fill(0).map((_, j) => <span key={j} style={{ color: j < stars ? '#FBBF24' : '#E5E7EB', fontSize: 12 }}>★</span>)}</div>
                                    <div style={{ height: 6, flex: 1, background: 'var(--gray-200)', borderRadius: 4 }}><div style={{ height: '100%', width: `${60 + i * 15}%`, background: 'var(--amber)', borderRadius: 4 }} /></div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Cell D: Event Dashboard */}
                    <div className="bento-cell accent-purple fade-in-child" style={{ gridArea: 'dashboard' }}>
                        <h3 className="heading-3" style={{ marginBottom: 8 }}>Event Dashboard</h3>
                        <p style={{ fontSize: 14, color: 'var(--gray-500)', marginBottom: 20 }}>Track all your bookings, vendors, and timelines in one place.</p>
                        <div style={{ background: 'var(--gray-50)', borderRadius: 8, padding: 16 }}>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginBottom: 12 }}>
                                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                                    <div key={i} style={{ textAlign: 'center', fontSize: 10, color: 'var(--gray-400)', fontWeight: 500 }}>{d}</div>
                                ))}
                                {Array(28).fill(0).map((_, i) => (
                                    <div key={i} style={{ textAlign: 'center', fontSize: 10, padding: 4, borderRadius: 4, background: [6, 14, 15].includes(i) ? 'var(--indigo-600)' : 'transparent', color: [6, 14, 15].includes(i) ? 'white' : 'var(--gray-500)' }}>{i + 1}</div>
                                ))}
                            </div>
                            <div style={{ display: 'flex', gap: 8 }}>
                                {['Wedding Reception', 'Photographer'].map(item => (
                                    <span key={item} style={{ fontSize: 10, padding: '4px 8px', background: 'var(--indigo-50)', color: 'var(--indigo-600)', borderRadius: 4, fontWeight: 500 }}>{item}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 768px) {
          .bento-grid {
            grid-template-columns: 1fr !important;
            grid-template-areas: "discover" "booking" "reviews" "dashboard" !important;
          }
        }
      `}</style>
        </section>
    );
}

/* ────────────────────────────────────────
   7.6 How It Works
   ──────────────────────────────────────── */
function HowItWorks() {
    const steps = [
        { num: '01', icon: '🔍', title: 'Browse', desc: 'Search by event type, location, or service category. Compare vendors, read reviews, and shortlist your favorites.' },
        { num: '02', icon: '📋', title: 'Book', desc: 'Select a package, confirm details, and pay securely through our escrow-protected checkout.' },
        { num: '03', icon: '🎉', title: 'Celebrate', desc: 'Your vendors are confirmed and coordinated. Sit back, relax, and enjoy your event.' },
    ];

    return (
        <section id="how-it-works" className="section-lg section-gray fade-in">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: 64 }}>
                    <p className="overline" style={{ marginBottom: 12 }}>SIMPLE & SEAMLESS</p>
                    <h2 className="heading-1">How Evento works</h2>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 48, position: 'relative' }}>
                    {/* Connecting line */}
                    <div style={{ position: 'absolute', top: 60, left: '20%', right: '20%', height: 2, background: 'var(--gray-200)', borderStyle: 'dashed', zIndex: 0 }} />

                    {steps.map((step, i) => (
                        <div key={step.num} className="fade-in-child" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                            <div style={{ position: 'relative', margin: '0 auto 24px', width: 120, height: 120 }}>
                                <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80, fontWeight: 800, color: 'var(--gray-200)', lineHeight: 1, opacity: 0.5 }}>{step.num}</span>
                                <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>{step.icon}</span>
                            </div>
                            <h3 className="heading-3" style={{ marginBottom: 8 }}>{step.title}</h3>
                            <p style={{ fontSize: 14, color: 'var(--gray-500)', maxWidth: 280, margin: '0 auto' }}>{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        @media (max-width: 768px) {
          #how-it-works .container > div:last-child {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          #how-it-works .container > div:last-child > div::before {
            display: none;
          }
        }
      `}</style>
        </section>
    );
}

/* ────────────────────────────────────────
   7.7 Service Categories
   ──────────────────────────────────────── */
function ServiceCategories() {
    return (
        <section id="categories" className="section-lg fade-in">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: 48 }}>
                    <h2 className="heading-1">Find any service for any event</h2>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
                    {CATEGORIES.map(cat => (
                        <Link to={`/browse?category=${cat.id}`} key={cat.id} className="fade-in-child" style={{ textDecoration: 'none' }}>
                            <div style={{
                                background: 'var(--white)', border: '1px solid var(--gray-200)', borderRadius: 12, padding: 24,
                                textAlign: 'center', transition: 'all 200ms ease', cursor: 'pointer',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--indigo-600)'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-2)'; }}
                                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--gray-200)'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
                            >
                                <span style={{ fontSize: 36, display: 'block', marginBottom: 12, transition: 'transform 200ms ease' }}>{cat.emoji}</span>
                                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--gray-900)', marginBottom: 4 }}>{cat.name}</div>
                                <div style={{ fontSize: 13, color: 'var(--gray-400)' }}>{cat.count} services</div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            <style>{`
        @media (max-width: 1024px) {
          #categories .container > div:last-child { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 640px) {
          #categories .container > div:last-child { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
        </section>
    );
}

/* ────────────────────────────────────────
   7.8 For Sellers Bento
   ──────────────────────────────────────── */
function SellersBento() {
    const cells = [
        { title: 'Instant Visibility', desc: 'Get discovered by thousands of event planners searching for services like yours.', icon: '👁️', accent: 'accent-indigo' },
        { title: 'Booking Management', desc: 'Manage all your bookings, confirmations, and client communications in one dashboard.', icon: '📅', accent: 'accent-green' },
        { title: 'Secure Payments', desc: 'Receive payments directly to your bank account with our secure escrow system.', icon: '🔒', accent: 'accent-amber' },
        { title: 'Growth Analytics', desc: 'Track your views, bookings, revenue, and customer satisfaction in real-time.', icon: '📈', accent: 'accent-purple' },
    ];

    return (
        <section id="for-sellers" className="section-lg section-gray fade-in">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: 48 }}>
                    <p className="overline" style={{ marginBottom: 12 }}>FOR SERVICE PROVIDERS</p>
                    <h2 className="heading-1" style={{ marginBottom: 16 }}>Grow your event services business.</h2>
                    <p className="body-large" style={{ color: 'var(--gray-500)', maxWidth: 520, margin: '0 auto' }}>
                        Join 3,000+ vendors who use Evento to find clients, manage bookings, and get paid faster.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }}>
                    {cells.map(cell => (
                        <div key={cell.title} className={`bento-cell ${cell.accent} fade-in-child`}>
                            <span style={{ fontSize: 32, display: 'block', marginBottom: 16 }}>{cell.icon}</span>
                            <h3 className="heading-3" style={{ marginBottom: 8 }}>{cell.title}</h3>
                            <p style={{ fontSize: 14, color: 'var(--gray-500)' }}>{cell.desc}</p>
                        </div>
                    ))}
                </div>

                <div style={{ textAlign: 'center', marginTop: 48 }}>
                    <Link to="/auth?tab=signup&role=seller" className="btn btn-amber btn-lg">
                        List your services →
                    </Link>
                </div>
            </div>
        </section>
    );
}

/* ────────────────────────────────────────
   7.9 Testimonials
   ──────────────────────────────────────── */
function TestimonialsSection() {
    const stats = [
        { value: '18,000+', label: 'Event planners' },
        { value: '4,200+', label: 'Verified services' },
        { value: '99%', label: 'Satisfaction rate' },
    ];

    return (
        <section className="section-lg fade-in">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: 64 }}>
                    <p className="overline" style={{ marginBottom: 12 }}>LOVED BY THOUSANDS</p>
                    <h2 className="heading-1" style={{ marginBottom: 48 }}>What our users say</h2>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 48, marginBottom: 64 }}>
                        {stats.map(s => (
                            <div key={s.label} className="stat-card fade-in-child">
                                <div className="stat-value" style={{ color: 'var(--indigo-600)' }}>{s.value}</div>
                                <div className="stat-label">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
                    {TESTIMONIALS.map(t => (
                        <div key={t.id} className="card fade-in-child" style={{ padding: 32, position: 'relative' }}>
                            <span style={{ position: 'absolute', top: 16, left: 24, fontSize: 64, color: 'var(--indigo-50)', fontFamily: 'Georgia, serif', lineHeight: 1 }}>"</span>
                            <p style={{ fontSize: 16, color: 'var(--gray-700)', lineHeight: 1.7, marginBottom: 24, position: 'relative', zIndex: 1 }}>
                                {t.text}
                            </p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--indigo-50)', color: 'var(--indigo-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 600 }}>
                                    {t.avatar}
                                </div>
                                <div>
                                    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--gray-900)' }}>{t.name}</div>
                                    <div style={{ fontSize: 13, color: 'var(--gray-400)' }}>{t.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        @media (max-width: 768px) {
          .stat-card + .stat-card { margin-top: 0; }
        }
      `}</style>
        </section>
    );
}

/* ────────────────────────────────────────
   7.10 Pricing
   ──────────────────────────────────────── */
function PricingSection() {
    const [annual, setAnnual] = useState(false);

    return (
        <section id="pricing" className="section-lg section-gray fade-in">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: 48 }}>
                    <p className="overline" style={{ marginBottom: 12 }}>PRICING</p>
                    <h2 className="heading-1" style={{ marginBottom: 24 }}>Simple, transparent pricing</h2>

                    <div className="toggle-group">
                        <button className={`toggle-btn ${!annual ? 'active' : ''}`} onClick={() => setAnnual(false)}>Monthly</button>
                        <button className={`toggle-btn ${annual ? 'active' : ''}`} onClick={() => setAnnual(true)}>
                            Annual
                            {annual && <span className="badge badge-success" style={{ marginLeft: 8, fontSize: 10 }}>2 months free</span>}
                        </button>
                    </div>
                </div>

                <div className="pricing-grid">
                    {PRICING_PLANS.map(plan => {
                        const price = annual ? plan.price.annual : plan.price.monthly;
                        return (
                            <div key={plan.name} className={`pricing-card fade-in-child ${plan.highlighted ? 'highlighted' : ''}`}>
                                {plan.highlighted && <span className="pricing-popular-badge">Most Popular</span>}
                                <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--gray-900)' }}>{plan.name}</h3>
                                <p style={{ fontSize: 13, color: 'var(--gray-400)', marginTop: 4 }}>{plan.description}</p>
                                <div className="pricing-price">
                                    {price === null ? 'Custom' : price === 0 ? '$0' : `$${price}`}
                                    {price !== null && price > 0 && <span>/mo</span>}
                                </div>
                                <ul className="pricing-features">
                                    {plan.features.map(f => (
                                        <li key={f.name}>
                                            {f.included ? (
                                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8l3 3 7-7" stroke="var(--success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                            ) : (
                                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 8h8" stroke="var(--gray-300)" strokeWidth="2" strokeLinecap="round" /></svg>
                                            )}
                                            <span style={{ color: f.included ? 'var(--gray-700)' : 'var(--gray-400)' }}>{f.name}</span>
                                        </li>
                                    ))}
                                </ul>
                                <button className={`btn ${plan.highlighted ? 'btn-primary' : 'btn-secondary'}`} style={{ width: '100%' }}>
                                    {plan.cta}
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

/* ────────────────────────────────────────
   7.11 FAQ
   ──────────────────────────────────────── */
function FAQSection() {
    const [openIndex, setOpenIndex] = useState(null);

    return (
        <section className="section-lg fade-in">
            <div className="container" style={{ maxWidth: 720 }}>
                <div style={{ textAlign: 'center', marginBottom: 48 }}>
                    <p className="overline" style={{ marginBottom: 12 }}>FAQ</p>
                    <h2 className="heading-1">Frequently asked questions</h2>
                </div>

                <div>
                    {FAQ_DATA.map((faq, i) => (
                        <div key={i} className={`accordion-item ${openIndex === i ? 'open' : ''}`}>
                            <button className="accordion-header" onClick={() => setOpenIndex(openIndex === i ? null : i)}>
                                <span>{faq.q}</span>
                                <svg className="accordion-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 7.5L10 12.5L15 7.5" />
                                </svg>
                            </button>
                            <div className="accordion-content" style={{ maxHeight: openIndex === i ? 200 : 0 }}>
                                <div className="accordion-content-inner">{faq.a}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ────────────────────────────────────────
   7.12 Footer CTA
   ──────────────────────────────────────── */
function FooterCTA() {
    return (
        <section className="section-dark fade-in" style={{ padding: '96px 0', position: 'relative', overflow: 'hidden' }}>
            {/* Radial glow */}
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '60%', height: '100%', background: 'radial-gradient(circle, rgba(59,91,219,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

            <div className="container" style={{ textAlign: 'center', position: 'relative' }}>
                <h2 className="display-2" style={{ color: 'var(--white)', marginBottom: 16 }}>
                    Your next event starts here.
                </h2>
                <p style={{ fontSize: 18, color: 'var(--gray-400)', marginBottom: 32, maxWidth: 480, margin: '0 auto 32px' }}>
                    From intimate dinners to stadium events — Evento has every service you need.
                </p>
                <Link to="/browse" className="btn btn-primary btn-lg">
                    Start planning for free
                </Link>
            </div>
        </section>
    );
}
