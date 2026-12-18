import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, MapPin, MessageCircle, Mountain, Phone, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SeoHead } from '../components/SeoHead';

export const AboutPage: React.FC = () => (
  <>
    <SeoHead
      title="About Us | Gulmarg Ski Himalaya"
      description="Learn about Gulmarg Ski Himalaya, founded by Musadiq Mushtaq and co-founded by Mushtaq Khan (Since 1999), our ski school in Gulmarg, and our mission."
    />
    <section className="py-20 bg-[#0A192F] text-white text-center">
      <div className="max-w-3xl mx-auto px-4">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8DADC]">Since 1999 • Who We Are</span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl mt-2">
          About Gulmarg Ski Himalaya
        </h1>
      </div>
    </section>
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4 space-y-10 text-[#0A192F] leading-relaxed">
        <div className="space-y-4">
          <h2 className="font-display font-bold text-3xl">Our Story, Founders &amp; Ski School</h2>
          <p className="text-base text-[#64748B]">
            <strong>Gulmarg Ski Himalaya</strong> (est. 1999) is a premier skiing, snowboarding,
            and mountain guiding team based in Gulmarg, Kashmir, India. Founded by{' '}
            <strong>Musadiq Mushtaq</strong> (Founder &amp; Backcountry Ski Instructor) and
            co-founded by <strong>Mushtaq Khan</strong> (Co-Founder &amp; Senior Backcountry Ski
            Guide with 30 years of mountain experience), our ski school in Gulmarg welcomes
            beginners, families, and international freeriders to the Pir Panjal Himalayas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
            <ShieldCheck className="w-7 h-7 text-[#0B2545] mb-3" />
            <h3 className="font-display font-bold text-lg mb-2">Role of a Ski Guide in Gulmarg</h3>
            <p className="text-sm text-[#64748B]">
              A local Gulmarg ski guide reads snowpack conditions, selects safe powder lines,
              navigates Apharwat bowls and tree glades, and coaches your technique every run.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
            <Mountain className="w-7 h-7 text-[#0B2545] mb-3" />
            <h3 className="font-display font-bold text-lg mb-2">Ski School in Gulmarg</h3>
            <p className="text-sm text-[#64748B]">
              Structured 3-Day, 5-Day, and 7-Day Beginner Ski Courses, Private Lessons, and
              Snowboarding programs taught by experienced local Kashmiri instructors.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
            <CheckCircle2 className="w-7 h-7 text-[#0B2545] mb-3" />
            <h3 className="font-display font-bold text-lg mb-2">Our Team</h3>
            <p className="text-sm text-[#64748B] mb-3">
              Meet our founders, backcountry specialists, and ski &amp; snowboard instructors.
            </p>
            <Link to="/our-guides" className="text-xs font-bold text-[#0B2545] hover:underline">
              Meet Our Guides →
            </Link>
          </div>
        </div>
      </div>
    </section>
  </>
);

export const AboutGulmargPage: React.FC = () => (
  <>
    <SeoHead
      title="Gulmarg Ski Resort Guide | Gondola, Climate, Heli-Ski & Winter"
      description="Complete guide to Gulmarg Ski Resort: how to reach Gulmarg Gondola, winter climate, heli-skiing, what to expect, and ski packages."
    />
    <section className="py-20 bg-[#0A192F] text-white text-center">
      <div className="max-w-3xl mx-auto px-4">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8DADC]">
          Kashmir Winter Tourism
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl mt-2">
          Gulmarg Ski Resort Guide
        </h1>
      </div>
    </section>
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 space-y-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <img
            src="/images/apharwat-map.jpg"
            alt="Apharwat Peak and Gulmarg Gondola Map"
            className="rounded-3xl shadow-lg w-full h-80 object-cover"
          />
          <div className="space-y-4">
            <h2 className="font-display font-bold text-3xl text-[#0A192F]">
              Gulmarg Ski Resort &amp; How to Reach Gondola
            </h2>
            <p className="text-sm text-[#64748B] leading-relaxed">
              Located at 2,650m in the Pir Panjal range of Kashmir, Gulmarg is ~55 km (2 hours)
              from Srinagar International Airport (SXR) via Tangmarg. The{' '}
              <strong>Gulmarg Gondola</strong> ascends from the base station to{' '}
              <strong>Kongdori (Phase 1, ~3,100m)</strong> and{' '}
              <strong>Apharwat Peak (Phase 2, ~3,950m–4,267m)</strong>.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/packages/beginner-ski-packages"
                className="px-6 py-3 rounded-full bg-[#0B2545] text-white text-sm font-semibold"
              >
                Explore Ski Packages
              </Link>
              <Link
                to="/gallery"
                className="px-6 py-3 rounded-full border border-[#0B2545] text-[#0B2545] text-sm font-semibold"
              >
                Winter Photo &amp; Video Gallery
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200">
            <h3 className="font-display font-bold text-lg text-[#0A192F] mb-2">
              Climate During Ski Season
            </h3>
            <p className="text-sm text-[#64748B]">
              Winter runs December to April, with peak dry powder in January–March. Daytime
              temperatures range from -4°C to 5°C in the bowl and colder on Apharwat Ridge.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200">
            <h3 className="font-display font-bold text-lg text-[#0A192F] mb-2">
              What to Expect in Gulmarg
            </h3>
            <p className="text-sm text-[#64748B]">
              Expect deep natural Himalayan snow, warm Kashmiri Kahwa &amp; hospitality,
              heated alpine hotels, and terrain ranging from gentle beginner meadows to steep
              alpine bowls.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200">
            <h3 className="font-display font-bold text-lg text-[#0A192F] mb-2">
              Heli-Skiing in Gulmarg
            </h3>
            <p className="text-sm text-[#64748B]">
              For experienced freeriders, Gulmarg offers high-alpine Pir Panjal heli-skiing
              accessing untouched powder ridges. Contact our team for custom backcountry &amp;
              heli-ski coordination.
            </p>
          </div>
        </div>
      </div>
    </section>
  </>
);

export const PrivateLessonsPage: React.FC = () => (
  <>
    <SeoHead
      title="Private Ski Lessons in Gulmarg"
      description="Book 1-on-1 private ski lessons in Gulmarg with dedicated local instructors."
    />
    <section className="py-20 bg-[#0A192F] text-white text-center">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl">Private Ski Lessons</h1>
        <p className="text-slate-300 mt-3">
          Personalized 1-on-1 or family coaching tailored to your exact pace and goals.
        </p>
      </div>
    </section>
    <section className="py-16 bg-[#F8FAFC]">
      <div className="max-w-4xl mx-auto px-4 bg-white p-8 rounded-3xl border border-slate-200 space-y-5">
        <h2 className="font-display font-bold text-2xl text-[#0A192F]">
          Tailored 1-on-1 &amp; Family Coaching
        </h2>
        <p className="text-sm text-[#64748B] leading-relaxed">
          Whether you are stepping onto skis for the first time or fine-tuning parallel carving,
          a private Gulmarg Ski Himalaya instructor adapts every drill to your comfort.
        </p>
        <ul className="space-y-2 text-sm text-[#0A192F]">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#0B2545]" /> Half-day or full-day flexible
            scheduling
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#0B2545]" /> Custom video technique feedback
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#0B2545]" /> Optional equipment rental bundle
          </li>
        </ul>
        <Link
          to="/booking?package=Private%20Ski%20Lessons"
          className="inline-block px-7 py-3.5 rounded-full bg-[#0B2545] text-white text-sm font-semibold"
        >
          Book Private Lessons
        </Link>
      </div>
    </section>
  </>
);

export const EquipmentRentalPage: React.FC = () => (
  <>
    <SeoHead
      title="Ski Equipment Rental in Gulmarg"
      description="Rent modern skis, snowboards, boots, poles, and helmets in Gulmarg, Kashmir."
    />
    <section className="py-20 bg-[#0A192F] text-white text-center">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl">
          Ski Equipment Rental
        </h1>
        <p className="text-slate-300 mt-3">
          Well-maintained alpine skis, powder skis, snowboards, boots, poles, and helmets.
        </p>
      </div>
    </section>
    <section className="py-16 bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'Beginner & All-Mountain Skis', desc: 'Forgiving carving skis, fitted boots, poles, and helmet.' },
          { title: 'Freeride & Powder Skis', desc: 'Wide-waist skis tuned for Apharwat deep snow.' },
          { title: 'Snowboard Complete Set', desc: 'All-mountain snowboards, bindings, boots, and helmet.' },
        ].map((gear) => (
          <div key={gear.title} className="bg-white p-7 rounded-2xl border border-slate-200">
            <h2 className="font-display font-bold text-lg text-[#0A192F]">{gear.title}</h2>
            <p className="text-sm text-[#64748B] mt-2">{gear.desc}</p>
            <Link
              to="/booking?package=Ski%20Equipment%20Rental"
              className="inline-block mt-5 text-xs font-bold uppercase tracking-wider text-[#0B2545] hover:underline"
            >
              Reserve Gear →
            </Link>
          </div>
        ))}
      </div>
    </section>
  </>
);

export const AccommodationPage: React.FC = () => (
  <>
    <SeoHead
      title="Gulmarg Accommodation"
      description="Heated alpine hotels, cozy mountain lodges, and boutique resorts in Gulmarg, Kashmir."
    />
    <section className="py-20 bg-[#0A192F] text-white text-center">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl">
          Alpine Accommodation
        </h1>
        <p className="text-slate-300 mt-3">
          Warm, centrally heated stays near the Gulmarg slopes and Gondola base.
        </p>
      </div>
    </section>
    <section className="py-16 bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { tier: 'Standard Cozy Lodge', desc: 'Comfortable heated rooms with breakfast & dinner near the ski bowl.' },
          { tier: 'Deluxe Alpine Hotel', desc: 'Spacious mountain-view rooms, central heating, and Kashmiri dining.' },
          { tier: 'Boutique Mountain Resort', desc: 'Premium ski-in/ski-out comfort and curated hospitality.' },
        ].map((stay) => (
          <div key={stay.tier} className="bg-white p-7 rounded-2xl border border-slate-200">
            <h2 className="font-display font-bold text-lg text-[#0A192F]">{stay.tier}</h2>
            <p className="text-sm text-[#64748B] mt-2">{stay.desc}</p>
            <Link
              to="/booking"
              className="inline-block mt-5 text-xs font-bold uppercase tracking-wider text-[#0B2545] hover:underline"
            >
              Enquire With Stay →
            </Link>
          </div>
        ))}
      </div>
    </section>
  </>
);

export const ContactPage: React.FC = () => {
  const { settings, buildWhatsAppUrl } = useStore();
  return (
    <>
      <SeoHead
        title="Contact Us"
        description="Contact Gulmarg Ski Himalaya in Gulmarg, Kashmir for ski packages, lessons, and bookings."
      />
      <section className="py-20 bg-[#0A192F] text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl">Contact Us</h1>
          <p className="text-slate-300 mt-3">
            Reach our Gulmarg base team directly by phone, email, or WhatsApp.
          </p>
        </div>
      </section>
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-5">
            <h2 className="font-display font-bold text-2xl text-[#0A192F]">Get in Touch</h2>
            <div className="space-y-4 text-sm text-[#64748B]">
              <p className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0B2545] shrink-0" />
                <span>{settings.address}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#0B2545] shrink-0" />
                <span>{settings.phone}</span>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#0B2545] shrink-0" />
                <span>{settings.email}</span>
              </p>
            </div>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] text-white font-semibold text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              Message on WhatsApp
            </a>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-200 flex flex-col justify-between">
            <div>
              <h2 className="font-display font-bold text-2xl text-[#0A192F]">
                Ready to Book Your Dates?
              </h2>
              <p className="text-sm text-[#64748B] mt-3">
                Use our dedicated booking enquiry form to share your arrival dates, group size, and
                preferred package.
              </p>
            </div>
            <Link
              to="/booking"
              className="mt-6 inline-block text-center px-6 py-3.5 rounded-full bg-[#0B2545] text-white font-semibold text-sm"
            >
              Go to Booking Form
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
