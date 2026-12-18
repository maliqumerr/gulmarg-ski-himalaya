import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { SkiChatbot } from './components/SkiChatbot';
import { HomePage } from './pages/HomePage';
import { BeginnerPackagesPage } from './pages/BeginnerPackagesPage';
import { PackagesListPage } from './pages/PackagesListPage';
import { BookingPage } from './pages/BookingPage';
import { GalleryPage } from './pages/GalleryPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { OurGuidesPage } from './pages/OurGuidesPage';
import { FounderPage } from './pages/FounderPage';
import {
  AboutGulmargPage,
  AboutPage,
  AccommodationPage,
  ContactPage,
  EquipmentRentalPage,
  PrivateLessonsPage,
} from './pages/InfoPages';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col parallax-bg text-[#0A192F]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/our-guides" element={<OurGuidesPage />} />
              <Route path="/about-founder" element={<FounderPage />} />
              <Route
                path="/packages"
                element={
                  <PackagesListPage
                    title="All Ski & Snowboard Packages"
                    subtitle="Explore beginner, intermediate, advanced freeride, and snowboarding packages in Gulmarg, Kashmir."
                  />
                }
              />
              <Route
                path="/packages/beginner-ski-packages"
                element={<BeginnerPackagesPage />}
              />
              <Route
                path="/packages/intermediate-ski-packages"
                element={
                  <PackagesListPage
                    category="intermediate"
                    title="Intermediate Ski Packages"
                    subtitle="Refine parallel carving and explore Kongdori Phase 1 trails with senior Gulmarg instructors."
                  />
                }
              />
              <Route
                path="/packages/advanced-ski-packages"
                element={
                  <PackagesListPage
                    category="advanced"
                    title="Advanced & Apharwat Powder Packages"
                    subtitle="High-altitude freeride skiing from Apharwat Peak (4,390m) with local mountain guides."
                  />
                }
              />
              <Route
                path="/packages/snowboarding-packages"
                element={
                  <PackagesListPage
                    category="snowboarding"
                    title="Gulmarg Snowboarding Packages"
                    subtitle="Learn edge control or carve deep Himalayan powder with dedicated snowboard coaches."
                  />
                }
              />
              <Route path="/private-ski-lessons" element={<PrivateLessonsPage />} />
              <Route path="/ski-equipment-rental" element={<EquipmentRentalPage />} />
              <Route path="/accommodation" element={<AccommodationPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/about-gulmarg" element={<AboutGulmargPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/booking" element={<BookingPage />} />
              <Route path="/admin" element={<AdminDashboardPage />} />
            </Routes>
          </main>
          <Footer />
          <SkiChatbot />
          <WhatsAppFloat />
        </div>
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;
