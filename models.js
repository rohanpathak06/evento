import mongoose from 'mongoose';

// User Schema
const userSchema = new mongoose.Schema({
    userId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['buyer', 'seller'], default: 'buyer' },
    avatar: { type: String },
    phone: { type: String },
    location: { type: String },
    bio: { type: String },
    rating: { type: Number, default: 0.0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    completedEvents: { type: Number, default: 0 },
    favorites: [{ type: String }], // Array of Service IDs
}, { timestamps: true });

// Category Schema
const categorySchema = new mongoose.Schema({
    categoryId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    emoji: { type: String },
    count: { type: Number, default: 0 }
}, { timestamps: true });

// Package Sub-Schema for Services
const packageSchema = new mongoose.Schema({
    packageId: { type: String, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String }
});

// Service Schema
const serviceSchema = new mongoose.Schema({
    serviceId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    category: { type: String, required: true }, // References Category ID
    sellerId: { type: String, required: true }, // References User ID
    sellerName: { type: String, required: true },
    location: { type: String, required: true },
    rating: { type: Number, default: 0.0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    priceFrom: { type: Number, required: true },
    currency: { type: String, default: '₹' },
    description: { type: String },
    images: [{ type: String }],
    packages: [packageSchema],
    features: [{ type: String }]
}, { timestamps: true });

// Review Schema
const reviewSchema = new mongoose.Schema({
    reviewId: { type: String, required: true, unique: true },
    serviceId: { type: String, required: true }, // References Service ID
    userId: { type: String, required: true }, // References User ID
    userName: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    text: { type: String },
    date: { type: Date, default: Date.now }
}, { timestamps: true });

// Booking Schema
const bookingSchema = new mongoose.Schema({
    bookingId: { type: String, required: true, unique: true },
    confirmationNumber: { type: String, required: true, unique: true },
    serviceId: { type: String, required: true }, // References Service ID
    serviceName: { type: String, required: true },
    sellerName: { type: String },
    buyerId: { type: String }, // References User ID
    buyerName: { type: String },
    packageName: { type: String, required: true },
    date: { type: Date, required: true },
    eventType: { type: String },
    guests: { type: Number },
    amount: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'confirmed', 'cancelled', 'completed'], default: 'pending' }
}, { timestamps: true });

export const User = mongoose.model('User', userSchema);
export const Category = mongoose.model('Category', categorySchema);
export const Service = mongoose.model('Service', serviceSchema);
export const Review = mongoose.model('Review', reviewSchema);
export const Booking = mongoose.model('Booking', bookingSchema);
