import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Compass,
  Mountain,
  ShieldCheck,
  Snowflake,
  Star,
  Users,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SeoHead } from '../components/SeoHead';

const FAQS = [
  {
    q: 'Do I need prior skiing experience for the Beginner Ski Packages?',
    a: 'Not at all. Our 3-Day, 5-Day, and 7-Day Beginner Ski Packages are specifically designed for first-time skiers. Our instructors start with equipment fitting, balance, and flat-ground gliding before progressing to snowplough turns.',
  },
  {
    q: 'When is the best time to ski in Gulmarg, Kashmir?',
    a: 'The main winter ski season in Gulmarg runs from late December through early April, with peak powder snow typically between January and March.',
  },
  {
    q: 'Is ski equipment included in the packages?',
    a: 'Yes. All our ski and snowboard packages include fitted skis or snowboards, boots, poles, and safety helmets.',
  },
  {
    q: 'How do I reach Gulmarg from Srinagar Airport?',
    a: 'Gulmarg is approximately 55 km (around 2 hours) from Srinagar International Airport (SXR). We can arrange private winter-ready 4x4 transfers on request.',
  },
];

export const HomePage: React.FC = () => {
  const { settings, packages, testimonials, gallery, buildWhatsAppUrl } = useStore();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let rafId: number;
    const onScroll = () => {
      rafId = requestAnimationFrame(() => setScrollY(window.scrollY));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const featuredPackages = packages.filter((p) => p.featured).slice(0, 3);
  const beginnerPackages = packages.filter((p) => p.category === 'beginner');

  return (
    <>
      <SeoHead
        title="Experience the Magic of Skiing in Gulmarg"
        description="Discover Kashmir's Winter Wonderland with Gulmarg Ski Himalaya. Beginner ski courses, intermediate & advanced ski packages, snowboarding, and private lessons in Gulmarg, India."
      />

      {/* 1. HERO SECTION */}
      <section
        className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-[#0A192F]"
        style={{ perspective: '1200px' }}
      >
        <img
          src="/images/hero-bg.jpg"
          alt="Gulmarg Himalayan snow peaks at blue hour"
          style={{
            transform: `translate3d(0, ${scrollY * 0.28}px, 0) scale(${1 + scrollY * 0.0002})`,
          }}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-85 will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A192F]/70 via-[#0A192F]/45 to-[#0A192F]/85" />

        <div
          style={{ transform: `translate3d(0, ${scrollY * -0.14}px, 0)` }}
          className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center text-white animate-fade-in-up will-change-transform"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs sm:text-sm font-medium tracking-wider uppercase text-[#A8DADC] mb-6">
            <Snowflake className="w-4 h-4" />
            Gulmarg • Kashmir • Himalayas
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.08] mb-6">
            {settings.heroHeading}
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-slate-200 max-w-2xl mx-auto font-light leading-relaxed mb-10">
            {settings.heroSubtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/packages/beginner-ski-packages"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#0B2545] text-white font-semibold text-base hover:bg-[#06162B] transition-all shadow-lg hover:shadow-xl"
            >
              Explore Packages
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/booking"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-[#0A192F] font-semibold text-base hover:bg-[#EBF6F7] transition-all shadow-lg"
            >
              Book Your Adventure
            </Link>
          </div>
        </div>
      </section>

      {/* 2. OUR SKI EXPERIENCES */}
      <section className="py-20 bg-transparent text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8DADC]">
              Alpine Disciplines
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-2">
              Our Ski Experiences
            </h2>
            <p className="text-slate-200 mt-3">
              From gentle first-time nursery slopes to high-altitude Apharwat powder bowls, every
              experience is tailored to your pace.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Beginner Ski Courses',
                desc: 'Structured 3, 5, and 7-day programs on gentle groomed meadows.',
                to: '/packages/beginner-ski-packages',
                img: '/images/beginner-cover.jpg',
              },
              {
                title: 'Intermediate & Carving',
                desc: 'Refine parallel turns and explore Kongdori Phase 1 trails.',
                to: '/packages/intermediate-ski-packages',
                img: '/images/intermediate-cover.jpg',
              },
              {
                title: 'Advanced & Powder',
                desc: 'Guided freeride descents from Apharwat Peak (4,390m).',
                to: '/packages/advanced-ski-packages',
                img: '/images/advanced-cover.jpg',
              },
              {
                title: 'Snowboarding',
                desc: 'Edge control, carving, and fresh Himalayan powder riding.',
                to: '/packages/snowboarding-packages',
                img: '/images/snowboarding-cover.jpg',
              },
            ].map((exp) => (
              <Link
                key={exp.title}
                to={exp.to}
                className="group rounded-2xl overflow-hidden glass-card hover:bg-white/15 transition-all flex flex-col"
              >
                <div className="h-60 overflow-hidden">
                  <img
                    src={exp.img}
                    alt={exp.title}
                    className="w-full h-full object-cover object-[center_35%] group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-[#A8DADC]">
                      {exp.title}
                    </h3>
                    <p className="text-sm text-slate-200 mt-2 leading-relaxed">{exp.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A8DADC] mt-4">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. POPULAR SKI PACKAGES */}
      <section className="py-20 bg-[#0A192F]/35 backdrop-blur-xs text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8DADC]">
                Curated Winter Stays
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-2">
                Popular Ski Packages
              </h2>
            </div>
            <Link
              to="/packages"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#A8DADC] hover:text-white hover:underline"
            >
              View All Packages <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="glass-card rounded-2xl overflow-hidden hover:bg-white/15 transition-all flex flex-col"
            >
                <div className="relative h-56">
                  <img
                    src={pkg.heroImage}
                    alt={pkg.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0B2545] text-white text-xs font-semibold">
                    {pkg.durationLabel}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#A8DADC]">
                      {pkg.skillLevel}
                    </p>
                    <h3 className="font-display font-bold text-xl text-white mt-1">
                      {pkg.name}
                    </h3>
                    <p className="text-sm text-slate-200 mt-3 leading-relaxed">
                      {pkg.shortDescription}
                    </p>
                  </div>
                  <div className="mt-6 pt-5 border-t border-white/15 flex items-center justify-end gap-3">
                    <Link
                      to={`/packages/beginner-ski-packages`}
                      className="px-5 py-2.5 rounded-full bg-[#A8DADC] text-[#0A192F] text-xs font-bold hover:bg-white transition-colors shadow-sm"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BEGINNER SKI COURSES HIGHLIGHT */}
      <section className="py-20 bg-[#0B2545] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8DADC]">
              Flagship Learning Programs
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl mt-2">
              Beginner Ski Courses in Gulmarg
            </h2>
            <p className="text-slate-200 mt-4 leading-relaxed">
              Never skied before? Our 3-Day, 5-Day, and 7-Day Beginner Ski Packages combine
              patient local instructors, modern fitted equipment, and comfortable alpine stays.
            </p>
            <ul className="mt-6 space-y-3">
              {beginnerPackages.map((bp) => (
                <li key={bp.id} className="flex items-center gap-3 text-sm sm:text-base">
                  <CheckCircle2 className="w-5 h-5 text-[#A8DADC] shrink-0" />
                  <span>
                    <strong>{bp.name}</strong> — {bp.durationLabel}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/packages/beginner-ski-packages"
                className="px-7 py-3.5 rounded-full bg-white text-[#0B2545] font-semibold text-sm hover:bg-[#EBF6F7] transition-colors"
              >
                Compare Beginner Packages
              </Link>
              <Link
                to="/booking"
                className="px-7 py-3.5 rounded-full border border-white/40 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
              >
                Enquire Now
              </Link>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/15">
            <img
              src="/images/gallery/1.jpeg"
              alt="Beginner ski course in Gulmarg Kashmir"
              className="w-full h-96 object-cover"
            />
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE GULMARG SKI HIMALAYA & INSTRUCTORS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B2545]">
              The Himalayan Standard
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A192F] mt-2">
              Why Choose Gulmarg Ski Himalaya?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: 'Professional Ski Instructors',
                desc: 'Patient, English-speaking local Gulmarg instructors who know every slope, snow condition, and safety line.',
              },
              {
                icon: ShieldCheck,
                title: 'Safety-First Mountain Culture',
                desc: 'Well-maintained equipment, fitted helmets, and structured progression tailored to your comfort level.',
              },
              {
                icon: Compass,
                title: 'Seamless Kashmir Hospitality',
                desc: 'From Srinagar Airport 4x4 transfers to warm alpine hotels and Gondola coordination, we handle every detail.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-8 rounded-2xl bg-[#F8FAFC] border border-slate-200/80"
              >
                <div className="w-12 h-12 rounded-xl bg-[#EBF6F7] text-[#0B2545] flex items-center justify-center mb-5">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-xl text-[#0A192F]">{item.title}</h3>
                <p className="text-sm text-[#64748B] mt-3 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. GUEST TESTIMONIALS */}
      <section className="py-20 bg-[#EBF6F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B2545]">
              Guest Stories
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A192F] mt-2">
              Memorable Mountain Adventures
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-white p-7 rounded-2xl shadow-xs border border-slate-200/70 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 text-amber-500 mb-4">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-[#0A192F] leading-relaxed italic">“{t.quote}”</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <p className="font-bold text-sm text-[#0A192F]">{t.guestName}</p>
                  <p className="text-xs text-[#64748B]">
                    {t.origin} • {t.packageTaken}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PHOTO GALLERY PREVIEW */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B2545]">
                Visual Journey
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A192F] mt-2">
                Gulmarg Photo Gallery
              </h2>
            </div>
            <Link to="/gallery" className="text-sm font-semibold text-[#0B2545] hover:underline">
              Explore Full Gallery →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {gallery.slice(0, 4).map((g) => (
              <Link
                key={g.id}
                to="/gallery"
                className="group relative h-56 rounded-2xl overflow-hidden"
              >
                <img
                  src={g.imageUrl}
                  alt={g.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-4">
                  <span className="text-white text-xs font-semibold">{g.title}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B2545]">
              Plan With Clarity
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A192F] mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <div
                key={faq.q}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-semibold text-[#0A192F] cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#64748B] transition-transform ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-sm text-[#64748B] leading-relaxed">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONTACT & BOOKING CTA */}
      <section className="py-20 bg-[#0A192F] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Mountain className="w-10 h-10 text-[#A8DADC] mx-auto mb-4" />
          <h2 className="font-display font-bold text-3xl sm:text-4xl">
            Ready to Ski the Himalayas?
          </h2>
          <p className="text-slate-300 mt-4 max-w-xl mx-auto">
            Send us your preferred dates and group size. Our Gulmarg team will craft a tailored
            skiing or snowboarding itinerary for you.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/booking"
              className="px-8 py-4 rounded-full bg-[#0B2545] text-white font-semibold hover:bg-[#06162B] transition-colors"
            >
              Submit Booking Enquiry
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-[#25D366] text-white font-semibold hover:bg-[#1ebe5d] transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
