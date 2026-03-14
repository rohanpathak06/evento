import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SERVICES, CATEGORIES, formatPrice } from '../data';

export default function BrowsePage() {
    const [searchParams] = useSearchParams();
    const initialCategory = searchParams.get('category') || 'all';

    const [category, setCategory] = useState(initialCategory);
    const [search, setSearch] = useState('');
    const [sort, setSort] = useState('rating');

    const filtered = useMemo(() => {
        let result = [...SERVICES];
        if (category !== 'all') result = result.filter(s => s.category === category);
        if (search.trim()) {
            const q = search.toLowerCase();
            result = result.filter(s => s.name.toLowerCase().includes(q) || s.sellerName.toLowerCase().includes(q) || s.location.toLowerCase().includes(q));
        }
        if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);
        else if (sort === 'price-low') result.sort((a, b) => a.priceFrom - b.priceFrom);
        else if (sort === 'price-high') result.sort((a, b) => b.priceFrom - a.priceFrom);
        else if (sort === 'reviews') result.sort((a, b) => b.reviewCount - a.reviewCount);
        return result;
    }, [category, search, sort]);

    return (
        <div style={{ minHeight: 'calc(100vh - 64px)', background: 'var(--gray-50)', backgroundImage: 'var(--dot-grid-light)' }}>
            <div className="container" style={{ paddingTop: 48, paddingBottom: 80 }}>
                {/* Header */}
                <div className="page-header">
                    <h1 className="heading-1" style={{ marginBottom: 8 }}>Browse Services</h1>
                    <p style={{ color: 'var(--gray-500)' }}>Discover {SERVICES.length}+ verified event service providers</p>
                </div>

                {/* Search */}
                <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: 240, position: 'relative' }}>
                        <svg style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
                        <input
                            className="form-input"
                            style={{ paddingLeft: 40 }}
                            placeholder="Search services, vendors, locations..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>
                    <select className="form-input form-select" style={{ width: 180 }} value={sort} onChange={e => setSort(e.target.value)}>
                        <option value="rating">Top Rated</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                        <option value="reviews">Most Reviews</option>
                    </select>
                </div>

                {/* Category Filter Pills */}
                <div className="filter-bar">
                    <button className={`filter-pill ${category === 'all' ? 'active' : ''}`} onClick={() => setCategory('all')}>
                        All Services
                    </button>
                    {CATEGORIES.map(cat => (
                        <button key={cat.id} className={`filter-pill ${category === cat.id ? 'active' : ''}`} onClick={() => setCategory(cat.id)}>
                            {cat.emoji} {cat.name}
                        </button>
                    ))}
                </div>

                {/* Results Count */}
                <p style={{ fontSize: 14, color: 'var(--gray-400)', marginBottom: 24 }}>
                    {filtered.length} service{filtered.length !== 1 ? 's' : ''} found
                </p>

                {/* Service Grid */}
                {filtered.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">🔍</div>
                        <div className="empty-state-title">No services found</div>
                        <div className="empty-state-desc">We couldn't find any services matching your search. Try adjusting your filters.</div>
                        <button className="btn btn-primary" onClick={() => { setCategory('all'); setSearch(''); }}>Clear filters</button>
                    </div>
                ) : (
                    <div className="services-grid">
                        {filtered.map(service => (
                            <ServiceCard key={service.id} service={service} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

function ServiceCard({ service }) {
    const [bookmarked, setBookmarked] = useState(false);
    const cat = CATEGORIES.find(c => c.id === service.category);

    return (
        <Link to={`/service/${service.id}`} style={{ textDecoration: 'none' }}>
            <div className="service-card">
                <div className="service-card-img">
                    <img src={service.images[0]} alt={service.name} loading="lazy" />
                    {cat && (
                        <span className="service-card-badge badge badge-indigo">{cat.emoji} {cat.name}</span>
                    )}
                    <button
                        className="service-card-bookmark"
                        onClick={e => { e.preventDefault(); e.stopPropagation(); setBookmarked(!bookmarked); }}
                        aria-label={bookmarked ? 'Remove from favorites' : 'Add to favorites'}
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill={bookmarked ? '#EF4444' : 'none'} stroke={bookmarked ? '#EF4444' : '#6B7280'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                        </svg>
                    </button>
                </div>
                <div className="service-card-content">
                    <div className="service-card-name">{service.name}</div>
                    <div className="service-card-seller">{service.sellerName} · {service.location}</div>
                    <div className="service-card-footer">
                        <div className="service-card-rating">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" strokeWidth="1"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                            <span>{service.rating}</span>
                            <span style={{ color: 'var(--gray-400)' }}>({service.reviewCount})</span>
                        </div>
                        <div className="service-card-price">from {formatPrice(service.priceFrom, service.currency)}</div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
