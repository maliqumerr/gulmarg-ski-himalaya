import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PackageCategory } from '../types';
import { SeoHead } from '../components/SeoHead';

interface PackagesListPageProps {
  category?: PackageCategory;
  title: string;
  subtitle: string;
}

export const PackagesListPage: React.FC<PackagesListPageProps> = ({
  category,
  title,
  subtitle,
}) => {
  const { packages, buildWhatsAppUrl } = useStore();
  const filtered = category
    ? packages.filter((p) => p.category === category)
    : packages;

  return (
    <>
      <SeoHead title={title} description={subtitle} />

      <section className="py-20 bg-[#0A192F] text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8DADC]">
            Gulmarg Ski Himalaya
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl mt-2">{title}</h1>
          <p className="text-slate-300 mt-4 max-w-2xl mx-auto">{subtitle}</p>
        </div>
      </section>

      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {filtered.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm grid grid-cols-1 lg:grid-cols-3"
            >
              <div className="h-64 lg:h-auto">
                <img
                  src={pkg.heroImage}
                  alt={pkg.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-2 p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="px-3 py-1 rounded-full bg-[#EBF6F7] text-[#0B2545] text-xs font-bold">
                      {pkg.durationLabel}
                    </span>
                    <span className="text-xs font-semibold text-[#64748B]">
                      {pkg.skillLevel}
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-2xl text-[#0A192F]">{pkg.name}</h2>
                  <p className="text-sm text-[#64748B] mt-3 leading-relaxed">
                    {pkg.shortDescription}
                  </p>
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#64748B]">
                    <div>
                      <strong className="text-[#0A192F]">Equipment:</strong> {pkg.equipmentInfo}
                    </div>
                    <div>
                      <strong className="text-[#0A192F]">Stay:</strong> {pkg.accommodationInfo}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-end gap-4">
                  <div className="flex flex-wrap gap-3">
                    {pkg.category === 'beginner' && (
                      <Link
                        to="/packages/beginner-ski-packages"
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#0B2545] text-[#0B2545] text-xs font-semibold hover:bg-[#EBF6F7]"
                      >
                        Compare Beginner <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                    <Link
                      to={`/booking?package=${encodeURIComponent(pkg.name)}`}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0B2545] text-white text-xs font-semibold hover:bg-[#06162B]"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      Book Now
                    </Link>
                    <a
                      href={buildWhatsAppUrl(pkg.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1ebe5d]"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
