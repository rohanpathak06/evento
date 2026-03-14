import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CATEGORIES } from '../data';

export default function AddServicePage() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const [location, setLocation] = useState('');
    const [packages, setPackages] = useState([{ name: '', price: '', description: '' }]);

    if (!user) { navigate('/auth'); return null; }

    const addPackage = () => setPackages([...packages, { name: '', price: '', description: '' }]);
    const updatePackage = (i, field, val) => {
        const updated = [...packages];
        updated[i][field] = val;
        setPackages(updated);
    };
    const removePackage = (i) => setPackages(packages.filter((_, idx) => idx !== i));

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app, this would save to backend
        alert('Service submitted for review! In a real app, this would be saved to the database.');
        navigate('/seller');
    };

    return (
        <div style={{ background: 'var(--gray-50)', minHeight: 'calc(100vh - 64px)', backgroundImage: 'var(--dot-grid-light)' }}>
            <div className="container" style={{ maxWidth: 720, paddingTop: 48, paddingBottom: 80 }}>
                <Link to="/seller" style={{ fontSize: 13, color: 'var(--gray-400)', textDecoration: 'none', display: 'block', marginBottom: 24 }}>← Back to Dashboard</Link>

                <h1 className="heading-2" style={{ marginBottom: 8 }}>Add New Service</h1>
                <p style={{ color: 'var(--gray-500)', marginBottom: 32 }}>Fill in the details to list your service on Evento.</p>

                <form onSubmit={handleSubmit}>
                    <div className="card" style={{ padding: 32, marginBottom: 24 }}>
                        <h3 className="heading-3" style={{ marginBottom: 20 }}>Basic Information</h3>

                        <div className="form-group">
                            <label className="form-label">Service Title</label>
                            <input className="form-input" placeholder="e.g. Royal Grand Banquet Hall" value={title} onChange={e => setTitle(e.target.value)} required />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Category</label>
                            <select className="form-input form-select" value={category} onChange={e => setCategory(e.target.value)} required>
                                <option value="">Select category...</option>
                                {CATEGORIES.map(c => (
                                    <option key={c.id} value={c.id}>{c.emoji} {c.name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Location</label>
                            <input className="form-input" placeholder="e.g. South Mumbai" value={location} onChange={e => setLocation(e.target.value)} required />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Description</label>
                            <textarea className="form-input form-textarea" rows="4" placeholder="Describe your service, what makes it unique, and what clients can expect..." value={description} onChange={e => setDescription(e.target.value)} required />
                        </div>
                    </div>

                    <div className="card" style={{ padding: 32, marginBottom: 24 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                            <h3 className="heading-3">Packages</h3>
                            <button type="button" className="btn btn-ghost" style={{ fontSize: 13 }} onClick={addPackage}>+ Add Package</button>
                        </div>

                        {packages.map((pkg, i) => (
                            <div key={i} style={{ padding: 20, background: 'var(--gray-50)', borderRadius: 12, marginBottom: 16 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                                    <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--gray-700)' }}>Package {i + 1}</span>
                                    {packages.length > 1 && (
                                        <button type="button" onClick={() => removePackage(i)} style={{ fontSize: 12, color: 'var(--error)', background: 'transparent', cursor: 'pointer', border: 'none' }}>Remove</button>
                                    )}
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                                    <div className="form-group" style={{ marginBottom: 0 }}>
                                        <label className="form-label">Name</label>
                                        <input className="form-input" placeholder="e.g. Basic" value={pkg.name} onChange={e => updatePackage(i, 'name', e.target.value)} />
                                    </div>
                                    <div className="form-group" style={{ marginBottom: 0 }}>
                                        <label className="form-label">Price (₹)</label>
                                        <input className="form-input" type="number" placeholder="e.g. 50000" value={pkg.price} onChange={e => updatePackage(i, 'price', e.target.value)} />
                                    </div>
                                </div>
                                <div className="form-group" style={{ marginTop: 12, marginBottom: 0 }}>
                                    <label className="form-label">Description</label>
                                    <input className="form-input" placeholder="What's included..." value={pkg.description} onChange={e => updatePackage(i, 'description', e.target.value)} />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ display: 'flex', gap: 12 }}>
                        <Link to="/seller" className="btn btn-secondary btn-lg">Cancel</Link>
                        <button type="submit" className="btn btn-amber btn-lg" style={{ flex: 1 }}>Submit for Review</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
