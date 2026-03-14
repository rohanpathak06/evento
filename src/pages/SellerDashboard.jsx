import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { SELLER_BOOKINGS, SERVICES, formatPrice } from '../data';

export default function SellerDashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('listings');

    if (!user) { navigate('/auth'); return null; }

    const sellerServices = SERVICES.filter(s => s.sellerId === user.id);

    const tabs = [
        { id: 'listings', label: 'My Listings', icon: '📦' },
        { id: 'bookings', label: 'Booking Requests', icon: '📋' },
        { id: 'earnings', label: 'Earnings', icon: '💰' },
        { id: 'profile', label: 'Profile', icon: '👤' },
    ];

    const totalEarnings = SELLER_BOOKINGS.filter(b => b.status === 'confirmed').reduce((sum, b) => sum + b.amount, 0);
    const pendingEarnings = SELLER_BOOKINGS.filter(b => b.status === 'pending').reduce((sum, b) => sum + b.amount, 0);

    return (
        <div style={{ minHeight: 'calc(100vh - 64px)' }}>
            <div className="dashboard-layout">
                <aside className="dashboard-sidebar">
                    <div style={{ padding: '0 24px', marginBottom: 32 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
                            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--amber-50)', color: 'var(--amber)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 14 }}>
                                {user.avatar}
                            </div>
                            <div>
                                <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--gray-900)' }}>{user.name}</div>
                                <span className="badge badge-amber" style={{ fontSize: 10, marginTop: 2 }}>Seller</span>
                            </div>
                        </div>
                    </div>
                    {tabs.map(tab => (
                        <button key={tab.id} className={`dashboard-sidebar-link ${activeTab === tab.id ? 'active' : ''}`} onClick={() => setActiveTab(tab.id)} style={{ width: '100%', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
                            <span>{tab.icon}</span><span>{tab.label}</span>
                        </button>
                    ))}
                    <div style={{ padding: '24px' }}>
                        <Link to="/seller/add-service" className="btn btn-amber" style={{ width: '100%', fontSize: 13 }}>+ Add New Service</Link>
                    </div>
                </aside>

                <div className="dashboard-main">
                    {activeTab === 'listings' && (
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                                <h2 className="heading-2">My Listings</h2>
                                <Link to="/seller/add-service" className="btn btn-amber">+ Add New Service</Link>
                            </div>

                            {sellerServices.length === 0 ? (
                                <div className="empty-state">
                                    <div className="empty-state-icon">📦</div>
                                    <div className="empty-state-title">No listings yet</div>
                                    <div className="empty-state-desc">Start by adding your first service to reach thousands of event planners.</div>
                                    <Link to="/seller/add-service" className="btn btn-amber">Add your first service</Link>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                    {sellerServices.map(svc => (
                                        <div key={svc.id} className="card" style={{ padding: 20, display: 'flex', gap: 16, alignItems: 'center' }}>
                                            <img src={svc.images[0]} alt={svc.name} style={{ width: 120, height: 80, borderRadius: 8, objectFit: 'cover' }} />
                                            <div style={{ flex: 1 }}>
                                                <div style={{ fontWeight: 600, color: 'var(--gray-900)', marginBottom: 4 }}>{svc.name}</div>
                                                <div style={{ fontSize: 13, color: 'var(--gray-500)' }}>{svc.location} · ⭐ {svc.rating} ({svc.reviewCount} reviews)</div>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <div style={{ fontWeight: 600, color: 'var(--indigo-600)' }}>from {formatPrice(svc.priceFrom, svc.currency)}</div>
                                                <span className="badge badge-success" style={{ marginTop: 4, fontSize: 11 }}>Active</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'bookings' && (
                        <div>
                            <h2 className="heading-2" style={{ marginBottom: 24 }}>Booking Requests</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                {SELLER_BOOKINGS.map(bkg => (
                                    <div key={bkg.id} className="card" style={{ padding: 24 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', flexWrap: 'wrap', gap: 16 }}>
                                            <div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                                                    <span style={{ fontWeight: 600, color: 'var(--gray-900)' }}>{bkg.serviceName}</span>
                                                    <span className="badge" style={{ background: bkg.status === 'confirmed' ? '#D1FAE520' : '#FEF3C720', color: bkg.status === 'confirmed' ? 'var(--success)' : 'var(--warning)', fontSize: 11 }}>
                                                        {bkg.status}
                                                    </span>
                                                </div>
                                                <div style={{ fontSize: 13, color: 'var(--gray-500)' }}>Client: {bkg.buyerName} · {bkg.packageName}</div>
                                                <div style={{ fontSize: 13, color: 'var(--gray-400)', marginTop: 4 }}>📅 {new Date(bkg.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })} · {bkg.eventType}</div>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <div style={{ fontWeight: 700, fontSize: 18, color: 'var(--indigo-600)' }}>{formatPrice(bkg.amount)}</div>
                                                <div style={{ fontSize: 11, color: 'var(--gray-400)' }}>#{bkg.confirmationNumber}</div>
                                            </div>
                                        </div>
                                        {bkg.status === 'pending' && (
                                            <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
                                                <button className="btn btn-primary" style={{ fontSize: 13 }}>Accept</button>
                                                <button className="btn btn-secondary" style={{ fontSize: 13 }}>Decline</button>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'earnings' && (
                        <div>
                            <h2 className="heading-2" style={{ marginBottom: 24 }}>Earnings Overview</h2>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginBottom: 48 }}>
                                <div className="card" style={{ padding: 24, textAlign: 'center' }}>
                                    <div style={{ fontSize: 13, color: 'var(--gray-400)', marginBottom: 8 }}>Total Confirmed</div>
                                    <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--success)' }}>{formatPrice(totalEarnings)}</div>
                                </div>
                                <div className="card" style={{ padding: 24, textAlign: 'center' }}>
                                    <div style={{ fontSize: 13, color: 'var(--gray-400)', marginBottom: 8 }}>Pending</div>
                                    <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--warning)' }}>{formatPrice(pendingEarnings)}</div>
                                </div>
                                <div className="card" style={{ padding: 24, textAlign: 'center' }}>
                                    <div style={{ fontSize: 13, color: 'var(--gray-400)', marginBottom: 8 }}>Total Bookings</div>
                                    <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--gray-900)' }}>{SELLER_BOOKINGS.length}</div>
                                </div>
                            </div>

                            <h3 className="heading-3" style={{ marginBottom: 16 }}>Recent Transactions</h3>
                            <div className="card card-flat" style={{ overflow: 'hidden' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                                    <thead>
                                        <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: 'var(--gray-500)', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Service</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: 'var(--gray-500)', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Client</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: 'var(--gray-500)', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Date</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'right', fontWeight: 600, color: 'var(--gray-500)', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Amount</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'center', fontWeight: 600, color: 'var(--gray-500)', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {SELLER_BOOKINGS.map(bkg => (
                                            <tr key={bkg.id} style={{ borderBottom: '1px solid var(--gray-100)' }}>
                                                <td style={{ padding: '12px 16px', color: 'var(--gray-900)', fontWeight: 500 }}>{bkg.serviceName}</td>
                                                <td style={{ padding: '12px 16px', color: 'var(--gray-500)' }}>{bkg.buyerName}</td>
                                                <td style={{ padding: '12px 16px', color: 'var(--gray-500)' }}>{new Date(bkg.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</td>
                                                <td style={{ padding: '12px 16px', color: 'var(--indigo-600)', fontWeight: 600, textAlign: 'right' }}>{formatPrice(bkg.amount)}</td>
                                                <td style={{ padding: '12px 16px', textAlign: 'center' }}>
                                                    <span className="badge" style={{ background: bkg.status === 'confirmed' ? '#D1FAE5' : '#FEF3C7', color: bkg.status === 'confirmed' ? '#065F46' : '#92400E' }}>{bkg.status}</span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'profile' && (
                        <div>
                            <h2 className="heading-2" style={{ marginBottom: 24 }}>Business Profile</h2>
                            <div className="card" style={{ padding: 32, maxWidth: 560 }}>
                                <div className="form-group">
                                    <label className="form-label">Business Name</label>
                                    <input className="form-input" defaultValue={user.name} />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Email</label>
                                    <input className="form-input" defaultValue={user.email} type="email" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Phone</label>
                                    <input className="form-input" defaultValue={user.phone} />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Location</label>
                                    <input className="form-input" defaultValue={user.location} />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">About</label>
                                    <textarea className="form-input form-textarea" defaultValue={user.bio} />
                                </div>
                                <button className="btn btn-primary">Save changes</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
