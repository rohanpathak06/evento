import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const { user, signOut } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleSignOut = () => {
        signOut();
        navigate('/');
    };

    return (
        <header
            className="anim-nav"
            style={{
                position: 'sticky',
                top: 0,
                zIndex: 50,
                height: 64,
                background: 'rgba(255,255,255,0.85)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                borderBottom: scrolled ? '1px solid #F3F4F6' : '1px solid transparent',
                transition: 'border-color 200ms ease',
            }}
        >
            <nav className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%' }}>
                {/* Logo */}
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
                    <span style={{ fontSize: 20 }}>✨</span>
                    <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--gray-900)', letterSpacing: '-0.02em' }}>Evento</span>
                </Link>

                {/* Desktop Nav Links */}
                <div className="nav-links" style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
                    <a href="#features" style={{ fontSize: 15, fontWeight: 500, color: 'var(--gray-700)', textDecoration: 'none' }}>Features</a>
                    <a href="#how-it-works" style={{ fontSize: 15, fontWeight: 500, color: 'var(--gray-700)', textDecoration: 'none' }}>How it Works</a>
                    <Link to="/browse" style={{ fontSize: 15, fontWeight: 500, color: 'var(--gray-700)', textDecoration: 'none' }}>Services</Link>
                    <a href="#pricing" style={{ fontSize: 15, fontWeight: 500, color: 'var(--gray-700)', textDecoration: 'none' }}>Pricing</a>
                    <a href="#for-sellers" style={{ fontSize: 15, fontWeight: 500, color: 'var(--gray-700)', textDecoration: 'none' }}>For Sellers</a>
                </div>

                {/* Desktop CTA */}
                <div className="nav-cta" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    {user ? (
                        <>
                            <Link to={user.role === 'seller' ? '/seller' : '/dashboard'} className="btn btn-ghost" style={{ fontSize: 14 }}>
                                {user.avatar && (
                                    <span style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--indigo-50)', color: 'var(--indigo-600)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600 }}>
                                        {user.avatar}
                                    </span>
                                )}
                                {user.name.split(' ')[0]}
                            </Link>
                            <button onClick={handleSignOut} className="btn btn-secondary" style={{ fontSize: 14 }}>
                                Sign out
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/auth" className="btn btn-ghost" style={{ fontSize: 14 }}>Sign in</Link>
                            <Link to="/auth?tab=signup" className="btn btn-primary" style={{ fontSize: 14 }}>Get started free</Link>
                        </>
                    )}
                </div>

                {/* Mobile Hamburger */}
                <button
                    className="mobile-menu-btn"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle menu"
                    style={{
                        display: 'none',
                        flexDirection: 'column',
                        gap: 5,
                        background: 'transparent',
                        padding: 8,
                    }}
                >
                    <span style={{ width: 20, height: 2, background: 'var(--gray-900)', borderRadius: 2, transition: 'all 200ms ease', transform: mobileOpen ? 'rotate(45deg) translate(3px, 5px)' : 'none' }} />
                    <span style={{ width: 20, height: 2, background: 'var(--gray-900)', borderRadius: 2, transition: 'all 200ms ease', opacity: mobileOpen ? 0 : 1 }} />
                    <span style={{ width: 20, height: 2, background: 'var(--gray-900)', borderRadius: 2, transition: 'all 200ms ease', transform: mobileOpen ? 'rotate(-45deg) translate(3px, -5px)' : 'none' }} />
                </button>
            </nav>

            {/* Mobile Drawer */}
            {mobileOpen && (
                <div
                    className="mobile-drawer"
                    style={{
                        position: 'fixed',
                        top: 56,
                        right: 0,
                        bottom: 0,
                        left: 0,
                        background: 'var(--white)',
                        padding: '32px 24px',
                        zIndex: 49,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 24,
                        animation: 'slideDown 300ms ease',
                    }}
                >
                    <a href="#features" onClick={() => setMobileOpen(false)} style={{ fontSize: 18, fontWeight: 500, color: 'var(--gray-900)', textDecoration: 'none' }}>Features</a>
                    <a href="#how-it-works" onClick={() => setMobileOpen(false)} style={{ fontSize: 18, fontWeight: 500, color: 'var(--gray-900)', textDecoration: 'none' }}>How it Works</a>
                    <Link to="/browse" onClick={() => setMobileOpen(false)} style={{ fontSize: 18, fontWeight: 500, color: 'var(--gray-900)', textDecoration: 'none' }}>Services</Link>
                    <a href="#pricing" onClick={() => setMobileOpen(false)} style={{ fontSize: 18, fontWeight: 500, color: 'var(--gray-900)', textDecoration: 'none' }}>Pricing</a>
                    <a href="#for-sellers" onClick={() => setMobileOpen(false)} style={{ fontSize: 18, fontWeight: 500, color: 'var(--gray-900)', textDecoration: 'none' }}>For Sellers</a>
                    <div style={{ borderTop: '1px solid var(--gray-200)', paddingTop: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {user ? (
                            <>
                                <Link to={user.role === 'seller' ? '/seller' : '/dashboard'} className="btn btn-primary btn-lg" onClick={() => setMobileOpen(false)} style={{ width: '100%' }}>Dashboard</Link>
                                <button onClick={() => { handleSignOut(); setMobileOpen(false); }} className="btn btn-secondary btn-lg" style={{ width: '100%' }}>Sign out</button>
                            </>
                        ) : (
                            <>
                                <Link to="/auth" className="btn btn-secondary btn-lg" onClick={() => setMobileOpen(false)} style={{ width: '100%' }}>Sign in</Link>
                                <Link to="/auth?tab=signup" className="btn btn-primary btn-lg" onClick={() => setMobileOpen(false)} style={{ width: '100%' }}>Get started free</Link>
                            </>
                        )}
                    </div>
                </div>
            )}

            <style>{`
        @media (max-width: 768px) {
          .nav-links, .nav-cta { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
        </header>
    );
}
