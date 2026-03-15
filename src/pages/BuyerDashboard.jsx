import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DEMO_BOOKINGS, SERVICES, formatPrice } from '../data';

export default function BuyerDashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('bookings');

    if (!user) {
        navigate('/auth');
        return null;
    }

    const tabs = [
        { id: 'bookings', label: 'My Bookings', icon: '📋' },
        { id: 'favorites', label: 'Favorites', icon: '❤️' },
        { id: 'profile', label: 'Profile', icon: '👤' },
    ];

    const favoriteServices = SERVICES.filter(s => user.favorites?.includes(s.id));

    return (
        <div style={{ minHeight: 'calc(100vh - 64px)' }}>
            <div className="dashboard-layout">
                {/* Sidebar */}
                <aside className="dashboard-sidebar">
                    <div style={{ padding: '0 24px', marginBottom: 32 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
                            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--indigo-50)', color: 'var(--indigo-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 14 }}>
                                {user.avatar}
                            </div>
                            <div>
                                <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--gray-900)' }}>{user.name}</div>
                                <div style={{ fontSize: 12, color: 'var(--gray-400)' }}>{user.email}</div>
                            </div>
                        </div>
                    </div>
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            className={`dashboard-sidebar-link ${activeTab === tab.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                            style={{ width: '100%', border: 'none', cursor: 'pointer', textAlign: 'left' }}
                        >
                            <span>{tab.icon}</span>
                            <span>{tab.label}</span>
                        </button>
                    ))}
                </aside>

                {/* Main Content */}
                <div className="dashboard-main">
                    {/* Mobile Nav */}
                    <div className="tabs" style={{ display: 'none' }}>
                        {tabs.map(tab => (
                            <button key={tab.id} className={`tab ${activeTab === tab.id ? 'active' : ''}`} onClick={() => setActiveTab(tab.id)}>
                                {tab.icon} {tab.label}
                            </button>
                        ))}
                    </div>

                    {activeTab === 'bookings' && <BookingsTab />}
                    {activeTab === 'favorites' && <FavoritesTab favorites={favoriteServices} />}
                    {activeTab === 'profile' && <ProfileTab user={user} />}
                </div>
            </div>

            <style>{`
        @media (max-width: 768px) {
          .dashboard-main .tabs { display: flex !important; }
        }
      `}</style>
        </div>
    );
}

function BookingsTab() {
    const statusColor = { confirmed: 'var(--success)', pending: 'var(--warning)', cancelled: 'var(--error)' };
    const sessionBookings = JSON.parse(sessionStorage.getItem('evento_session_bookings') || '[]');
    const allBookings = [...sessionBookings, ...DEMO_BOOKINGS];

    return (
        <div>
            <h2 className="heading-2" style={{ marginBottom: 24 }}>My Bookings</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {allBookings.map(bkg => (
                    <div key={bkg.id} className="card" style={{ padding: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                        <div style={{ flex: 1, minWidth: 200 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                                <span style={{ fontWeight: 600, color: 'var(--gray-900)' }}>{bkg.serviceName}</span>
                                <span className="badge" style={{ background: statusColor[bkg.status] + '20', color: statusColor[bkg.status], fontSize: 11 }}>
                                    {bkg.status}
                                </span>
                            </div>
                            <div style={{ fontSize: 13, color: 'var(--gray-500)' }}>
                                {bkg.sellerName} · {bkg.packageName}
                            </div>
                            <div style={{ fontSize: 13, color: 'var(--gray-400)', marginTop: 4 }}>
                                📅 {new Date(bkg.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })} · {bkg.eventType}
                            </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontWeight: 700, fontSize: 18, color: 'var(--indigo-600)' }}>{formatPrice(bkg.amount)}</div>
                            <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 2 }}>#{bkg.confirmationNumber}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function FavoritesTab({ favorites }) {
    if (favorites.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-state-icon">❤️</div>
                <div className="empty-state-title">No favorites yet</div>
                <div className="empty-state-desc">Save services you love to quickly find them later.</div>
                <Link to="/browse" className="btn btn-primary">Browse services</Link>
            </div>
        );
    }

    return (
        <div>
            <h2 className="heading-2" style={{ marginBottom: 24 }}>Favorites</h2>
            <div className="services-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                {favorites.map(svc => (
                    <Link key={svc.id} to={`/service/${svc.id}`} style={{ textDecoration: 'none' }}>
                        <div className="service-card">
                            <div className="service-card-img">
                                <img src={svc.images[0]} alt={svc.name} loading="lazy" />
                            </div>
                            <div className="service-card-content">
                                <div className="service-card-name">{svc.name}</div>
                                <div className="service-card-seller">{svc.sellerName}</div>
                                <div className="service-card-footer">
                                    <div className="service-card-rating">⭐ {svc.rating} ({svc.reviewCount})</div>
                                    <div className="service-card-price">from {formatPrice(svc.priceFrom, svc.currency)}</div>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

function ProfileTab({ user }) {
    return (
        <div>
            <h2 className="heading-2" style={{ marginBottom: 24 }}>Profile Settings</h2>
            <div className="card" style={{ padding: 32, maxWidth: 560 }}>
                <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input className="form-input" defaultValue={user.name} />
                </div>
                <div className="form-group">
                    <label className="form-label">Email</label>
                    <input className="form-input" defaultValue={user.email} type="email" />
                </div>
                <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input className="form-input" defaultValue={user.phone} placeholder="+91 00000 00000" />
                </div>
                <div className="form-group">
                    <label className="form-label">Location</label>
                    <input className="form-input" defaultValue={user.location} placeholder="City, Country" />
                </div>
                <button className="btn btn-primary">Save changes</button>
            </div>
        </div>
    );
}
