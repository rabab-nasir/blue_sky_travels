import React, { useContext } from 'react';
import { WanderAuraProvider, WanderAuraContext } from './context/WanderAuraContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import Experiences from './pages/Experiences';
import Packages from './pages/Packages';
import PackageDetails from './pages/PackageDetails';
import TripPlanner from './pages/TripPlanner';
import Wishlist from './pages/Wishlist';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';

function AppContent() {
  const { currentPage, setCurrentPage } = useContext(WanderAuraContext);

  // Dynamic Page Switchboard
  const renderPage = () => {
    switch (currentPage) {
      case 'Home':
        return <Home />;
      case 'Destinations':
        return <Destinations />;
      case 'Experiences':
        return <Experiences />;
      case 'Packages':
        return <Packages />;
      case 'Package Details':
        return <PackageDetails />;
      case 'Trip Planner':
        return <TripPlanner />;
      case 'Wishlist':
        return <Wishlist />;
      case 'About Us':
        return <AboutUs />;
      case 'Contact':
        return <Contact />;
      case 'User Dashboard':
        return <UserDashboard />;
      case 'Admin Dashboard':
        return <AdminDashboard />;
      default:
        return <Home />;
    }
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      backgroundColor: 'var(--background)'
    }}>
      {/* Dynamic Glass Header Navigation */}
      <Navbar />

      {/* Main Page Area */}
      <main style={{ flexGrow: 1, position: 'relative' }}>
        {renderPage()}
      </main>

      {/* Structured Luxury Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}

export default function App() {
  return (
    <WanderAuraProvider>
      <AppContent />
    </WanderAuraProvider>
  );
}
