import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import BrowsePage from './pages/BrowsePage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import BookingPage from './pages/BookingPage';
import OrderConfirmedPage from './pages/OrderConfirmedPage';
import BuyerDashboard from './pages/BuyerDashboard';
import SellerDashboard from './pages/SellerDashboard';
import AddServicePage from './pages/AddServicePage';
import ScrollToTop from './components/ScrollToTop';
import { useScrollAnimations } from './hooks/useScrollAnimations';

export default function App() {
    useScrollAnimations();

    return (
        <>
            <ScrollToTop />
            <Navbar />
            <main>
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/auth" element={<AuthPage />} />
                    <Route path="/browse" element={<BrowsePage />} />
                    <Route path="/service/:id" element={<ServiceDetailPage />} />
                    <Route path="/booking/:id" element={<BookingPage />} />
                    <Route path="/order-confirmed/:id" element={<OrderConfirmedPage />} />
                    <Route path="/dashboard" element={<BuyerDashboard />} />
                    <Route path="/seller" element={<SellerDashboard />} />
                    <Route path="/seller/add-service" element={<AddServicePage />} />
                </Routes>
            </main>
            <Footer />
        </>
    );
}
