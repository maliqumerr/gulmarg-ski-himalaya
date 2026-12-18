import React, { useState } from 'react';
import { Lock, LogOut, Plus, Save, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { GalleryItem, SkiPackage } from '../types';
import { SeoHead } from '../components/SeoHead';

export const AdminDashboardPage: React.FC = () => {
  const {
    isAdmin,
    loginAdmin,
    logoutAdmin,
    packages,
    addPackage,
    updatePackage,
    deletePackage,
    bookings,
    updateBookingStatus,
    gallery,
    addGalleryItem,
    deleteGalleryItem,
    testimonials,
    addTestimonial,
    deleteTestimonial,
    settings,
    updateSettings,
  } = useStore();

  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [tab, setTab] = useState<'bookings' | 'packages' | 'gallery' | 'testimonials' | 'settings'>('bookings');

  const [editingPkg, setEditingPkg] = useState<SkiPackage | null>(null);
  const [newGallery, setNewGallery] = useState({
    title: '',
    category: 'Gulmarg Snow Mountains' as GalleryItem['category'],
    imageUrl: '/images/hero-gulmarg.png',
    alt: '',
  });
  const [newTestimonial, setNewTestimonial] = useState({
    guestName: '',
    origin: '',
    packageTaken: '',
    rating: 5,
    quote: '',
  });
  const [settingsForm, setSettingsForm] = useState(settings);
  const [savedToast, setSavedToast] = useState('');

  const flashSaved = (msg: string) => {
    setSavedToast(msg);
    setTimeout(() => setSavedToast(''), 2500);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await loginAdmin(username, password);
    if (!ok) setLoginError('Invalid credentials. Default: admin / gulmarg2026');
  };

  if (!isAdmin) {
    return (
      <>
        <SeoHead title="Admin Login" description="Authorized administrator login for Gulmarg Ski Himalaya." />
        <div className="min-h-[75vh] flex items-center justify-center bg-[#F8FAFC] px-4">
          <form
            onSubmit={handleLogin}
            className="w-full max-w-md bg-white p-8 rounded-3xl border border-slate-200 shadow-md space-y-5"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#0B2545] text-white flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="font-display font-bold text-2xl text-center text-[#0A192F]">
              Admin Dashboard Login
            </h1>
            {loginError && (
              <p className="text-xs text-rose-600 bg-rose-50 p-3 rounded-xl text-center">
                {loginError}
              </p>
            )}
            <div>
              <label className="block text-xs font-semibold uppercase text-[#64748B] mb-1.5">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#64748B] mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#0B2545] text-white font-semibold text-sm hover:bg-[#06162B] cursor-pointer"
            >
              Sign In
            </button>
          </form>
        </div>
      </>
    );
  }

  return (
    <>
      <SeoHead title="Admin Dashboard" description="Manage Gulmarg Ski Himalaya packages, bookings, gallery, and settings." />
      <div className="min-h-screen bg-[#F8FAFC] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200">
            <div>
              <h1 className="font-display font-bold text-2xl text-[#0A192F]">
                Gulmarg Ski Himalaya — Admin Dashboard
              </h1>
              <p className="text-xs text-[#64748B]">
                Manage packages, pricing, itineraries, bookings, gallery, and site settings.
              </p>
            </div>
            <div className="flex items-center gap-3">
              {savedToast && (
                <span className="text-xs font-semibold text-[#0B2545] bg-[#EBF6F7] px-3 py-1.5 rounded-full">
                  {savedToast}
                </span>
              )}
              <button
                type="button"
                onClick={logoutAdmin}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 text-xs font-semibold text-[#0A192F] hover:bg-slate-50 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" /> Logout
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['bookings', `Bookings (${bookings.length})`],
                ['packages', `Packages & Itineraries (${packages.length})`],
                ['gallery', `Gallery (${gallery.length})`],
                ['testimonials', `Testimonials (${testimonials.length})`],
                ['settings', 'Site & WhatsApp Settings'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold cursor-pointer ${
                  tab === key
                    ? 'bg-[#0B2545] text-white'
                    : 'bg-white text-[#64748B] border border-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* BOOKINGS TAB */}
          {tab === 'bookings' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <h2 className="font-display font-bold text-lg text-[#0A192F]">
                Customer Booking Enquiries
              </h2>
              {bookings.length === 0 ? (
                <p className="text-sm text-[#64748B]">
                  No enquiries submitted yet. Enquiries from the Booking page appear here.
                </p>
              ) : (
                <div className="space-y-4">
                  {bookings.map((b) => (
                    <div
                      key={b.id}
                      className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1 text-sm">
                        <p className="font-bold text-[#0A192F]">
                          {b.fullName} — <span className="text-[#0B2545]">{b.selectedPackage}</span>
                        </p>
                        <p className="text-xs text-[#64748B]">
                          {b.email} • {b.phone} • Guests: {b.guests} • {b.arrivalDate} to{' '}
                          {b.departureDate}
                        </p>
                        {b.additionalRequirements && (
                          <p className="text-xs text-[#0A192F] italic">
                            Note: {b.additionalRequirements}
                          </p>
                        )}
                      </div>
                      <select
                        value={b.status}
                        onChange={(e) =>
                          updateBookingStatus(
                            b.id,
                            e.target.value as typeof b.status
                          )
                        }
                        className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* PACKAGES TAB */}
          {tab === 'packages' && (
            <div className="space-y-6">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setEditingPkg({
                      id: `pkg-${Date.now()}`,
                      slug: `custom-package-${Date.now()}`,
                      name: 'New Gulmarg Ski Package',
                      category: 'beginner',
                      durationDays: 3,
                      durationLabel: '3 Days / 2 Nights',
                      skillLevel: 'Beginner',
                      shortDescription: 'Describe the ski package here.',
                      heroImage: '/images/beginner-skiing.png',
                      dailySchedule: '09:30 AM – 03:30 PM',
                      trainingDetails: 'Training details...',
                      equipmentInfo: 'Skis, boots, poles, helmet.',
                      instructorInfo: 'Dedicated Gulmarg ski instructor.',
                      accommodationInfo: 'Heated alpine hotel.',
                      transportationInfo: 'Optional Srinagar Airport transfer.',
                      included: ['Ski instruction', 'Equipment rental'],
                      excluded: ['Flights'],
                      pricing: {
                        basePricePlaceholder: '₹XX,XXX / $XXX (Editable)',
                        singleOccupancy: '₹XX,XXX',
                        doubleSharing: '₹XX,XXX',
                        groupDiscount: '10% for 4+ guests',
                        seasonalOffer: 'Winter offer',
                        hotelCategory: 'Deluxe Alpine Hotel',
                        guestRange: '1 – 8 Guests',
                      },
                      itinerary: [
                        {
                          day: 1,
                          title: 'Day 1 Title',
                          description: 'Day 1 activities...',
                          schedule: '09:30 AM – 03:30 PM',
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B2545] text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add New Package
                </button>
              </div>

              {editingPkg && (
                <div className="bg-white p-6 rounded-2xl border border-[#0B2545] space-y-4">
                  <h3 className="font-display font-bold text-lg">
                    Editing: {editingPkg.name}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <input
                      value={editingPkg.name}
                      onChange={(e) => setEditingPkg({ ...editingPkg, name: e.target.value })}
                      placeholder="Package Name"
                      className="px-3 py-2 rounded-xl border border-slate-200"
                    />
                    <input
                      value={editingPkg.pricing.basePricePlaceholder}
                      onChange={(e) =>
                        setEditingPkg({
                          ...editingPkg,
                          pricing: { ...editingPkg.pricing, basePricePlaceholder: e.target.value },
                        })
                      }
                      placeholder="Base Price"
                      className="px-3 py-2 rounded-xl border border-slate-200"
                    />
                    <input
                      value={editingPkg.pricing.hotelCategory}
                      onChange={(e) =>
                        setEditingPkg({
                          ...editingPkg,
                          pricing: { ...editingPkg.pricing, hotelCategory: e.target.value },
                        })
                      }
                      placeholder="Hotel Category"
                      className="px-3 py-2 rounded-xl border border-slate-200"
                    />
                    <input
                      value={editingPkg.pricing.seasonalOffer}
                      onChange={(e) =>
                        setEditingPkg({
                          ...editingPkg,
                          pricing: { ...editingPkg.pricing, seasonalOffer: e.target.value },
                        })
                      }
                      placeholder="Seasonal Offer"
                      className="px-3 py-2 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase text-[#64748B]">
                      Daily Itinerary
                    </p>
                    {editingPkg.itinerary.map((d, idx) => (
                      <div key={d.day} className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                        <input
                          value={d.title}
                          onChange={(e) => {
                            const next = [...editingPkg.itinerary];
                            next[idx] = { ...d, title: e.target.value };
                            setEditingPkg({ ...editingPkg, itinerary: next });
                          }}
                          className="px-3 py-2 rounded-lg border border-slate-200"
                        />
                        <input
                          value={d.description}
                          onChange={(e) => {
                            const next = [...editingPkg.itinerary];
                            next[idx] = { ...d, description: e.target.value };
                            setEditingPkg({ ...editingPkg, itinerary: next });
                          }}
                          className="sm:col-span-2 px-3 py-2 rounded-lg border border-slate-200"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        if (packages.some((p) => p.id === editingPkg.id)) {
                          updatePackage(editingPkg);
                        } else {
                          addPackage(editingPkg);
                        }
                        setEditingPkg(null);
                        flashSaved('Package saved!');
                      }}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0B2545] text-white text-xs font-semibold cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" /> Save Package
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingPkg(null)}
                      className="px-5 py-2.5 rounded-full border border-slate-200 text-xs font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="bg-white p-5 rounded-2xl border border-slate-200 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-bold text-sm text-[#0A192F]">{pkg.name}</p>
                      <p className="text-xs text-[#64748B]">
                        {pkg.durationLabel} • {pkg.pricing.basePricePlaceholder}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingPkg(pkg)}
                        className="px-3 py-1.5 rounded-lg bg-[#EBF6F7] text-[#0B2545] text-xs font-semibold cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deletePackage(pkg.id);
                          flashSaved('Package deleted');
                        }}
                        className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* GALLERY TAB */}
          {tab === 'gallery' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  value={newGallery.title}
                  onChange={(e) => setNewGallery({ ...newGallery, title: e.target.value })}
                  placeholder="Image Title"
                  className="px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  value={newGallery.imageUrl}
                  onChange={(e) => setNewGallery({ ...newGallery, imageUrl: e.target.value })}
                  placeholder="Image URL"
                  className="px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  value={newGallery.alt}
                  onChange={(e) => setNewGallery({ ...newGallery, alt: e.target.value })}
                  placeholder="Alt Text (SEO)"
                  className="px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newGallery.title) return;
                    addGalleryItem({
                      ...newGallery,
                      id: `g-${Date.now()}`,
                      type: 'image',
                      alt: newGallery.alt || newGallery.title,
                    });
                    setNewGallery({ ...newGallery, title: '', alt: '' });
                    flashSaved('Gallery item added');
                  }}
                  className="px-4 py-2 rounded-xl bg-[#0B2545] text-white text-xs font-semibold cursor-pointer"
                >
                  Add Photo
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {gallery.map((g) => (
                  <div key={g.id} className="relative rounded-xl overflow-hidden border border-slate-200">
                    <img src={g.imageUrl} alt={g.alt} className="w-full h-32 object-cover" />
                    <div className="p-2 flex items-center justify-between text-xs">
                      <span className="truncate font-medium">{g.title}</span>
                      <button
                        type="button"
                        onClick={() => deleteGalleryItem(g.id)}
                        className="text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TESTIMONIALS TAB */}
          {tab === 'testimonials' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  value={newTestimonial.guestName}
                  onChange={(e) => setNewTestimonial({ ...newTestimonial, guestName: e.target.value })}
                  placeholder="Guest Name"
                  className="px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  value={newTestimonial.origin}
                  onChange={(e) => setNewTestimonial({ ...newTestimonial, origin: e.target.value })}
                  placeholder="City / Country"
                  className="px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  value={newTestimonial.quote}
                  onChange={(e) => setNewTestimonial({ ...newTestimonial, quote: e.target.value })}
                  placeholder="Review Quote"
                  className="px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newTestimonial.guestName) return;
                    addTestimonial({
                      ...newTestimonial,
                      id: `t-${Date.now()}`,
                      packageTaken: newTestimonial.packageTaken || 'Beginner Ski Package',
                    });
                    setNewTestimonial({ guestName: '', origin: '', packageTaken: '', rating: 5, quote: '' });
                    flashSaved('Testimonial added');
                  }}
                  className="px-4 py-2 rounded-xl bg-[#0B2545] text-white text-xs font-semibold cursor-pointer"
                >
                  Add Testimonial
                </button>
              </div>
              <div className="space-y-3">
                {testimonials.map((t) => (
                  <div key={t.id} className="p-4 rounded-xl bg-[#F8FAFC] flex justify-between items-center">
                    <div>
                      <p className="font-bold text-sm">{t.guestName} ({t.origin})</p>
                      <p className="text-xs text-[#64748B] italic">“{t.quote}”</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteTestimonial(t.id)}
                      className="text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SETTINGS TAB */}
          {tab === 'settings' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
              <h2 className="font-display font-bold text-lg text-[#0A192F]">
                Homepage, Contact &amp; WhatsApp Settings
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <label className="block text-xs font-semibold text-[#64748B] mb-1">
                    Hero Heading
                  </label>
                  <input
                    value={settingsForm.heroHeading}
                    onChange={(e) => setSettingsForm({ ...settingsForm, heroHeading: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#64748B] mb-1">
                    Hero Subtitle
                  </label>
                  <input
                    value={settingsForm.heroSubtitle}
                    onChange={(e) => setSettingsForm({ ...settingsForm, heroSubtitle: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#64748B] mb-1">
                    WhatsApp Number (with country code)
                  </label>
                  <input
                    value={settingsForm.whatsappNumber}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#64748B] mb-1">
                    Contact Email
                  </label>
                  <input
                    value={settingsForm.email}
                    onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  updateSettings(settingsForm);
                  flashSaved('Settings updated!');
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B2545] text-white text-xs font-semibold cursor-pointer"
              >
                <Save className="w-4 h-4" /> Save Settings
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
