import { useState } from 'react';
import { useParams, useSearchParams, useNavigate, Link } from 'react-router-dom';
import { getServiceById, formatPrice } from '../data';
import { useAuth } from '../context/AuthContext';

export default function BookingPage() {
    const { id } = useParams();
    const [searchParams] = useSearchParams();
    const service = getServiceById(id);
    const { user } = useAuth();
    const navigate = useNavigate();

    const pkgId = searchParams.get('package');
    const pkg = service?.packages.find(p => p.id === pkgId) || service?.packages[0];

    const [step, setStep] = useState(1);
    const [date, setDate] = useState('');
    const [eventType, setEventType] = useState('');
    const [guests, setGuests] = useState('');
    const [notes, setNotes] = useState('');
    const [selectedPkg, setSelectedPkg] = useState(pkg?.id || '');

    if (!user) {
        navigate('/auth');
        return null;
    }

    if (!service) {
        return (
            <div className="container" style={{ padding: '96px 0', textAlign: 'center' }}>
                <div className="empty-state">
                    <div className="empty-state-icon">😕</div>
                    <div className="empty-state-title">Service not found</div>
                    <Link to="/browse" className="btn btn-primary">Browse services</Link>
                </div>
            </div>
        );
    }

    const currentPkg = service.packages.find(p => p.id === selectedPkg) || service.packages[0];

    const handleConfirm = () => {
        const confirmationId = 'EVT-' + Math.random().toString(36).substring(2, 8).toUpperCase();
        // Store booking in sessionStorage for the confirmation page
        const booking = {
            id: confirmationId,
            confirmationNumber: confirmationId,
            serviceId: service.id,
            serviceName: service.name,
            sellerName: service.sellerName,
            packageName: currentPkg.name,
            date,
            eventType,
            guests: parseInt(guests) || 0,
            amount: currentPkg.price,
            status: 'confirmed',
        };
        sessionStorage.setItem('evento_last_booking', JSON.stringify(booking));
        
        // Add to session bookings array
        const existingSessionBookings = JSON.parse(sessionStorage.getItem('evento_session_bookings') || '[]');
        existingSessionBookings.unshift(booking);
        sessionStorage.setItem('evento_session_bookings', JSON.stringify(existingSessionBookings));

        navigate(`/order-confirmed/${confirmationId}`);
    };

    return (
        <div style={{ background: 'var(--gray-50)', minHeight: 'calc(100vh - 64px)', backgroundImage: 'var(--dot-grid-light)' }}>
            <div className="container" style={{ maxWidth: 720, paddingTop: 48, paddingBottom: 80 }}>
                <div style={{ marginBottom: 32 }}>
                    <Link to={`/service/${service.id}`} style={{ fontSize: 13, color: 'var(--gray-400)', textDecoration: 'none' }}>← Back to {service.name}</Link>
                </div>

                <h1 className="heading-2" style={{ marginBottom: 32 }}>Complete your booking</h1>

                {/* Step Indicator */}
                <div className="steps-indicator">
                    {[1, 2, 3].map(s => (
                        <span key={s}>
                            <span className={`step-dot ${step === s ? 'active' : step > s ? 'completed' : ''}`}>
                                {step > s ? '✓' : s}
                            </span>
                            {s < 3 && <span className={`step-line ${step > s ? 'completed' : ''}`} style={{ display: 'inline-block', verticalAlign: 'middle', margin: '0 8px' }} />}
                        </span>
                    ))}
                </div>

                <div className="card" style={{ padding: 32 }}>
                    {/* Step 1: Select Package */}
                    {step === 1 && (
                        <div>
                            <h2 className="heading-3" style={{ marginBottom: 4 }}>Select a package</h2>
                            <p style={{ fontSize: 14, color: 'var(--gray-500)', marginBottom: 24 }}>Choose the package that fits your event.</p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
                                {service.packages.map(p => (
                                    <div key={p.id}
                                        onClick={() => setSelectedPkg(p.id)}
                                        style={{
                                            padding: 20, borderRadius: 12, cursor: 'pointer', transition: 'all 200ms ease',
                                            border: `2px solid ${selectedPkg === p.id ? 'var(--indigo-600)' : 'var(--gray-200)'}`,
                                            background: selectedPkg === p.id ? 'var(--indigo-50)' : 'var(--white)',
                                        }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                                            <span style={{ fontWeight: 600, color: 'var(--gray-900)' }}>{p.name}</span>
                                            <span style={{ fontWeight: 700, fontSize: 18, color: 'var(--indigo-600)' }}>{formatPrice(p.price, service.currency)}</span>
                                        </div>
                                        <p style={{ fontSize: 13, color: 'var(--gray-500)' }}>{p.description}</p>
                                    </div>
                                ))}
                            </div>

                            <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={() => setStep(2)}>
                                Continue
                            </button>
                        </div>
                    )}

                    {/* Step 2: Event Details */}
                    {step === 2 && (
                        <div>
                            <h2 className="heading-3" style={{ marginBottom: 4 }}>Event details</h2>
                            <p style={{ fontSize: 14, color: 'var(--gray-500)', marginBottom: 24 }}>Tell us about your event.</p>

                            <div className="form-group">
                                <label className="form-label">Event Date</label>
                                <input className="form-input" type="date" value={date} onChange={e => setDate(e.target.value)} min={new Date().toISOString().split('T')[0]} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Event Type</label>
                                <select className="form-input form-select" value={eventType} onChange={e => setEventType(e.target.value)}>
                                    <option value="">Select type...</option>
                                    <option value="Wedding">Wedding</option>
                                    <option value="Reception">Reception</option>
                                    <option value="Birthday">Birthday Party</option>
                                    <option value="Corporate">Corporate Event</option>
                                    <option value="Engagement">Engagement</option>
                                    <option value="Anniversary">Anniversary</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Expected Guests</label>
                                <input className="form-input" type="number" placeholder="e.g. 200" value={guests} onChange={e => setGuests(e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Special Requests (optional)</label>
                                <textarea className="form-input form-textarea" placeholder="Any special requirements or preferences..." value={notes} onChange={e => setNotes(e.target.value)} />
                            </div>

                            <div style={{ display: 'flex', gap: 12 }}>
                                <button className="btn btn-secondary btn-lg" onClick={() => setStep(1)}>Back</button>
                                <button className="btn btn-primary btn-lg" style={{ flex: 1 }} onClick={() => { if (date && eventType) setStep(3); }}>
                                    Review & Confirm
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Review & Confirm */}
                    {step === 3 && (
                        <div>
                            <h2 className="heading-3" style={{ marginBottom: 4 }}>Review your booking</h2>
                            <p style={{ fontSize: 14, color: 'var(--gray-500)', marginBottom: 24 }}>Please confirm the details below.</p>

                            <div style={{ background: 'var(--gray-50)', borderRadius: 12, padding: 24, marginBottom: 24 }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '12px 16px', fontSize: 14 }}>
                                    <span style={{ color: 'var(--gray-400)' }}>Service</span>
                                    <span style={{ fontWeight: 600, color: 'var(--gray-900)' }}>{service.name}</span>
                                    <span style={{ color: 'var(--gray-400)' }}>Vendor</span>
                                    <span style={{ color: 'var(--gray-700)' }}>{service.sellerName}</span>
                                    <span style={{ color: 'var(--gray-400)' }}>Package</span>
                                    <span style={{ color: 'var(--gray-700)' }}>{currentPkg.name}</span>
                                    <span style={{ color: 'var(--gray-400)' }}>Date</span>
                                    <span style={{ color: 'var(--gray-700)' }}>{new Date(date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                    <span style={{ color: 'var(--gray-400)' }}>Event Type</span>
                                    <span style={{ color: 'var(--gray-700)' }}>{eventType}</span>
                                    <span style={{ color: 'var(--gray-400)' }}>Guests</span>
                                    <span style={{ color: 'var(--gray-700)' }}>{guests || '—'}</span>
                                </div>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderTop: '1px solid var(--gray-200)', marginBottom: 24 }}>
                                <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--gray-900)' }}>Total Amount</span>
                                <span style={{ fontSize: 28, fontWeight: 800, color: 'var(--indigo-600)' }}>{formatPrice(currentPkg.price, service.currency)}</span>
                            </div>

                            <div style={{ display: 'flex', gap: 12 }}>
                                <button className="btn btn-secondary btn-lg" onClick={() => setStep(2)}>Back</button>
                                <button className="btn btn-primary btn-lg" style={{ flex: 1 }} onClick={handleConfirm}>
                                    Confirm & Pay
                                </button>
                            </div>

                            <p style={{ fontSize: 12, color: 'var(--gray-400)', textAlign: 'center', marginTop: 16 }}>
                                🔒 Payments are secured with bank-grade encryption via Razorpay
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
