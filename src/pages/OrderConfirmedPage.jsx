import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function OrderConfirmedPage() {
    const { id } = useParams();
    const [booking, setBooking] = useState(null);
    const [animPhase, setAnimPhase] = useState(0);

    useEffect(() => {
        const stored = sessionStorage.getItem('evento_last_booking');
        if (stored) {
            setBooking(JSON.parse(stored));
        }
        // Animation sequence
        const timers = [
            setTimeout(() => setAnimPhase(1), 100),   // checkmark
            setTimeout(() => setAnimPhase(2), 700),   // title
            setTimeout(() => setAnimPhase(3), 1200),  // card
            setTimeout(() => setAnimPhase(4), 1600),  // actions
        ];
        return () => timers.forEach(clearTimeout);
    }, []);

    const formatPrice = (amt) => '₹' + (amt || 0).toLocaleString('en-IN');

    return (
        <div style={{ background: 'var(--gray-50)', minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 24px', backgroundImage: 'var(--dot-grid-light)' }}>
            <div style={{ maxWidth: 600, width: '100%', textAlign: 'center' }}>
                {/* Animated Checkmark */}
                <div style={{ marginBottom: 32, opacity: animPhase >= 1 ? 1 : 0, transition: 'opacity 500ms ease' }}>
                    <div style={{ position: 'relative', width: 80, height: 80, margin: '0 auto' }}>
                        <svg viewBox="0 0 80 80" width="80" height="80">
                            <circle cx="40" cy="40" r="36" fill="none" stroke="#D1FAE5" strokeWidth="4" />
                            <circle cx="40" cy="40" r="36" fill="none" stroke="var(--success)" strokeWidth="4" className="checkmark-circle" />
                            <path d="M25 40l10 10 20-20" fill="none" stroke="var(--success)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="checkmark-circle" />
                        </svg>
                        <div className="pulse-ring" style={{ position: 'absolute', inset: -8, borderRadius: '50%', border: '2px solid var(--success)', opacity: 0 }} />
                    </div>
                </div>

                {/* Title */}
                <div style={{ opacity: animPhase >= 2 ? 1 : 0, transform: animPhase >= 2 ? 'translateY(0)' : 'translateY(16px)', transition: 'all 500ms ease' }}>
                    <h1 className="heading-1" style={{ marginBottom: 8, color: 'var(--gray-900)' }}>Booking Confirmed!</h1>
                    <p style={{ color: 'var(--gray-500)', marginBottom: 8 }}>Your event is all set. Here are the details.</p>
                    <p style={{ fontSize: 24, fontWeight: 700, color: 'var(--indigo-600)', marginBottom: 32 }}>{id}</p>
                </div>

                {/* Booking Summary Card */}
                <div style={{ opacity: animPhase >= 3 ? 1 : 0, transform: animPhase >= 3 ? 'translateY(0)' : 'translateY(24px)', transition: 'all 500ms ease' }}>
                    {booking && (
                        <div className="card" style={{ padding: 32, textAlign: 'left', marginBottom: 32 }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '16px', fontSize: 14 }}>
                                <span style={{ color: 'var(--gray-400)' }}>Service</span>
                                <span style={{ fontWeight: 600, color: 'var(--gray-900)' }}>{booking.serviceName}</span>
                                <span style={{ color: 'var(--gray-400)' }}>Vendor</span>
                                <span style={{ color: 'var(--gray-700)' }}>{booking.sellerName}</span>
                                <span style={{ color: 'var(--gray-400)' }}>Package</span>
                                <span style={{ color: 'var(--gray-700)' }}>{booking.packageName}</span>
                                <span style={{ color: 'var(--gray-400)' }}>Date</span>
                                <span style={{ color: 'var(--gray-700)' }}>{booking.date ? new Date(booking.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : '—'}</span>
                                <span style={{ color: 'var(--gray-400)' }}>Event Type</span>
                                <span style={{ color: 'var(--gray-700)' }}>{booking.eventType || '—'}</span>
                                <span style={{ color: 'var(--gray-400)' }}>Total</span>
                                <span style={{ fontWeight: 700, fontSize: 18, color: 'var(--indigo-600)' }}>{formatPrice(booking.amount)}</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Actions */}
                <div style={{ opacity: animPhase >= 4 ? 1 : 0, transform: animPhase >= 4 ? 'translateY(0)' : 'translateY(16px)', transition: 'all 500ms ease' }}>
                    <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: 24 }}>
                        <Link to="/dashboard" className="btn btn-primary btn-lg">View booking details</Link>
                        <Link to="/browse" className="btn btn-secondary btn-lg">Browse more services</Link>
                    </div>
                    <p style={{ fontSize: 13, color: 'var(--gray-400)' }}>
                        📧 A confirmation has been sent to your email.
                    </p>
                </div>
            </div>
        </div>
    );
}
