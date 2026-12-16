import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Lenis from 'lenis';
import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import Header from './components/Header';
import MobileStickyBar from './components/MobileStickyBar';
import ScrollToTopButton from './components/ScrollToTopButton';
import SplashScreen from './components/SplashScreen';

const HomePage = lazy(() => import('./pages/HomePage'));
const SelfDrivePage = lazy(() => import('./pages/SelfDrivePage'));
const SelfDriveDetailPage = lazy(() => import('./pages/SelfDriveDetailPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const FleetPage = lazy(() => import('./pages/FleetPage'));
const VehicleDetailPage = lazy(() => import('./pages/VehicleDetailPage'));
const PackagesPage = lazy(() => import('./pages/PackagesPage'));
const PackageDetailPage = lazy(() => import('./pages/PackageDetailPage'));
const DestinationsPage = lazy(() => import('./pages/DestinationsPage'));
const DestinationDetailPage = lazy(() => import('./pages/DestinationDetailPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const BookingPage = lazy(() => import('./pages/BookingPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const AdminLogin = lazy(() => import('./admin/AdminLogin'));
const AdminProtectedRoute = lazy(() => import('./admin/AdminProtectedRoute'));
const AdminLayout = lazy(() => import('./admin/AdminLayout'));
const AdminDashboard = lazy(() => import('./admin/AdminDashboard'));
const AdminTours = lazy(() => import('./admin/AdminTours'));
const AdminFleets = lazy(() => import('./admin/AdminFleets'));
const AdminSelfDriveFleets = lazy(() => import('./admin/AdminSelfDriveFleets'));
const AdminDestinations = lazy(() => import('./admin/AdminDestinations'));
const AdminSettings = lazy(() => import('./admin/AdminSettings'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25 }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/self-drive" element={<SelfDrivePage />} />
          <Route path="/self-drive/:slug" element={<SelfDriveDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/fleet" element={<FleetPage />} />
          <Route path="/fleet/:slug" element={<VehicleDetailPage />} />
          <Route path="/packages" element={<PackagesPage />} />
          <Route path="/packages/:slug" element={<PackageDetailPage />} />
          <Route path="/destinations" element={<DestinationsPage />} />
          <Route path="/destinations/:slug" element={<DestinationDetailPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/legal/:type" element={<LegalPage />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="tours" element={<AdminTours />} />
              <Route path="fleets" element={<AdminFleets />} />
              <Route path="self-drive-fleets" element={<AdminSelfDriveFleets />} />
              <Route path="destinations" element={<AdminDestinations />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>
          </Route>
          <Route path="*" element={<HomePage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function AppShell() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <>
      <ScrollToTop />
      {!isAdmin && <SplashScreen />}
      {!isAdmin && <CustomCursor />}
      {!isAdmin && <Header />}
      <main className="min-h-screen">
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center bg-[#FFF9EE]">
              <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#C9A45C] border-t-transparent" />
            </div>
          }
        >
          <AnimatedRoutes />
        </Suspense>
      </main>
      {!isAdmin && <Footer />}
      {!isAdmin && <ScrollToTopButton />}
      {!isAdmin && <MobileStickyBar />}
    </>
  );
}

export default function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });
    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <DataProvider>
          <BrowserRouter>
            <AppShell />
          </BrowserRouter>
        </DataProvider>
      </AuthProvider>
    </MotionConfig>
  );
}
