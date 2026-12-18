import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Send,
  Snowflake,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SeoHead } from '../components/SeoHead';

const COMPARISON_ROWS = [
  {
    feature: 'Duration',
    d3: '3 Days / 2 Nights',
    d5: '5 Days / 4 Nights',
    d7: '7 Days / 6 Nights',
  },
  {
    feature: 'Skill Level',
    d3: 'First-Time Beginner',
    d5: 'Beginner to Novice',
    d7: 'Beginner to Early Intermediate',
  },
  {
    feature: 'Skiing Terrain',
    d3: 'Gentle Nursery & Meadow Slopes',
    d5: 'Meadow Slopes + Easy Blue Runs',
    d7: 'Meadows, Kongdori & Chairlift Runs',
  },
  {
    feature: 'Gondola Access',
    d3: 'Optional Sightseeing',
    d5: 'Phase 1 (Kongdori) Included/Guided',
    d7: 'Phase 1 (Kongdori) Multi-Day',
  },
  {
    feature: 'Chairlift Access',
    d3: 'Surface / Baby Lift',
    d5: 'Surface Lift + Progression Lift',
    d7: 'Full Beginner Chairlift Experience',
  },
  {
    feature: 'Instructor Support',
    d3: 'Dedicated English-Speaking Instructor',
    d5: 'Dedicated Progressive Coaching',
    d7: 'Senior Gulmarg Instructor All Week',
  },
  {
    feature: 'Equipment',
    d3: 'Skis, Boots, Poles & Helmet',
    d5: 'Skis, Boots, Poles & Helmet',
    d7: 'Premium Skis, Boots, Poles & Helmet',
  },
  {
    feature: 'Accommodation',
    d3: '2 Nights Heated Alpine Hotel',
    d5: '4 Nights Heated Alpine Hotel',
    d7: '6 Nights Heated Alpine Resort',
  },
  {
    feature: 'Airport Transfers',
    d3: 'Optional Srinagar (SXR) 4x4',
    d5: 'Optional Srinagar (SXR) 4x4',
    d7: 'Srinagar (SXR) Return Transfer Option',
  },
  {
    feature: 'Lift Passes',
    d3: 'Beginner Slope Passes',
    d5: 'Beginner & Progression Passes',
    d7: 'Full Beginner & Phase 1 Passes',
  },
  {
    feature: 'Expected Learning Outcome',
    d3: 'Snowplough & Independent Beginner Turns',
    d5: 'Confident Linked Turns & Phase 1 Runs',
    d7: 'Early Parallel Skiing & Full Mountain Confidence',
  },
];

const PACKAGE_DETAILS: Record<
  '3' | '5' | '7',
  {
    name: string;
    duration: string;
    experience: string;
    discipline: string;
    instruction: string;
    itinerary: { day: string; title: string; desc: string; objectives: string[]; img: string }[];
  }
> = {
  '3': {
    name: '3-Day Beginner Ski Package',
    duration: '3 Days / 2 Nights',
    experience: 'Absolute Beginner (No Prior Experience)',
    discipline: 'Alpine Skiing',
    instruction: 'Private or Small-Group Coaching (5–6 hrs/day)',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Introduction, Equipment Fitting, Standing, Sliding & Stopping',
        desc: 'Meet your Gulmarg Ski Himalaya instructor, get professionally fitted for skis, boots, poles, and helmet, and step onto the snow for balance, flat gliding, and safe stopping.',
        objectives: ['Boot & ski fitting', 'Alpine stance & balance', 'Safe falling & getting up', 'First flat-ground glides'],
        img: '/images/ski-cover.jpg',
      },
      {
        day: 'Day 2',
        title: 'Snowplough Techniques & Linking Turns',
        desc: 'Move onto the gentle nursery slope to master the snowplough wedge, speed control, and initiating smooth left and right turns.',
        objectives: ['Snowplough braking', 'Speed control on inclines', 'Left & right wedge turns'],
        img: '/images/beginner-cover.jpg',
      },
      {
        day: 'Day 3',
        title: 'Independent Beginner Slope Skiing',
        desc: 'Link confident snowplough turns down the full beginner run, ride the surface lift independently, and enjoy a celebratory afternoon descent.',
        objectives: ['Surface lift independence', 'Rhythmic linked turns', 'Full beginner slope descent'],
        img: '/images/gallery/10.jpeg',
      },
    ],
  },
  '5': {
    name: '5-Day Beginner Ski Package',
    duration: '5 Days / 4 Nights',
    experience: 'First-Time to Confident Beginner',
    discipline: 'Alpine Skiing',
    instruction: 'Progressive Daily Coaching (5–6 hrs/day)',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Skiing Fundamentals',
        desc: 'Equipment fitting, posture, balance drills, and flat-ground gliding on Gulmarg’s gentle snow meadows.',
        objectives: ['Gear familiarization', 'Balance & gliding', 'Basic snowplough stop'],
        img: '/images/ski-cover.jpg',
      },
      {
        day: 'Day 2',
        title: 'Snowplough Turns',
        desc: 'Develop reliable braking power and rhythmic left/right snowplough turns on gentle slopes.',
        objectives: ['Controlled wedge braking', 'Weight transfer', 'Consistent turn shape'],
        img: '/images/beginner-cover.jpg',
      },
      {
        day: 'Day 3',
        title: 'Full Runs & Slope Confidence',
        desc: 'Ride the surface lift smoothly and link continuous turns down longer beginner runs.',
        objectives: ['Lift confidence', 'Traversing & speed control', 'Endurance on snow'],
        img: '/images/gallery/2.jpeg',
      },
      {
        day: 'Day 4',
        title: 'Gondola Phase 1 Experience',
        desc: 'Ascend via the iconic Gulmarg Gondola to Kongdori (Phase 1) for scenic, wide-open progression runs.',
        objectives: ['Gondola boarding & etiquette', 'Longer meadow descents', 'Adapting to varied snow'],
        img: '/images/gallery/7.jpeg',
      },
      {
        day: 'Day 5',
        title: 'Introduction to Parallel Turns',
        desc: 'Begin bringing your skis parallel at the finish of each turn and enjoy a guided mountain wrap-up.',
        objectives: ['Stem-christie transition', 'Early parallel alignment', 'Full-day guided skiing'],
        img: '/images/gallery/1.jpeg',
      },
    ],
  },
  '7': {
    name: '7-Day Beginner Ski Package',
    duration: '7 Days / 6 Nights',
    experience: 'Beginner to Early Intermediate',
    discipline: 'Alpine Skiing',
    instruction: 'Comprehensive 7-Day Coaching + Mountain Guiding',
    itinerary: [
      {
        day: 'Days 1–3',
        title: 'Beginner Skiing Fundamentals',
        desc: 'Three structured days covering equipment fitting, balance, snowplough braking, surface lifts, and confident linked turns on Gulmarg’s beginner slopes.',
        objectives: ['Complete beginner foundation', 'Reliable stopping & turning', 'Surface lift mastery'],
        img: '/images/beginner-cover.jpg',
      },
      {
        day: 'Days 4–5',
        title: 'Gondola Skiing & Parallel Turns',
        desc: 'Ride the Gulmarg Gondola to Kongdori (Phase 1) and transition from snowplough to stem-christie and early parallel turns.',
        objectives: ['Kongdori Phase 1 runs', 'Edge awareness', 'Parallel ski alignment'],
        img: '/images/gallery/7.jpeg',
      },
      {
        day: 'Day 6',
        title: 'Chairlift Experience & Advanced Beginner Techniques',
        desc: 'Experience chairlift-accessed terrain, pole-plant timing, and skiing varied winter snow conditions.',
        objectives: ['Chairlift boarding', 'Pole-plant rhythm', 'Variable snow control'],
        img: '/images/powder-ski-cover.jpg',
      },
      {
        day: 'Day 7',
        title: 'Complete Mountain Skiing Experience',
        desc: 'Put everything together on a full-morning guided mountain tour across Gulmarg’s scenic trails before departure.',
        objectives: ['Independent parallel-style runs', 'Mountain route navigation', 'Celebratory descent'],
        img: '/images/gallery/1.jpeg',
      },
    ],
  },
};

const FAQS = [
  { q: 'Can beginners learn skiing in Gulmarg?', a: 'Yes! Gulmarg has wide, gentle snow meadows ideal for first-time skiers, with dedicated nursery slopes and patient local instructors.' },
  { q: 'How many days are required to learn skiing?', a: 'Most guests learn basic snowplough turns in 3 days, gain strong slope confidence in 5 days, and transition toward parallel turns in 7 days.' },
  { q: 'Do I need my own ski equipment?', a: 'No. All our beginner packages include fitted skis, ski boots, poles, and a safety helmet.' },
  { q: 'Are ski instructors available?', a: 'Yes, every package includes an experienced, English-speaking Gulmarg Ski Himalaya instructor.' },
  { q: 'What is the best time for skiing?', a: 'The Gulmarg ski season runs from late December to early April, with peak snow conditions in January, February, and March.' },
  { q: 'Is skiing suitable for children?', a: 'Yes, children can learn on our gentle beginner slopes with age-appropriate equipment and patient coaching.' },
  { q: 'What happens if weather conditions change?', a: 'Our instructors adapt daily schedules and select sheltered lower-mountain slopes so you can ski safely whenever conditions allow.' },
  { q: 'How far is Gulmarg from Srinagar Airport?', a: 'Gulmarg is approximately 55 km (about 2 hours by road) from Srinagar International Airport (SXR).' },
  { q: 'Is accommodation included?', a: 'Yes, our 3-Day, 5-Day, and 7-Day packages include heated alpine hotel accommodation with breakfast and dinner (or can be customized).' },
  { q: 'Can I book a private instructor?', a: 'Absolutely. You can request 1-on-1 or private family coaching in any beginner package or via our Private Ski Lessons option.' },
];

export const BeginnerPackagesPage: React.FC = () => {
  const { submitBooking, buildWhatsAppUrl } = useStore();
  const [selectedDays, setSelectedDays] = useState<'3' | '5' | '7'>('5');
  const [openDayIdx, setOpenDayIdx] = useState<number | null>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    whatsapp: '',
    selectedPackage: '5-Day Beginner Ski Package',
    arrivalDate: '',
    departureDate: '',
    guests: 2,
    experienceLevel: 'First-Time / Beginner',
    accommodationPreference: '3-Star Alpine Hotel (Double Sharing)',
    additionalRequirements: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const activeDetails = PACKAGE_DETAILS[selectedDays];

  const handleSelectDays = (days: '3' | '5' | '7') => {
    setSelectedDays(days);
    setOpenDayIdx(0);
    setForm((prev) => ({ ...prev, selectedPackage: PACKAGE_DETAILS[days].name }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await submitBooking(form);
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <>
      <SeoHead
        title="Beginner Ski Packages in Gulmarg (3, 5 & 7 Days)"
        description="Beginner Ski Packages in Gulmarg by Gulmarg Ski Himalaya. Compare 3-Day, 5-Day, and 7-Day courses with instructors, equipment, and mountain stays."
      />

      {/* 2. HERO SECTION WITH TWO SKIING PHOTOGRAPHS */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF6F7] text-[#0B2545] text-xs font-bold uppercase tracking-widest mb-4">
              <Snowflake className="w-4 h-4" />
              Gulmarg Ski Himalaya
            </span>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-[#0A192F] leading-tight">
              Beginner Ski Packages in Gulmarg
            </h1>
            <p className="text-[#64748B] text-base sm:text-lg mt-4 leading-relaxed">
              Discover the magic of skiing in Kashmir. Learn from the mountains, improve your
              skills and experience unforgettable snow adventures.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#enquiry-form"
                className="px-7 py-3.5 rounded-full bg-[#0B2545] text-white font-semibold text-sm hover:bg-[#06162B] transition-colors"
              >
                Enquire Now
              </a>
              <a
                href={buildWhatsAppUrl(activeDetails.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] text-white font-semibold text-sm hover:bg-[#1ebe5d] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img
              src="/images/ski-cover.jpg"
              alt="Skiing in Gulmarg Kashmir"
              className="w-full h-72 sm:h-80 object-cover rounded-3xl shadow-lg"
            />
            <img
              src="/images/beginner-cover.jpg"
              alt="Beginner ski lesson in Gulmarg"
              className="w-full h-72 sm:h-80 object-cover object-top rounded-3xl shadow-lg mt-6"
            />
          </div>
        </div>
      </section>

      {/* 3. PACKAGE COMPARISON TABLE */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A192F]">
              Which Beginner Ski Package Is Right for You?
            </h2>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="bg-[#0B2545] text-white text-sm">
                  <th className="p-4 font-display font-bold">Feature</th>
                  <th className="p-4 font-display font-bold">3-Day Beginner Ski Package</th>
                  <th className="p-4 font-display font-bold">5-Day Beginner Ski Package</th>
                  <th className="p-4 font-display font-bold">7-Day Beginner Ski Package</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr key={row.feature} className={idx % 2 === 1 ? 'bg-[#F8FAFC]' : 'bg-white'}>
                    <td className="p-4 font-semibold text-[#0A192F]">{row.feature}</td>
                    <td className="p-4 text-[#64748B]">{row.d3}</td>
                    <td className="p-4 text-[#64748B]">{row.d5}</td>
                    <td className="p-4 text-[#64748B]">{row.d7}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4 & 5. INTERACTIVE PACKAGE SELECTION + EXPANDABLE ITINERARY */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="font-display font-bold text-3xl text-[#0A192F]">
              Explore Package Details &amp; Daily Itinerary
            </h2>
            <div className="inline-flex rounded-full bg-white p-1.5 border border-slate-200 shadow-xs mt-6">
              {(['3', '5', '7'] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => handleSelectDays(d)}
                  className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                    selectedDays === d
                      ? 'bg-[#0B2545] text-white shadow-sm'
                      : 'text-[#64748B] hover:text-[#0A192F]'
                  }`}
                >
                  {d} Days
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Overview */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div>
              <span className="text-xs font-bold uppercase text-[#64748B]">Duration</span>
              <p className="font-semibold text-[#0A192F] mt-1">{activeDetails.duration}</p>
            </div>
            <div>
              <span className="text-xs font-bold uppercase text-[#64748B]">Experience Level</span>
              <p className="font-semibold text-[#0A192F] mt-1">{activeDetails.experience}</p>
            </div>
            <div>
              <span className="text-xs font-bold uppercase text-[#64748B]">Ski Discipline</span>
              <p className="font-semibold text-[#0A192F] mt-1">{activeDetails.discipline}</p>
            </div>
            <div>
              <span className="text-xs font-bold uppercase text-[#64748B]">Instruction Type</span>
              <p className="font-semibold text-[#0A192F] mt-1">{activeDetails.instruction}</p>
            </div>
          </div>

          {/* Expandable Day-by-Day Itinerary */}
          <div className="space-y-3">
            {activeDetails.itinerary.map((item, idx) => (
              <div
                key={item.day}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenDayIdx(openDayIdx === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <span className="px-3 py-1 rounded-full bg-[#0B2545] text-white text-xs font-bold">
                      {item.day}
                    </span>
                    <span className="font-display font-bold text-[#0A192F]">{item.title}</span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#64748B] transition-transform ${
                      openDayIdx === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openDayIdx === idx && (
                  <div className="px-5 pb-6 pt-2 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-44 object-cover rounded-2xl"
                    />
                    <div className="md:col-span-2 space-y-3">
                      <p className="text-sm text-[#64748B] leading-relaxed">{item.desc}</p>
                      <div>
                        <p className="text-xs font-bold uppercase text-[#0B2545] mb-1.5">
                          Learning Objectives
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {item.objectives.map((obj) => (
                            <li key={obj} className="flex items-center gap-2 text-xs text-[#0A192F]">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#0B2545]" />
                              {obj}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 & 7. WHAT'S INCLUDED & NOT INCLUDED */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-3xl bg-[#F8FAFC] border border-slate-200">
            <h3 className="font-display font-bold text-2xl text-[#0B2545] mb-5">
              What’s Included
            </h3>
            <ul className="space-y-3 text-sm text-[#0A192F]">
              {[
                'Professional ski instructor',
                'Ski equipment',
                'Ski boots and poles',
                'Helmet and safety equipment',
                'Ski jacket and pants (if provided)',
                'Accommodation (if included)',
                'Breakfast and dinner (if included)',
                'Airport transfers (if included)',
                'Lift passes (if included)',
                'Daily transportation (if included)',
              ].map((inc) => (
                <li key={inc} className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#0B2545] shrink-0" />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 rounded-3xl bg-[#F8FAFC] border border-slate-200">
            <h3 className="font-display font-bold text-2xl text-[#0A192F] mb-5">
              What’s Not Included
            </h3>
            <ul className="space-y-3 text-sm text-[#64748B]">
              {[
                'Airfare',
                'Lunch',
                'Personal expenses',
                'Travel insurance',
                'Other optional services',
              ].map((exc) => (
                <li key={exc} className="flex items-center gap-2.5">
                  <X className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>{exc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 9. ENQUIRY FORM */}
      <section id="enquiry-form" className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="font-display font-bold text-3xl text-[#0A192F]">
              Book Your Beginner Ski Package
            </h2>
            <p className="text-sm text-[#64748B] mt-2">
              Send your enquiry to Gulmarg Ski Himalaya and our team will reply promptly.
            </p>
          </div>

          {submitted ? (
            <div className="p-8 rounded-3xl bg-[#EBF6F7] border border-[#0B2545]/20 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#0B2545] mx-auto" />
              <h3 className="font-display font-bold text-2xl text-[#0A192F]">
                Enquiry Sent Successfully!
              </h3>
              <p className="text-sm text-[#64748B]">
                Thank you, {form.fullName}. Your enquiry for {form.selectedPackage} has been saved.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-3xl bg-[#F8FAFC] border border-slate-200 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <input
                  required
                  placeholder="Full Name *"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="px-4 py-3 rounded-xl border border-slate-200 bg-white"
                />
                <input
                  required
                  type="email"
                  placeholder="Email Address *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="px-4 py-3 rounded-xl border border-slate-200 bg-white"
                />
                <input
                  required
                  placeholder="Phone Number *"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="px-4 py-3 rounded-xl border border-slate-200 bg-white"
                />
                <input
                  placeholder="WhatsApp Number"
                  value={form.whatsapp}
                  onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                  className="px-4 py-3 rounded-xl border border-slate-200 bg-white"
                />
                <select
                  value={form.selectedPackage}
                  onChange={(e) => setForm({ ...form, selectedPackage: e.target.value })}
                  className="px-4 py-3 rounded-xl border border-slate-200 bg-white"
                >
                  <option>3-Day Beginner Ski Package</option>
                  <option>5-Day Beginner Ski Package</option>
                  <option>7-Day Beginner Ski Package</option>
                </select>
                <input
                  type="number"
                  min={1}
                  placeholder="Number of Guests"
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })}
                  className="px-4 py-3 rounded-xl border border-slate-200 bg-white"
                />
                <input
                  required
                  type="date"
                  value={form.arrivalDate}
                  onChange={(e) => setForm({ ...form, arrivalDate: e.target.value })}
                  className="px-4 py-3 rounded-xl border border-slate-200 bg-white"
                />
                <input
                  required
                  type="date"
                  value={form.departureDate}
                  onChange={(e) => setForm({ ...form, departureDate: e.target.value })}
                  className="px-4 py-3 rounded-xl border border-slate-200 bg-white"
                />
                <select
                  value={form.experienceLevel}
                  onChange={(e) => setForm({ ...form, experienceLevel: e.target.value })}
                  className="px-4 py-3 rounded-xl border border-slate-200 bg-white"
                >
                  <option>First-Time / Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
                <select
                  value={form.accommodationPreference}
                  onChange={(e) =>
                    setForm({ ...form, accommodationPreference: e.target.value })
                  }
                  className="px-4 py-3 rounded-xl border border-slate-200 bg-white"
                >
                  <option>3-Star Alpine Hotel (Double Sharing)</option>
                  <option>4-Star Alpine Hotel (Double Sharing)</option>
                  <option>Single Occupancy</option>
                </select>
              </div>
              <textarea
                rows={3}
                placeholder="Additional Requirements..."
                value={form.additionalRequirements}
                onChange={(e) => setForm({ ...form, additionalRequirements: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm"
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-[#0B2545] text-white font-semibold text-sm hover:bg-[#06162B] cursor-pointer"
              >
                <Send className="w-4 h-4" />
                {submitting ? 'Sending...' : 'Send Enquiry'}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 10. FAQ ACCORDION */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="font-display font-bold text-3xl text-center text-[#0A192F] mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {FAQS.map((f, idx) => (
              <div key={f.q} className="bg-white rounded-2xl border border-slate-200">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-semibold text-sm text-[#0A192F] cursor-pointer"
                >
                  <span>{f.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-sm text-[#64748B]">{f.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
