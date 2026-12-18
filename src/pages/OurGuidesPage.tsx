import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Compass, MessageCircle, Mountain, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SeoHead } from '../components/SeoHead';

interface GuideProfile {
  name: string;
  role: string;
  experience: string;
  specialty: string;
  image: string;
  bio: string;
}

const GUIDES: GuideProfile[] = [
  {
    name: 'Musadiq Mushtaq',
    role: 'Founder & Backcountry Ski Instructor',
    experience: 'Founder • Backcountry Specialist',
    specialty: 'Backcountry Skiing, Apharwat Freeride & Beginner-to-Pro Coaching',
    image: '/images/team/guide-1.jpg',
    bio: 'Founder of Gulmarg Ski Himalaya, Musadiq combines deep local knowledge of the Pir Panjal range with structured alpine instruction for both first-time skiers and seasoned freeriders.',
  },
  {
    name: 'Mushtaq Khan',
    role: 'Co-Founder & Senior Backcountry Ski Guide',
    experience: '30 Years Experience',
    specialty: 'High-Altitude Backcountry Guiding & Mountain Safety',
    image: '/images/team/guide-2.jpg',
    bio: 'With 30 years on the slopes of Gulmarg and Apharwat Peak, Mushtaq Khan brings unmatched mountain wisdom, terrain reading, and safe backcountry route leadership.',
  },
  {
    name: 'Junaid Mushtaq',
    role: 'Snowboarding Instructor',
    experience: 'Snowboarding Specialist',
    specialty: 'Beginner Snowboarding, Edge Control & Powder Riding',
    image: '/images/team/guide-3.jpg',
    bio: 'Dedicated snowboarding coach helping riders master toe-side and heel-side transitions, carving, and deep Himalayan powder with confidence.',
  },
  {
    name: 'Mohd Rafiq',
    role: 'Senior Ski Instructor',
    experience: '18 Years Experience',
    specialty: 'Alpine Technique, Parallel Turns & All-Mountain Skiing',
    image: '/images/team/guide-4.jpg',
    bio: 'With 18 years of teaching experience in Gulmarg, Mohd Rafiq is known for patient, clear progression from snowplough fundamentals to smooth parallel turns.',
  },
  {
    name: 'Irfan Sheikh',
    role: 'Senior Ski Instructor',
    experience: '17 Years Experience',
    specialty: 'Beginner Courses, Carving & Kongdori Trail Guiding',
    image: '/images/team/guide-5.jpg',
    bio: 'Bringing 17 years of on-snow coaching in Kashmir, Irfan guides guests safely across Gulmarg’s nursery slopes, Kongdori Phase 1 runs, and winter trails.',
  },
  {
    name: 'Basit Khan',
    role: 'Snowboarding Instructor',
    experience: '10 Years Experience',
    specialty: 'Snowboard Coaching, Freeride & Park Progression',
    image: '/images/team/guide-6.jpg',
    bio: 'With 10 years of snowboarding instruction in Gulmarg, Basit helps beginners and intermediate riders build balance, linking turns, and powder confidence.',
  },
  {
    name: 'Umer Malik',
    role: 'Ski Instructor',
    experience: '8 Years Experience',
    specialty: 'Beginner Ski Coaching, Balance & Slope Progression',
    image: '/images/team/guide-7.jpg',
    bio: 'With 8 years of on-snow coaching in Gulmarg, Umer Malik helps first-time skiers build confidence, master snowplough turns, and enjoy the Kashmir slopes.',
  },
  {
    name: 'Muneeb Ahmad',
    role: 'Ski Instructor',
    experience: '5 Years Experience',
    specialty: 'Powder Skiing, Slope Technique & Guided Runs',
    image: '/images/team/guide-8.jpg',
    bio: 'With 5 years of skiing and guiding experience in Gulmarg, Muneeb Ahmad supports guests across fresh powder days, beginner progression, and scenic winter trails.',
  },
  {
    name: 'Toufeeq Manzoor',
    role: 'Ski Instructor',
    experience: '8 Years Experience',
    specialty: 'Deep Powder, Backcountry Lines & Alpine Coaching',
    image: '/images/team/guide-9.jpg',
    bio: 'With 8 years of skiing experience in Gulmarg, Toufeeq Manzoor guides guests through deep Himalayan snow, carving runs, and mountain adventures.',
  },
];

export const OurGuidesPage: React.FC = () => {
  const { buildWhatsAppUrl } = useStore();

  return (
    <>
      <SeoHead
        title="Our Guides & Ski Instructors"
        description="Meet the Gulmarg Ski Himalaya team: Musadiq Mushtaq, Mushtaq Khan, Junaid Mushtaq, Mohd Rafiq, Irfan Sheikh, and Basit Khan."
      />

      {/* Hero */}
      <section className="py-20 bg-[#0A192F]/85 text-white text-center border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-[0.2em] text-[#A8DADC] mb-4">
            <Mountain className="w-4 h-4" />
            Gulmarg Ski Himalaya Team
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl">
            Our Guides &amp; Instructors
          </h1>
          <p className="text-slate-300 mt-4 max-w-2xl mx-auto leading-relaxed">
            Born and raised in the Kashmir Himalayas, our founders, backcountry guides, and
            ski &amp; snowboard instructors are dedicated to safe, memorable mountain adventures.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-16 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {GUIDES.map((guide) => (
            <div
              key={guide.name}
              className="glass-card rounded-3xl overflow-hidden flex flex-col text-white"
            >
              <div className="h-80 overflow-hidden">
                <img
                  src={guide.image}
                  alt={`${guide.name} - ${guide.role}`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#A8DADC]/20 text-[#A8DADC] text-[11px] font-bold uppercase tracking-wider mb-2">
                    {guide.experience}
                  </span>
                  <h2 className="font-display font-bold text-2xl text-white">
                    {guide.name}
                  </h2>
                  <p className="text-sm font-semibold text-[#A8DADC] mt-0.5">{guide.role}</p>
                  <p className="text-xs text-slate-300 mt-3 leading-relaxed">{guide.bio}</p>
                </div>
                <div className="pt-4 border-t border-white/15 text-xs text-slate-300">
                  <strong className="text-white">Specialty:</strong> {guide.specialty}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Train With Us */}
      <section className="py-16 bg-[#0A192F]/60 text-white border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="glass-card p-6 rounded-2xl">
            <ShieldCheck className="w-8 h-8 text-[#A8DADC] mx-auto mb-3" />
            <h3 className="font-display font-bold text-lg">Safety First</h3>
            <p className="text-xs text-slate-300 mt-2">
              Proper equipment checks, helmet use, and terrain matched to your skill level.
            </p>
          </div>
          <div className="glass-card p-6 rounded-2xl">
            <Compass className="w-8 h-8 text-[#A8DADC] mx-auto mb-3" />
            <h3 className="font-display font-bold text-lg">Local Mountain Knowledge</h3>
            <p className="text-xs text-slate-300 mt-2">
              Decades of experience across Gulmarg meadows, Kongdori, and Apharwat Peak.
            </p>
          </div>
          <div className="glass-card p-6 rounded-2xl">
            <Award className="w-8 h-8 text-[#A8DADC] mx-auto mb-3" />
            <h3 className="font-display font-bold text-lg">Personal Coaching</h3>
            <p className="text-xs text-slate-300 mt-2">
              Patient, encouraging instruction for beginners, families, and freeriders.
            </p>
          </div>
        </div>

        <div className="mt-10 text-center flex flex-wrap justify-center gap-4">
          <Link
            to="/booking"
            className="px-7 py-3.5 rounded-full bg-[#A8DADC] text-[#0A192F] font-bold text-sm hover:bg-white transition-colors"
          >
            Book With Our Team
          </Link>
          <a
            href={buildWhatsAppUrl('Guided Ski / Snowboard Session')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] text-white font-semibold text-sm hover:bg-[#1ebe5d] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Us
          </a>
        </div>
      </section>
    </>
  );
};
