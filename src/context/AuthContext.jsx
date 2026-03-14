import { createContext, useContext, useState, useEffect } from 'react';
import { DEMO_USERS } from '../data';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try {
            const stored = localStorage.getItem('evento_user');
            return stored ? JSON.parse(stored) : null;
        } catch {
            return null;
        }
    });

    useEffect(() => {
        if (user) {
            localStorage.setItem('evento_user', JSON.stringify(user));
        } else {
            localStorage.removeItem('evento_user');
        }
    }, [user]);

    const signIn = (email, password) => {
        const buyer = DEMO_USERS.buyer;
        const seller = DEMO_USERS.seller;

        if (email === buyer.email && password === buyer.password) {
            setUser(buyer);
            return { success: true, user: buyer };
        }
        if (email === seller.email && password === seller.password) {
            setUser(seller);
            return { success: true, user: seller };
        }
        return { success: false, error: 'Invalid email or password. Try buyer@evento.demo or seller@evento.demo with password demo123.' };
    };

    const signUp = (name, email, password, role) => {
        // In demo, just create a session with a new user-like object
        const newUser = {
            id: 'user-new-' + Date.now(),
            name,
            email,
            role,
            avatar: name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
            phone: '',
            location: '',
            favorites: [],
        };
        setUser(newUser);
        return { success: true, user: newUser };
    };

    const signOut = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, signIn, signUp, signOut }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
