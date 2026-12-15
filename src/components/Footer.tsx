import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Globe, Instagram, Mail, MapPin, Phone, Shield } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { settings } = useStore();

  return (
    <footer className="bg-[#0A192F] text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Brand */}
          <div className="space-y-4">
            <BrandLogo light />
            <p className="text-sm text-slate-400 leading-relaxed">
              Premium skiing, snowboarding, ski training, and Himalayan mountain adventures in
              Gulmarg, Kashmir, India.
            </p>
            <p className="text-xs text-[#A8DADC] font-medium">{settings.seasonNote}</p>
          </div>

          {/* Packages */}
          <div>
            <h3 className="text-white font-display font-bold text-sm uppercase tracking-wider mb-4">
              Ski &amp; Snow Packages
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/packages/beginner-ski-packages" className="hover:text-[#A8DADC] transition-colors">
                  Beginner Ski Packages
                </Link>
              </li>
              <li>
                <Link to="/packages/intermediate-ski-packages" className="hover:text-[#A8DADC] transition-colors">
                  Intermediate Ski Packages
                </Link>
              </li>
              <li>
                <Link to="/packages/advanced-ski-packages" className="hover:text-[#A8DADC] transition-colors">
                  Advanced &amp; Powder Skiing
                </Link>
              </li>
              <li>
                <Link to="/packages/snowboarding-packages" className="hover:text-[#A8DADC] transition-colors">
                  Snowboarding Packages
                </Link>
              </li>
              <li>
                <Link to="/private-ski-lessons" className="hover:text-[#A8DADC] transition-colors">
                  Private Ski Lessons
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-white font-display font-bold text-sm uppercase tracking-wider mb-4">
              Explore Gulmarg
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/ski-equipment-rental" className="hover:text-[#A8DADC] transition-colors">
                  Ski Equipment Rental
                </Link>
              </li>
              <li>
                <Link to="/accommodation" className="hover:text-[#A8DADC] transition-colors">
                  Alpine Accommodation
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#A8DADC] transition-colors">
                  Photo &amp; Video Gallery
                </Link>
              </li>
              <li>
                <Link to="/about-gulmarg" className="hover:text-[#A8DADC] transition-colors">
                  About Gulmarg &amp; Apharwat
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#A8DADC] transition-colors">
                  About Gulmarg Ski Himalaya
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-display font-bold text-sm uppercase tracking-wider mb-4">
              Contact &amp; Bookings
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#A8DADC] shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#A8DADC] shrink-0" />
                <span>{settings.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#A8DADC] shrink-0" />
                <span>{settings.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[#A8DADC] shrink-0" />
                <a
                  href="https://gulmargskihimalaya.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#A8DADC] transition-colors"
                >
                  gulmargskihimalaya.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="w-4 h-4 text-[#A8DADC] shrink-0" />
                <a
                  href="https://www.instagram.com/gulmargskihimalaya?knvt=dWsxd3FsNWZhdmg4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#A8DADC] transition-colors"
                >
                  @gulmargskihimalaya
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Facebook className="w-4 h-4 text-[#A8DADC] shrink-0" />
                <a
                  href="https://www.facebook.com/share/1CoghGw5Yq/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#A8DADC] transition-colors"
                >
                  Facebook Page
                </a>
              </li>
            </ul>
            <Link
              to="/booking"
              className="inline-block mt-5 px-5 py-2.5 rounded-full bg-[#0B2545] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#06162B] transition-colors"
            >
              Enquire Now
            </Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} Gulmarg Ski Himalaya. All rights reserved. •{' '}
            <span className="text-slate-300 font-medium">Powered by Umer Farooq</span>
          </p>
          <div className="flex items-center gap-5">
            <Link to="/contact" className="hover:text-slate-300">
              Contact Us
            </Link>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-[#A8DADC] transition-colors"
            >
              <Shield className="w-3.5 h-3.5" />
              Admin Dashboard
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
