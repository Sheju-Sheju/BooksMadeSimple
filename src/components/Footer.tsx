import React from 'react';
import type { SiteContent } from '../types';
import type { PolicyKey } from '../data/faqAndPolicies';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  siteContent: SiteContent;
  onNavigateAbout: () => void;
  onNavigateContact: () => void;
  onNavigatePolicy: (policy: PolicyKey) => void;
  onNavigateManager: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  siteContent,
  onNavigateAbout,
  onNavigateContact,
  onNavigatePolicy,
  onNavigateManager,
}) => {
  return (
    <footer className="border-t border-slate-800 bg-[#080E1A] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <BrandLogo />
            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">
              {siteContent.tagline} Practical, carefully selected digital ebooks
              designed to make useful knowledge accessible and affordable.
            </p>
          </div>

          {/* Company Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-white">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={onNavigateAbout}
                  className="hover:text-white cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateContact}
                  className="hover:text-white cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateManager}
                  className="hover:text-white cursor-pointer"
                >
                  Store Manager
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Policies */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-white">Policies</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePolicy('privacy')}
                  className="hover:text-white cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePolicy('terms')}
                  className="hover:text-white cursor-pointer"
                >
                  Terms and Conditions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePolicy('refund')}
                  className="hover:text-white cursor-pointer"
                >
                  Refund Policy
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row — strictly no social media links or icons */}
        <div className="mt-10 pt-6 border-t border-slate-800/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} BooksMadeSimple. All rights reserved. We
            do not own any book. We translate them in simple English.
          </p>
          <p>All prices displayed in Indian Rupees (₹).</p>
        </div>
      </div>
    </footer>
  );
};
