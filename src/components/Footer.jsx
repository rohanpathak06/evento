import { Link } from 'react-router-dom';

const footerLinks = {
    Product: [
        { name: 'Browse Services', to: '/browse' },
        { name: 'Pricing', to: '/#pricing' },
        { name: 'For Sellers', to: '/#for-sellers' },
        { name: 'How It Works', to: '/#how-it-works' },
        { name: 'Mobile App', to: '#' },
    ],
    Company: [
        { name: 'About Us', to: '#' },
        { name: 'Careers', to: '#' },
        { name: 'Blog', to: '#' },
        { name: 'Press', to: '#' },
        { name: 'Contact', to: '#' },
    ],
    Resources: [
        { name: 'Help Center', to: '#' },
        { name: 'Event Planning Guide', to: '#' },
        { name: 'Vendor Handbook', to: '#' },
        { name: 'API Docs', to: '#' },
        { name: 'Community', to: '#' },
    ],
};

export default function Footer() {
    return (
        <footer style={{ background: 'var(--gray-900)', color: 'var(--gray-400)', backgroundImage: 'var(--dot-grid-dark)' }}>
            <div className="container" style={{ padding: '64px 80px 32px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 48 }}>
                    {/* Logo + tagline */}
                    <div style={{ gridColumn: 'span 2' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                            <span style={{ fontSize: 20 }}>✨</span>
                            <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--white)' }}>Evento</span>
                        </div>
                        <p style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--gray-400)', maxWidth: 280 }}>
                            The unified platform for discovering, comparing, and booking event services. From intimate dinners to stadium events.
                        </p>
                        <div style={{ display: 'flex', gap: 16, marginTop: 24 }}>
                            {['Twitter', 'LinkedIn', 'Instagram', 'YouTube'].map(social => (
                                <a key={social} href="#" style={{ fontSize: 13, color: 'var(--gray-400)', textDecoration: 'none', transition: 'color 150ms' }} onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = 'var(--gray-400)'}>
                                    {social}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {Object.entries(footerLinks).map(([heading, links]) => (
                        <div key={heading}>
                            <h4 style={{ fontSize: 13, fontWeight: 600, color: 'var(--white)', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                {heading}
                            </h4>
                            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                                {links.map(link => (
                                    <li key={link.name}>
                                        <Link to={link.to} style={{ fontSize: 13, color: 'var(--gray-400)', textDecoration: 'none', transition: 'color 150ms' }} onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = 'var(--gray-400)'}>
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div style={{ borderTop: '1px solid #1F2937', marginTop: 48, paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                    <p style={{ fontSize: 13, color: 'var(--gray-400)' }}>© 2026 Evento. All rights reserved.</p>
                    <div style={{ display: 'flex', gap: 24 }}>
                        <a href="#" style={{ fontSize: 13, color: 'var(--gray-400)', textDecoration: 'none' }}>Privacy Policy</a>
                        <a href="#" style={{ fontSize: 13, color: 'var(--gray-400)', textDecoration: 'none' }}>Terms of Service</a>
                        <a href="#" style={{ fontSize: 13, color: 'var(--gray-400)', textDecoration: 'none' }}>Cookie Policy</a>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 768px) {
          footer .container > div:first-child {
            grid-template-columns: 1fr !important;
          }
          footer .container > div:first-child > div:first-child {
            grid-column: span 1 !important;
          }
          footer .container { padding: 48px 24px 24px !important; }
        }
      `}</style>
        </footer>
    );
}
