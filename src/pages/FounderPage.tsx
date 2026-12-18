import React from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, MessageCircle, Mountain, Quote } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SeoHead } from '../components/SeoHead';

const HIGHLIGHTS = [
  'Nearly 14 years of skiing experience.',
  'National-level skiing competition participant.',
  'Approximately 13–14 district-level medals.',
  'Extensive experience in winter sports and snow activities.',
  'Strong technical skiing skills and mountain-sports knowledge.',
  'Dedicated to promoting skiing and winter sports.',
  'Committed to representing his region at higher competitive levels.',
];

export const FounderPage: React.FC = () => {
  const { buildWhatsAppUrl } = useStore();

  return (
    <>
      <SeoHead
        title="About Founder — Musadiq Mushtaq"
        description="Musadiq Mushtaq — National-Level Skier, Professional Sports Athlete, and Founder of Gulmarg Ski Himalaya with 14 years of experience."
      />

      {/* Hero */}
      <section className="py-20 bg-[#0A192F]/90 text-white border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-[0.2em] text-[#A8DADC]">
              <Mountain className="w-4 h-4" />
              Founder • Gulmarg Ski Himalaya
            </span>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl">
              Musadiq Mushtaq
            </h1>
            <p className="text-base sm:text-lg font-semibold text-[#A8DADC]">
              National-Level Skier | Professional Sports Athlete | 14 Years of Experience
            </p>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Musadiq Mushtaq is a passionate and dedicated skiing athlete with nearly 14 years of
              experience in the field of winter sports. His journey in skiing reflects years of
              hard work, discipline, determination, and commitment towards achieving excellence in
              sports.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/booking"
                className="px-7 py-3.5 rounded-full bg-[#A8DADC] text-[#0A192F] font-bold text-sm hover:bg-white transition-colors"
              >
                Train With Musadiq
              </Link>
              <a
                href={buildWhatsAppUrl('Coaching with Musadiq Mushtaq')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] text-white font-semibold text-sm hover:bg-[#1ebe5d] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src="/images/founder-musadiq.jpg"
              alt="Musadiq Mushtaq - Founder of Gulmarg Ski Himalaya"
              className="w-full max-w-md h-[460px] object-cover object-top rounded-3xl shadow-2xl border border-white/20"
            />
          </div>
        </div>
      </section>

      {/* Biography & Highlights */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="space-y-4 text-[#64748B] text-base leading-relaxed">
            <p>
              With participation in national-level skiing competitions and an impressive record of
              approximately 13–14 district-level medals, Musadiq has demonstrated his talent,
              consistency, and competitive spirit.
            </p>
            <p>
              Over the years, he has developed strong skiing skills, physical endurance, technical
              abilities, balance, and the confidence to perform in challenging mountain and snow
              conditions.
            </p>
            <p>
              His passion for skiing goes beyond competitions. He believes in promoting winter
              sports, encouraging young talent, and inspiring the next generation of athletes to
              pursue their sporting dreams.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-[#F8FAFC] border border-slate-200">
              <div className="flex items-center gap-2.5 text-[#0B2545] mb-4">
                <Award className="w-6 h-6" />
                <h2 className="font-display font-bold text-2xl">Achievements &amp; Highlights</h2>
              </div>
              <ul className="space-y-3 text-sm text-[#0A192F]">
                {HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0B2545] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-[#0A192F] text-white flex flex-col justify-between space-y-6">
              <div>
                <h2 className="font-display font-bold text-2xl text-[#A8DADC] mb-3">
                  Vision &amp; Mission
                </h2>
                <p className="text-sm text-slate-200 leading-relaxed">
                  To achieve excellence in skiing, represent the region at national and
                  international platforms, inspire young athletes, and contribute to the growth
                  and recognition of winter sports.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white/10 border border-white/15">
                <Quote className="w-5 h-5 text-[#A8DADC] mb-2" />
                <p className="font-serif-accent italic text-lg text-white">
                  “Passion on the Snow, Determination in Every Step, and Excellence in Every Run.”
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
