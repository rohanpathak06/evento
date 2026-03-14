import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getServiceById, getServiceReviews, formatPrice, CATEGORIES } from '../data';
import { useAuth } from '../context/AuthContext';

export default function ServiceDetailPage() {
    const { id } = useParams();
    const service = getServiceById(id);
    const reviews = getServiceReviews(id);
    const { user } = useAuth();
    const navigate = useNavigate();
    const [mainImage, setMainImage] = useState(0);
    const [selectedPkg, setSelectedPkg] = useState(null);

    if (!service) {
        return (
            <div className="container" style={{ padding: '96px 0', textAlign: 'center' }}>
                <div className="empty-state">
                    <div className="empty-state-icon">😕</div>
                    <div className="empty-state-title">Service not found</div>
                    <div className="empty-state-desc">We couldn't find the service you're looking for.</div>
                    <Link to="/browse" className="btn btn-primary">Browse services</Link>
                </div>
            </div>
        );
    }

    const cat = CATEGORIES.find(c => c.id === service.category);

    const handleBookNow = (pkgId) => {
        if (!user) {
            navigate('/auth');
            return;
        }
        navigate(`/booking/${service.id}?package=${pkgId}`);
    };

    return (
        <div style={{ background: 'var(--gray-50)', minHeight: 'calc(100vh - 64px)', backgroundImage: 'var(--dot-grid-light)' }}>
            <div className="container" style={{ paddingTop: 32, paddingBottom: 80 }}>
                {/* Breadcrumb */}
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13, color: 'var(--gray-400)', marginBottom: 24 }}>
                    <Link to="/browse" style={{ color: 'var(--gray-400)', textDecoration: 'none' }}>Services</Link>
                    <span>›</span>
                    <span>{cat?.name}</span>
                    <span>›</span>
                    <span style={{ color: 'var(--gray-700)' }}>{service.name}</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 48, alignItems: 'start' }}>
                    {/* Left: Content */}
                    <div>
                        {/* Gallery */}
                        <div className="gallery-main">
                            <img src={service.images[mainImage]} alt={service.name} />
                        </div>
                        <div className="gallery-thumbs">
                            {service.images.map((img, i) => (
                                <div key={i} className={`gallery-thumb ${i === mainImage ? 'active' : ''}`} onClick={() => setMainImage(i)}>
                                    <img src={img} alt={`${service.name} ${i + 1}`} />
                                </div>
                            ))}
                        </div>

                        {/* Info */}
                        <div style={{ marginTop: 32 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                                {cat && <span className="badge badge-indigo">{cat.emoji} {cat.name}</span>}
                                <span className="badge badge-success">Available</span>
                            </div>
                            <h1 className="heading-1" style={{ marginBottom: 8 }}>{service.name}</h1>
                            <p style={{ fontSize: 15, color: 'var(--gray-500)', marginBottom: 16 }}>by {service.sellerName} · {service.location}</p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" strokeWidth="1"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                                    <span style={{ fontWeight: 600, color: 'var(--gray-900)' }}>{service.rating}</span>
                                    <span style={{ color: 'var(--gray-400)' }}>({service.reviewCount} reviews)</span>
                                </div>
                                <span style={{ color: 'var(--gray-200)' }}>|</span>
                                <span style={{ fontSize: 14, color: 'var(--gray-500)' }}>📍 {service.location}</span>
                            </div>

                            <h2 className="heading-3" style={{ marginBottom: 12 }}>About this service</h2>
                            <p style={{ color: 'var(--gray-500)', lineHeight: 1.7, marginBottom: 32 }}>{service.description}</p>

                            {/* Features */}
                            <h2 className="heading-3" style={{ marginBottom: 12 }}>What's included</h2>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 32 }}>
                                {service.features.map(f => (
                                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--gray-700)' }}>
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8l3 3 7-7" stroke="var(--success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        {f}
                                    </div>
                                ))}
                            </div>

                            {/* Packages */}
                            <h2 className="heading-3" style={{ marginBottom: 16 }}>Packages</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 48 }}>
                                {service.packages.map(pkg => (
                                    <div key={pkg.id}
                                        onClick={() => setSelectedPkg(pkg.id)}
                                        style={{
                                            padding: 20, borderRadius: 12, cursor: 'pointer', transition: 'all 200ms ease',
                                            border: `2px solid ${selectedPkg === pkg.id ? 'var(--indigo-600)' : 'var(--gray-200)'}`,
                                            background: selectedPkg === pkg.id ? 'var(--indigo-50)' : 'var(--white)',
                                        }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                                            <span style={{ fontWeight: 600, color: 'var(--gray-900)' }}>{pkg.name}</span>
                                            <span style={{ fontWeight: 700, fontSize: 18, color: 'var(--indigo-600)' }}>{formatPrice(pkg.price, service.currency)}</span>
                                        </div>
                                        <p style={{ fontSize: 13, color: 'var(--gray-500)' }}>{pkg.description}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Reviews */}
                            <h2 className="heading-3" style={{ marginBottom: 16 }}>Reviews ({reviews.length})</h2>
                            {reviews.length === 0 ? (
                                <p style={{ fontSize: 14, color: 'var(--gray-400)' }}>No reviews yet for this service.</p>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                    {reviews.map(rev => (
                                        <div key={rev.id} style={{ padding: 20, background: 'var(--white)', borderRadius: 12, border: '1px solid var(--gray-200)' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                                    <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--indigo-50)', color: 'var(--indigo-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600 }}>
                                                        {rev.userName.split(' ').map(n => n[0]).join('')}
                                                    </div>
                                                    <div>
                                                        <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--gray-900)' }}>{rev.userName}</div>
                                                        <div style={{ fontSize: 12, color: 'var(--gray-400)' }}>{new Date(rev.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}</div>
                                                    </div>
                                                </div>
                                                <div style={{ display: 'flex', gap: 2 }}>
                                                    {Array(5).fill(0).map((_, i) => (
                                                        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={i < rev.rating ? '#FBBF24' : '#E5E7EB'} stroke={i < rev.rating ? '#FBBF24' : '#E5E7EB'} strokeWidth="1"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                                                    ))}
                                                </div>
                                            </div>
                                            <p style={{ fontSize: 14, color: 'var(--gray-500)', lineHeight: 1.6 }}>{rev.text}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right: Booking Sidebar */}
                    <div style={{ position: 'sticky', top: 96 }}>
                        <div className="card" style={{ padding: 24 }}>
                            <div style={{ fontSize: 13, color: 'var(--gray-400)', marginBottom: 4 }}>Starting from</div>
                            <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--gray-900)', marginBottom: 4 }}>
                                {formatPrice(service.priceFrom, service.currency)}
                            </div>
                            <div style={{ fontSize: 13, color: 'var(--gray-400)', marginBottom: 24 }}>
                                {service.category === 'catering' ? 'per plate' : 'per event'}
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" strokeWidth="1"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                                <span style={{ fontWeight: 600, fontSize: 14 }}>{service.rating}</span>
                                <span style={{ fontSize: 13, color: 'var(--gray-400)' }}>({service.reviewCount} reviews)</span>
                            </div>

                            <button
                                onClick={() => handleBookNow(selectedPkg || service.packages[0].id)}
                                className="btn btn-primary btn-lg"
                                style={{ width: '100%', marginBottom: 12 }}
                            >
                                {selectedPkg ? 'Book selected package' : 'Book now'}
                            </button>
                            <button className="btn btn-secondary" style={{ width: '100%' }}>
                                💬 Contact seller
                            </button>

                            <div style={{ marginTop: 20, padding: '16px 0', borderTop: '1px solid var(--gray-200)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--indigo-50)', color: 'var(--indigo-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 600 }}>
                                        {service.sellerName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--gray-900)' }}>{service.sellerName}</div>
                                        <div style={{ fontSize: 12, color: 'var(--gray-400)' }}>{service.location}</div>
                                    </div>
                                </div>
                                <span className="badge badge-success" style={{ fontSize: 11 }}>✓ Verified Seller</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 1024px) {
          .container > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </div>
    );
}
