import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SeoHead } from '../components/SeoHead';

export const BookingPage: React.FC = () => {
  const { packages, submitBooking, buildWhatsAppUrl } = useStore();
  const [searchParams] = useSearchParams();
  const initialPkg = searchParams.get('package') || packages[0]?.name || '';

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    whatsapp: '',
    selectedPackage: initialPkg,
    arrivalDate: '',
    departureDate: '',
    guests: 2,
    experienceLevel: 'First-Time / Beginner',
    accommodationPreference: 'Deluxe Alpine Hotel (Double Sharing)',
    additionalRequirements: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submitBooking(form);
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Booking & Enquiry"
        description="Book your Gulmarg ski package or send a custom enquiry to Gulmarg Ski Himalaya."
      />

      <section className="py-16 bg-[#0A192F] text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8DADC]">
            Plan Your Winter Trip
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl mt-2">
            Booking &amp; Enquiry
          </h1>
          <p className="text-slate-300 mt-3">
            Share your dates and preferences below. Our Gulmarg team will respond promptly with
            availability and a tailored itinerary.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {submitted ? (
            <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm text-center space-y-5">
              <CheckCircle2 className="w-16 h-16 text-[#0B2545] mx-auto" />
              <h2 className="font-display font-bold text-3xl text-[#0A192F]">
                Enquiry Submitted Successfully!
              </h2>
              <p className="text-[#64748B] max-w-md mx-auto">
                Thank you, <strong>{form.fullName}</strong>. Your enquiry for{' '}
                <strong>{form.selectedPackage}</strong> has been saved. Our team will reach out
                shortly.
              </p>
              <div className="pt-4 flex flex-wrap justify-center gap-4">
                <a
                  href={buildWhatsAppUrl(form.selectedPackage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] text-white font-semibold text-sm hover:bg-[#1ebe5d]"
                >
                  <MessageCircle className="w-4 h-4" />
                  Continue on WhatsApp
                </a>
                <a
                  href={`mailto:info@gulmargskihimalaya.com?subject=${encodeURIComponent(
                    `New Inquiry for: ${form.selectedPackage}`
                  )}&body=${encodeURIComponent(
                    `Full Name: ${form.fullName}\nEmail: ${form.email}\nPhone: ${form.phone}\nWhatsApp: ${form.whatsapp}\nPackage: ${form.selectedPackage}\nArrival: ${form.arrivalDate}\nDeparture: ${form.departureDate}\nGuests: ${form.guests}\nExperience: ${form.experienceLevel}\nAccommodation: ${form.accommodationPreference}\nNotes: ${form.additionalRequirements}`
                  )}`}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0B2545] text-white font-semibold text-sm hover:bg-[#06162B]"
                >
                  Send via Email App
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-7 py-3.5 rounded-full border border-slate-300 text-sm font-semibold text-[#0A192F] hover:bg-slate-50 cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/80 shadow-sm space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0B2545] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0B2545] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 ..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0B2545] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                    WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    value={form.whatsapp}
                    onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                    placeholder="Same as phone or alternate"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0B2545] text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                  Select Package *
                </label>
                <select
                  value={form.selectedPackage}
                  onChange={(e) => setForm({ ...form, selectedPackage: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0B2545] text-sm bg-white"
                >
                  {packages.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name} ({p.durationLabel})
                    </option>
                  ))}
                  <option value="Private Ski Lessons">Private Ski Lessons</option>
                  <option value="Ski Equipment Rental">Ski Equipment Rental Only</option>
                  <option value="Custom Gulmarg Itinerary">Custom Gulmarg Itinerary</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                    Arrival Date *
                  </label>
                  <input
                    required
                    type="date"
                    value={form.arrivalDate}
                    onChange={(e) => setForm({ ...form, arrivalDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0B2545] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                    Departure Date *
                  </label>
                  <input
                    required
                    type="date"
                    value={form.departureDate}
                    onChange={(e) => setForm({ ...form, departureDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0B2545] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                    Number of Guests *
                  </label>
                  <input
                    required
                    type="number"
                    min={1}
                    max={30}
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0B2545] text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                    Skiing Experience
                  </label>
                  <select
                    value={form.experienceLevel}
                    onChange={(e) => setForm({ ...form, experienceLevel: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0B2545] text-sm bg-white"
                  >
                    <option>First-Time / Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced / Freeride</option>
                    <option>Snowboarder</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                    Accommodation Preference
                  </label>
                  <select
                    value={form.accommodationPreference}
                    onChange={(e) =>
                      setForm({ ...form, accommodationPreference: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0B2545] text-sm bg-white"
                  >
                    <option>Deluxe Alpine Hotel (Double Sharing)</option>
                    <option>Deluxe Alpine Hotel (Single Occupancy)</option>
                    <option>Boutique / Luxury Mountain Resort</option>
                    <option>Standard Cozy Lodge</option>
                    <option>No Accommodation Needed</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                  Additional Requirements
                </label>
                <textarea
                  rows={4}
                  value={form.additionalRequirements}
                  onChange={(e) =>
                    setForm({ ...form, additionalRequirements: e.target.value })
                  }
                  placeholder="Airport transfer needs, shoe/ski sizes, dietary notes, or questions..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0B2545] text-sm"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-4 rounded-full bg-[#0B2545] text-white font-semibold text-sm hover:bg-[#06162B] transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? 'Submitting...' : 'Submit Enquiry'}
                </button>
                <a
                  href={buildWhatsAppUrl(form.selectedPackage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#25D366] text-white font-semibold text-sm hover:bg-[#1ebe5d] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Enquiry
                </a>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
};
