import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  BookingEnquiry,
  GalleryItem,
  SiteSettings,
  SkiPackage,
  Testimonial,
} from '../types';
import {
  DEFAULT_SITE_SETTINGS,
  INITIAL_GALLERY,
  INITIAL_PACKAGES,
  INITIAL_TESTIMONIALS,
} from '../data/seedData';

interface StoreContextType {
  packages: SkiPackage[];
  bookings: BookingEnquiry[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  settings: SiteSettings;
  isAdmin: boolean;
  loginAdmin: (username: string, password: string) => Promise<boolean>;
  logoutAdmin: () => void;
  addPackage: (pkg: SkiPackage) => void;
  updatePackage: (pkg: SkiPackage) => void;
  deletePackage: (id: string) => void;
  submitBooking: (
    booking: Omit<BookingEnquiry, 'id' | 'status' | 'createdAt'>
  ) => Promise<BookingEnquiry>;
  updateBookingStatus: (id: string, status: BookingEnquiry['status']) => void;
  addGalleryItem: (item: GalleryItem) => void;
  deleteGalleryItem: (id: string) => void;
  addTestimonial: (t: Testimonial) => void;
  deleteTestimonial: (id: string) => void;
  updateSettings: (next: Partial<SiteSettings>) => void;
  buildWhatsAppUrl: (packageName?: string) => string;
}

const StoreContext = createContext<StoreContextType | null>(null);

const STORAGE_KEY = 'gsh_store_v3';

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [packages, setPackages] = useState<SkiPackage[]>(INITIAL_PACKAGES);
  const [bookings, setBookings] = useState<BookingEnquiry[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>(INITIAL_GALLERY);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [isAdmin, setIsAdmin] = useState<boolean>(
    () => sessionStorage.getItem('gsh_admin') === 'true'
  );

  // Load from localStorage first, then hydrate from backend API if available
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.packages) setPackages(parsed.packages);
        if (parsed.bookings) setBookings(parsed.bookings);
        if (parsed.gallery) setGallery(parsed.gallery);
        if (parsed.testimonials) setTestimonials(parsed.testimonials);
        if (parsed.settings) setSettings(parsed.settings);
      }
    } catch {
      // ignore storage errors
    }

    fetch('/api/state')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        if (data.packages) setPackages(data.packages);
        if (data.bookings) setBookings(data.bookings);
        if (data.gallery) setGallery(data.gallery);
        if (data.testimonials) setTestimonials(data.testimonials);
        if (data.settings) setSettings(data.settings);
      })
      .catch(() => {
        // Offline / Vite-only mode uses localStorage seamlessly
      });
  }, []);

  const persist = (next: {
    packages?: SkiPackage[];
    bookings?: BookingEnquiry[];
    gallery?: GalleryItem[];
    testimonials?: Testimonial[];
    settings?: SiteSettings;
  }) => {
    const merged = {
      packages: next.packages ?? packages,
      bookings: next.bookings ?? bookings,
      gallery: next.gallery ?? gallery,
      testimonials: next.testimonials ?? testimonials,
      settings: next.settings ?? settings,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    fetch('/api/state/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(merged),
    }).catch(() => {});
  };

  const loginAdmin = async (username: string, password: string): Promise<boolean> => {
    const cleanUser = username.trim();
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: cleanUser, password }),
      });
      if (res.ok) {
        const data = await res.json().catch(() => null);
        if (data?.ok) {
          setIsAdmin(true);
          sessionStorage.setItem('gsh_admin', 'true');
          return true;
        }
      }
    } catch {
      // Fallback for static / Vercel hosting
    }
    if (cleanUser === 'musa01' && password === 'gulmargskiking') {
      setIsAdmin(true);
      sessionStorage.setItem('gsh_admin', 'true');
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdmin(false);
    sessionStorage.removeItem('gsh_admin');
  };

  const addPackage = (pkg: SkiPackage) => {
    const next = [pkg, ...packages];
    setPackages(next);
    persist({ packages: next });
  };

  const updatePackage = (pkg: SkiPackage) => {
    const next = packages.map((p) => (p.id === pkg.id ? pkg : p));
    setPackages(next);
    persist({ packages: next });
  };

  const deletePackage = (id: string) => {
    const next = packages.filter((p) => p.id !== id);
    setPackages(next);
    persist({ packages: next });
  };

  const submitBooking = async (
    booking: Omit<BookingEnquiry, 'id' | 'status' | 'createdAt'>
  ): Promise<BookingEnquiry> => {
    const localRecord: BookingEnquiry = {
      ...booking,
      id: `enq-${Date.now()}`,
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    // Send email notification to info@gulmargskihimalaya.com (with 4s timeout so UI never hangs)
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 4000);
      await fetch('https://formsubmit.co/ajax/info@gulmargskihimalaya.com', {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: booking.fullName,
          email: booking.email,
          _replyto: booking.email,
          _subject: `New Inquiry for: ${booking.selectedPackage}`,
          _captcha: 'false',
          _template: 'table',
          'Full Name': booking.fullName,
          'Email Address': booking.email,
          'Phone Number': booking.phone,
          'WhatsApp Number': booking.whatsapp || 'Same as phone',
          'Selected Package': booking.selectedPackage,
          'Arrival Date': booking.arrivalDate,
          'Departure Date': booking.departureDate,
          'Number of Guests': booking.guests,
          'Skiing Experience': booking.experienceLevel,
          'Accommodation Preference': booking.accommodationPreference,
          'Additional Requirements': booking.additionalRequirements || 'None',
        }),
      });
      clearTimeout(timeout);
    } catch {
      // ignore network/timeout errors so booking still saves locally
    }

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(booking),
      });
      if (res.ok) {
        const saved = await res.json();
        const next = [saved, ...bookings];
        setBookings(next);
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ packages, bookings: next, gallery, testimonials, settings })
        );
        return saved;
      }
    } catch {
      // fallback
    }
    const next = [localRecord, ...bookings];
    setBookings(next);
    persist({ bookings: next });
    return localRecord;
  };

  const updateBookingStatus = (id: string, status: BookingEnquiry['status']) => {
    const next = bookings.map((b) => (b.id === id ? { ...b, status } : b));
    setBookings(next);
    persist({ bookings: next });
  };

  const addGalleryItem = (item: GalleryItem) => {
    const next = [item, ...gallery];
    setGallery(next);
    persist({ gallery: next });
  };

  const deleteGalleryItem = (id: string) => {
    const next = gallery.filter((g) => g.id !== id);
    setGallery(next);
    persist({ gallery: next });
  };

  const addTestimonial = (t: Testimonial) => {
    const next = [t, ...testimonials];
    setTestimonials(next);
    persist({ testimonials: next });
  };

  const deleteTestimonial = (id: string) => {
    const next = testimonials.filter((t) => t.id !== id);
    setTestimonials(next);
    persist({ testimonials: next });
  };

  const updateSettings = (nextPartial: Partial<SiteSettings>) => {
    const next = { ...settings, ...nextPartial };
    setSettings(next);
    persist({ settings: next });
  };

  const buildWhatsAppUrl = (packageName?: string) => {
    const cleanPhone = settings.whatsappNumber.replace(/[^\d]/g, '');
    const msg = packageName
      ? `Hello Gulmarg Ski Himalaya! I am interested in the "${packageName}". Could you please share availability and details?`
      : `Hello Gulmarg Ski Himalaya! I would like to enquire about skiing packages in Gulmarg, Kashmir.`;
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <StoreContext.Provider
      value={{
        packages,
        bookings,
        gallery,
        testimonials,
        settings,
        isAdmin,
        loginAdmin,
        logoutAdmin,
        addPackage,
        updatePackage,
        deletePackage,
        submitBooking,
        updateBookingStatus,
        addGalleryItem,
        deleteGalleryItem,
        addTestimonial,
        deleteTestimonial,
        updateSettings,
        buildWhatsAppUrl,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
