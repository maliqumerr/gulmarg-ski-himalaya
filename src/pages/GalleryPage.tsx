import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { GalleryItem } from '../types';
import { SeoHead } from '../components/SeoHead';

const CATEGORIES = [
  'All',
  'Gulmarg Snow Mountains',
  'Skiing Activities',
  'Ski Instructors',
  'Snowboarding',
  'Gondola',
  'Apharwat Mountain',
  'Winter Landscapes',
  'Tourist Experiences',
] as const;

export const GalleryPage: React.FC = () => {
  const { gallery } = useStore();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [previewItem, setPreviewItem] = useState<GalleryItem | null>(null);

  const filtered =
    activeCategory === 'All'
      ? gallery
      : gallery.filter((g) => g.category === activeCategory);

  return (
    <>
      <SeoHead
        title="Photo & Video Gallery"
        description="Explore snow-covered Gulmarg mountains, skiing activities, snowboarding, Gulmarg Gondola, and Apharwat Peak photography."
      />

      <section className="py-16 bg-[#0A192F] text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8DADC]">
            Visual Stories
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl mt-2">
            Gulmarg Photo &amp; Video Gallery
          </h1>
          <p className="text-slate-300 mt-3">
            Authentic moments from the slopes of Gulmarg, Kongdori, and Apharwat Peak.
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#0B2545] text-white'
                    : 'bg-white text-[#64748B] border border-slate-200 hover:border-[#0B2545]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPreviewItem(item)}
                className="group relative h-72 rounded-2xl overflow-hidden bg-slate-200 text-left cursor-pointer shadow-xs hover:shadow-xl transition-all"
              >
                <img
                  src={item.imageUrl}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-5">
                  <span className="text-[11px] uppercase tracking-wider text-[#A8DADC] font-semibold">
                    {item.category}
                  </span>
                  <h3 className="text-white font-display font-bold text-base mt-0.5">
                    {item.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#0A192F] rounded-3xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewItem(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black cursor-pointer"
              aria-label="Close preview"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={previewItem.imageUrl}
              alt={previewItem.alt}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            <div className="p-5 text-white">
              <span className="text-xs text-[#A8DADC] uppercase tracking-wider">
                {previewItem.category}
              </span>
              <h3 className="font-display font-bold text-lg mt-1">{previewItem.title}</h3>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
