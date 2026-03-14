import { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
    const [searchParams] = useSearchParams();
    const defaultTab = searchParams.get('tab') === 'signup' ? 'signup' : 'signin';
    const defaultRole = searchParams.get('role') || 'buyer';

    const [tab, setTab] = useState(defaultTab);
    const [role, setRole] = useState(defaultRole);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const { signIn, signUp } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (tab === 'signin') {
            const result = signIn(email, password);
            if (result.success) {
                navigate(result.user.role === 'seller' ? '/seller' : '/dashboard');
            } else {
                setError(result.error);
            }
        } else {
            if (!name.trim()) { setError('Please enter your name.'); return; }
            const result = signUp(name, email, password, role);
            if (result.success) {
                navigate(result.user.role === 'seller' ? '/seller' : '/dashboard');
            }
        }
    };

    const fillDemo = (type) => {
        if (type === 'buyer') {
            setEmail('buyer@evento.demo');
            setPassword('demo123');
        } else {
            setEmail('seller@evento.demo');
            setPassword('demo123');
        }
        setTab('signin');
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div style={{ textAlign: 'center', marginBottom: 24 }}>
                    <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none', marginBottom: 24 }}>
                        <span style={{ fontSize: 24 }}>✨</span>
                        <span style={{ fontSize: 24, fontWeight: 700, color: 'var(--gray-900)' }}>Evento</span>
                    </Link>
                </div>

                <div className="auth-tabs">
                    <button className={`auth-tab ${tab === 'signin' ? 'active' : ''}`} onClick={() => setTab('signin')}>Sign In</button>
                    <button className={`auth-tab ${tab === 'signup' ? 'active' : ''}`} onClick={() => setTab('signup')}>Sign Up</button>
                </div>

                <form onSubmit={handleSubmit}>
                    {tab === 'signup' && (
                        <>
                            <div className="form-group">
                                <label className="form-label">Full Name</label>
                                <input className="form-input" type="text" placeholder="Enter your full name" value={name} onChange={e => setName(e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">I want to</label>
                                <div style={{ display: 'flex', gap: 12 }}>
                                    {['buyer', 'seller'].map(r => (
                                        <button key={r} type="button" onClick={() => setRole(r)} style={{
                                            flex: 1, padding: '12px 16px', borderRadius: 8, border: `1.5px solid ${role === r ? 'var(--indigo-600)' : 'var(--gray-200)'}`,
                                            background: role === r ? 'var(--indigo-50)' : 'var(--white)', color: role === r ? 'var(--indigo-600)' : 'var(--gray-700)',
                                            fontSize: 14, fontWeight: 500, cursor: 'pointer', transition: 'all 200ms ease',
                                        }}>
                                            {r === 'buyer' ? '🎉 Plan Events' : '🏪 Sell Services'}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}

                    <div className="form-group">
                        <label className="form-label">Email</label>
                        <input className="form-input" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input className="form-input" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
                    </div>

                    {error && (
                        <div style={{ padding: '12px 16px', background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 8, fontSize: 13, color: '#991B1B', marginBottom: 16 }}>
                            {error}
                        </div>
                    )}

                    <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginBottom: 16 }}>
                        {tab === 'signin' ? 'Sign In' : 'Create Account'}
                    </button>
                </form>

                {/* Demo credentials */}
                <div style={{ borderTop: '1px solid var(--gray-200)', paddingTop: 20, marginTop: 8 }}>
                    <p style={{ fontSize: 12, color: 'var(--gray-400)', textAlign: 'center', marginBottom: 12 }}>Quick demo access</p>
                    <div style={{ display: 'flex', gap: 8 }}>
                        <button onClick={() => fillDemo('buyer')} className="btn btn-secondary" style={{ flex: 1, fontSize: 12 }}>
                            🎉 Demo Buyer
                        </button>
                        <button onClick={() => fillDemo('seller')} className="btn btn-secondary" style={{ flex: 1, fontSize: 12 }}>
                            🏪 Demo Seller
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
