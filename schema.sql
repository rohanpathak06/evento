-- SQL Schema for Evento Project

-- ENUMs
CREATE TYPE user_role AS ENUM ('buyer', 'seller');
CREATE TYPE booking_status AS ENUM ('pending', 'confirmed', 'cancelled', 'completed');

-- Users Table
CREATE TABLE users (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role user_role DEFAULT 'buyer',
    avatar VARCHAR(255),
    phone VARCHAR(20),
    location VARCHAR(100),
    bio TEXT,
    rating DECIMAL(3, 2) DEFAULT 0.0,
    review_count INT DEFAULT 0,
    completed_events INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Categories Table
CREATE TABLE categories (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    emoji VARCHAR(10),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Services Table
CREATE TABLE services (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category_id VARCHAR(50) REFERENCES categories(id) ON DELETE SET NULL,
    seller_id VARCHAR(50) REFERENCES users(id) ON DELETE CASCADE,
    location VARCHAR(100) NOT NULL,
    rating DECIMAL(3, 2) DEFAULT 0.0,
    review_count INT DEFAULT 0,
    price_from INT NOT NULL,
    currency VARCHAR(10) DEFAULT '₹',
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Service Packages Table
CREATE TABLE packages (
    id VARCHAR(50) PRIMARY KEY,
    service_id VARCHAR(50) REFERENCES services(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    price INT NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Service Images Table
CREATE TABLE service_images (
    id SERIAL PRIMARY KEY,
    service_id VARCHAR(50) REFERENCES services(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    display_order INT DEFAULT 0
);

-- Service Features Table
CREATE TABLE service_features (
    id SERIAL PRIMARY KEY,
    service_id VARCHAR(50) REFERENCES services(id) ON DELETE CASCADE,
    feature_name VARCHAR(255) NOT NULL
);

-- User Favorites Junction Table
CREATE TABLE user_favorites (
    user_id VARCHAR(50) REFERENCES users(id) ON DELETE CASCADE,
    service_id VARCHAR(50) REFERENCES services(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, service_id)
);

-- Reviews Table
CREATE TABLE reviews (
    id VARCHAR(50) PRIMARY KEY,
    service_id VARCHAR(50) REFERENCES services(id) ON DELETE CASCADE,
    user_id VARCHAR(50) REFERENCES users(id) ON DELETE CASCADE,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    review_text TEXT,
    review_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Bookings Table
CREATE TABLE bookings (
    id VARCHAR(50) PRIMARY KEY,
    confirmation_number VARCHAR(50) UNIQUE NOT NULL,
    service_id VARCHAR(50) REFERENCES services(id) ON DELETE RESTRICT,
    buyer_id VARCHAR(50) REFERENCES users(id) ON DELETE RESTRICT,
    package_id VARCHAR(50) REFERENCES packages(id) ON DELETE RESTRICT,
    event_date DATE NOT NULL,
    event_type VARCHAR(100),
    guests INT,
    amount INT NOT NULL,
    status booking_status DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
