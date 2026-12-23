import React from 'react';
import { AppPage } from './Navbar';

interface FooterProps {
  onNavigate?: (page: AppPage, targetSectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLink = (e: React.MouseEvent, page: AppPage, sectionId?: string) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(page, sectionId);
    } else {
      window.location.hash = `#/${page}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-white text-slate-700 border-t border-slate-200 pt-8 pb-6">
      {/* 1. Centered Blue + Black Copyright Banner & QR Code Strip matching Video frame_33.jpg */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2">
          <div className="flex-1 w-full max-w-2xl overflow-hidden shadow-xs">
            <div className="bg-[#2a5fa7] text-white py-2 px-4 text-center text-[11px] sm:text-xs font-semibold tracking-wider uppercase">
              COPYRIGHT © {new Date().getFullYear()} HISENSE INTERNATIONAL ALL RIGHTS RESERVED
            </div>
            <div className="bg-black text-white py-1.5 px-4 text-center text-[10px] sm:text-[11px] font-medium tracking-wider uppercase">
              48-MAIN MULTAN ROAD, LAHORE · CEO MR. HAFIZ ASIF ALI
            </div>
          </div>

          {/* Crisp QR Code Block matching frame_33.jpg */}
          <div
            className="w-16 h-16 bg-white border border-slate-300 p-1 shrink-0 shadow-2xs"
            title="Hisense International Verified Trade Portal"
          >
            <svg viewBox="0 0 21 21" className="w-full h-full fill-slate-900">
              <rect x="0" y="0" width="7" height="7" />
              <rect x="1" y="1" width="5" height="5" fill="#fff" />
              <rect x="2" y="2" width="3" height="3" />
              <rect x="14" y="0" width="7" height="7" />
              <rect x="15" y="1" width="5" height="5" fill="#fff" />
              <rect x="16" y="2" width="3" height="3" />
              <rect x="0" y="14" width="7" height="7" />
              <rect x="1" y="15" width="5" height="5" fill="#fff" />
              <rect x="2" y="16" width="3" height="3" />
              <rect x="9" y="1" width="2" height="2" />
              <rect x="11" y="4" width="2" height="3" />
              <rect x="8" y="8" width="5" height="5" />
              <rect x="9" y="9" width="3" height="3" fill="#fff" />
              <rect x="10" y="10" width="1" height="1" />
              <rect x="15" y="9" width="2" height="2" />
              <rect x="18" y="11" width="3" height="2" />
              <rect x="14" y="14" width="3" height="3" />
              <rect x="18" y="16" width="3" height="5" />
              <rect x="9" y="15" width="3" height="2" />
              <rect x="11" y="18" width="2" height="3" />
            </svg>
          </div>
        </div>
      </div>

      {/* 2. White 5-Column Directory Footer matching frame_33.jpg */}
      <div className="border-t border-slate-200 pt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 text-[11px] text-slate-600">
            <div>
              <h4 className="font-bold text-slate-900 text-xs mb-3">Get support</h4>
              <ul className="space-y-2">
                <li>
                  <button onClick={(e) => handleLink(e, 'contact')} className="hover:text-slate-950 cursor-pointer">
                    Help Center
                  </button>
                </li>
                <li>
                  <button onClick={(e) => handleLink(e, 'contact')} className="hover:text-slate-950 cursor-pointer">
                    Live chat
                  </button>
                </li>
                <li>
                  <button onClick={(e) => handleLink(e, 'about')} className="hover:text-slate-950 cursor-pointer">
                    Check order status
                  </button>
                </li>
                <li>
                  <button onClick={(e) => handleLink(e, 'about')} className="hover:text-slate-950 cursor-pointer">
                    After-sales policy
                  </button>
                </li>
                <li>
                  <button onClick={(e) => handleLink(e, 'contact')} className="hover:text-slate-950 cursor-pointer">
                    Technical support
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 text-xs mb-3">Trade Assurance</h4>
              <ul className="space-y-2">
                <li>
                  <button onClick={(e) => handleLink(e, 'about')} className="hover:text-slate-950 cursor-pointer">
                    Safe &amp; easy payments
                  </button>
                </li>
                <li>
                  <button onClick={(e) => handleLink(e, 'about')} className="hover:text-slate-950 cursor-pointer">
                    ISO 13485 compliance
                  </button>
                </li>
                <li>
                  <button onClick={(e) => handleLink(e, 'about')} className="hover:text-slate-950 cursor-pointer">
                    On-time shipping
                  </button>
                </li>
                <li>
                  <button onClick={(e) => handleLink(e, 'contact')} className="hover:text-slate-950 cursor-pointer">
                    After-sales protections
                  </button>
                </li>
                <li>
                  <button onClick={(e) => handleLink(e, 'home', 'certifications-section')} className="hover:text-slate-950 cursor-pointer">
                    Product monitoring services
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 text-xs mb-3">Source on Hisense</h4>
              <ul className="space-y-2">
                <li>
                  <button onClick={(e) => handleLink(e, 'products')} className="hover:text-slate-950 cursor-pointer">
                    Request for Quotation
                  </button>
                </li>
                <li>
                  <button onClick={(e) => handleLink(e, 'home', 'dept-overview-grid')} className="hover:text-slate-950 cursor-pointer">
                    9 Medical Divisions
                  </button>
                </li>
                <li>
                  <button onClick={(e) => handleLink(e, 'contact')} className="hover:text-slate-950 cursor-pointer">
                    Global export logistics
                  </button>
                </li>
                <li>
                  <button onClick={(e) => handleLink(e, 'about')} className="hover:text-slate-950 cursor-pointer">
                    Hospital tender packs
                  </button>
                </li>
                <li>
                  <button onClick={(e) => handleLink(e, 'home', 'exhibitions-section')} className="hover:text-slate-950 cursor-pointer">
                    Medical Expo gallery
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 text-xs mb-3">Partner Programs</h4>
              <ul className="space-y-2">
                <li>
                  <button onClick={(e) => handleLink(e, 'contact')} className="hover:text-slate-950 cursor-pointer">
                    OEM Manufacturing
                  </button>
                </li>
                <li>
                  <button onClick={(e) => handleLink(e, 'contact')} className="hover:text-slate-950 cursor-pointer">
                    Institutional Procurement
                  </button>
                </li>
                <li>
                  <button onClick={(e) => handleLink(e, 'contact')} className="hover:text-slate-950 cursor-pointer">
                    Become Regional Distributor
                  </button>
                </li>
                <li>
                  <button onClick={(e) => handleLink(e, 'about')} className="hover:text-slate-950 cursor-pointer">
                    Partnerships
                  </button>
                </li>
                <li>
                  <button onClick={(e) => handleLink(e, 'products')} className="hover:text-slate-950 cursor-pointer">
                    Download full catalog
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 text-xs mb-3">Get to know us</h4>
              <ul className="space-y-2">
                <li>
                  <button onClick={(e) => handleLink(e, 'about')} className="hover:text-slate-950 cursor-pointer">
                    About Hisense International
                  </button>
                </li>
                <li>
                  <button onClick={(e) => handleLink(e, 'about')} className="hover:text-slate-950 cursor-pointer">
                    Corporate responsibility
                  </button>
                </li>
                <li>
                  <button onClick={(e) => handleLink(e, 'home', 'exhibitions-section')} className="hover:text-slate-950 cursor-pointer">
                    News &amp; exhibitions
                  </button>
                </li>
                <li className="text-slate-500">+92 321-8000560</li>
                <li className="text-slate-500 truncate">hisenseinternational@gmail.com</li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal & Contact Strip matching frame_33.jpg */}
          <div className="mt-8 pt-5 border-t border-slate-100 text-center space-y-2 text-[11px] text-slate-500">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span>ISO 13485:2016</span>
              <span>|</span>
              <span>CE Medical Certified</span>
              <span>|</span>
              <span>FDA Approved</span>
              <span>|</span>
              <span>DRAP Verified Exporter</span>
            </div>
            <div>
              © 2010–{new Date().getFullYear()} Hisense International · 48-Main Multan Road, Lahore, Pakistan
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
