import React, { useState, useEffect, useRef } from 'react';
import { HisenseLogo } from './HisenseLogo';
import {
  ShoppingBag,
  Menu,
  X,
  Search,
  ChevronDown,
  ChevronRight,
  ShieldCheck,
  Phone,
  Mail,
} from 'lucide-react';

export type AppPage = 'home' | 'about' | 'services' | 'blog' | 'contact' | 'product-detail' | 'products';

export interface ProductMenuCategory {
  id: string;
  name: string;
  articleRange: string;
  desc: string;
  badge: string;
  zip: string;
  hasChevron?: boolean;
}

export const PRODUCT_MENU_CATEGORIES: ProductMenuCategory[] = [
  {
    id: 'ivf-iui-icsi',
    name: 'IVF IUI ICSI Solution',
    articleRange: 'HS-IVF Series',
    desc: 'Fertility Monitoring, Ultrasound Probes & Biopsy Access Kits',
    badge: 'IVF & Fertility',
    zip: '/downloads/Hisense-Gynecology.zip',
  },
  {
    id: 'gastroenterology',
    name: 'Gastroenterology',
    articleRange: 'HS-GAS Series',
    desc: 'Endoscopic Band Ligators & Echogenic Biopsy Access Needles',
    badge: 'Gastroenterology',
    zip: '/downloads/Hisense-General-Surgery.zip',
  },
  {
    id: 'gynecology',
    name: 'Gynaecology',
    articleRange: 'HS-GYN Series',
    desc: 'Fetal Ultrasound Dopplers, Myoma Screws & Maternal Exam Equipment',
    badge: 'Gynaecology',
    zip: '/downloads/Hisense-Gynecology.zip',
    hasChevron: true,
  },
  {
    id: 'urology',
    name: 'Urology',
    articleRange: 'HS-URO Series',
    desc: 'TURP Loops, Penile Clamps, Stone Baskets, Cystoscopes & Stents',
    badge: 'Urology',
    zip: '/downloads/Hisense-Urology.zip',
  },
  {
    id: 'anesthesiology',
    name: 'Anesthesiology',
    articleRange: 'HS-ANS Series',
    desc: 'Veniscan Vein Finder, Ambu Silicone Bag & Video Laryngoscopes',
    badge: 'Anesthesiology',
    zip: '/downloads/Hisense-Anesthesiology.zip',
  },
  {
    id: 'general-surgery',
    name: 'General Surgery',
    articleRange: 'HS-GEN Series',
    desc: 'Suction Pumps, Bipolar Forceps, Pressure Infuser & Vein Strippers',
    badge: 'General Surgery',
    zip: '/downloads/Hisense-General-Surgery.zip',
    hasChevron: true,
  },
  {
    id: 'dermatology',
    name: 'Dermatology',
    articleRange: 'HS-DRM Series',
    desc: 'Mini Cryogun Liquid Nitrogen Spray & Lesion Treatment Units',
    badge: 'Dermatology',
    zip: '/downloads/Hisense-General-Surgery.zip',
  },
  {
    id: 'ent',
    name: 'ENT',
    articleRange: 'HS-ENT Series',
    desc: 'LED Otoscopes, Specula Sets & Rigid Diagnostic Endoscopes',
    badge: 'ENT',
    zip: '/downloads/Hisense-Others.zip',
  },
  {
    id: 'laparoscopy',
    name: 'Laparoscopy',
    articleRange: 'HS-LAP Series',
    desc: 'Myoma Screws, Endoscopy Scopes & Minimally Invasive Instruments',
    badge: 'Laparoscopy',
    zip: '/downloads/Hisense-General-Surgery.zip',
  },
  {
    id: 'cardiology',
    name: 'Cardiology',
    articleRange: 'HS-CRD Series',
    desc: 'PTCA Y Connectors, Introducer Sheaths, Transseptal & Manifolds',
    badge: 'Cardiology',
    zip: '/downloads/Hisense-Cardiology.zip',
  },
  {
    id: 'neurology',
    name: 'Neurology',
    articleRange: 'HS-NEU Series',
    desc: 'Leyla Retractors, Wilson Spinal Frame, Nuprep & Mayfield Clamps',
    badge: 'Neurology',
    zip: '/downloads/Hisense-Neurology.zip',
  },
  {
    id: 'surgical-diathermy',
    name: 'Surgical Diathermy',
    articleRange: 'HS-SDT Series',
    desc: 'TURP Electrodes, Smoke Evacuation Pencils & Bipolar Forceps',
    badge: 'Diathermy',
    zip: '/downloads/Hisense-General-Surgery.zip',
  },
  {
    id: 'basic-products',
    name: 'Basic Surgical Products',
    articleRange: 'HS-BSC Series',
    desc: 'Infuser Bags, Foley Catheters, Suction Units & Gel Headrests',
    badge: 'Basic Surgical',
    zip: '/downloads/Hisense-Others.zip',
  },
  {
    id: 'orthopedics',
    name: 'Orthopaedic',
    articleRange: 'HS-ORT Series',
    desc: 'Charnley Frames, Bone Drills, Pulse Lavage & Tourniquet Systems',
    badge: 'Orthopaedics',
    zip: '/downloads/Hisense-Orthopedics.zip',
  },
  {
    id: 'veterinary',
    name: 'Veterinary',
    articleRange: 'HS-VET Series',
    desc: 'Portable Suction, Infusion Bags & Silicone Drainage Catheters',
    badge: 'Veterinary',
    zip: '/downloads/Hisense-Others.zip',
  },
  {
    id: 'ungrouped',
    name: 'Ungrouped',
    articleRange: 'HS-OTH Series',
    desc: 'OT Tables, LED Lights, Positioning Gels & Clinical Accessories',
    badge: 'Ungrouped',
    zip: '/downloads/Hisense-OT-Equipment.zip',
  },
];

interface NavbarProps {
  rfqCount: number;
  onOpenRfq: () => void;
  currentPage: AppPage;
  onNavigate: (page: AppPage, targetSectionId?: string) => void;
  onSelectCategory?: (category: string) => void;
  onSearch?: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  rfqCount,
  onOpenRfq,
  currentPage,
  onNavigate,
  onSelectCategory,
  onSearch,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productDropdownOpen, setProductDropdownOpen] = useState(false);
  const [companyDropdownOpen, setCompanyDropdownOpen] = useState(false);
  const [mobileProductsExpanded, setMobileProductsExpanded] = useState(true);
  const [storeSearch, setStoreSearch] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const companyRef = useRef<HTMLDivElement>(null);
  const dropdownTimerRef = useRef<NodeJS.Timeout | null>(null);
  const companyTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProductDropdownOpen(false);
      }
      if (companyRef.current && !companyRef.current.contains(e.target as Node)) {
        setCompanyDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (page: AppPage, targetSectionId?: string) => {
    onNavigate(page, targetSectionId);
    setMobileMenuOpen(false);
    setProductDropdownOpen(false);
    setCompanyDropdownOpen(false);
  };

  const handleCategoryClick = (catId: string, directToProductsPage = true) => {
    if (onSelectCategory) {
      onSelectCategory(catId);
    }
    if (directToProductsPage) {
      handleNavClick('products');
    } else {
      handleNavClick('home', 'products');
    }
    setProductDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  const handleProductsEnter = () => {
    if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    setCompanyDropdownOpen(false);
    setProductDropdownOpen(true);
  };

  const handleProductsLeave = () => {
    dropdownTimerRef.current = setTimeout(() => {
      setProductDropdownOpen(false);
    }, 180);
  };

  const handleCompanyEnter = () => {
    if (companyTimerRef.current) clearTimeout(companyTimerRef.current);
    setProductDropdownOpen(false);
    setCompanyDropdownOpen(true);
  };

  const handleCompanyLeave = () => {
    companyTimerRef.current = setTimeout(() => {
      setCompanyDropdownOpen(false);
    }, 180);
  };

  const handleStoreSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = storeSearch.trim();
    if (onSearch) {
      onSearch(q);
    } else {
      if (onSelectCategory) onSelectCategory('all');
      handleNavClick('products');
    }
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 bg-white border-b border-slate-200 transition-shadow duration-300 ${
        isScrolled ? 'shadow-[0_6px_22px_rgba(15,23,42,0.12)]' : 'shadow-[0_1px_6px_rgba(0,0,0,0.05)]'
      }`}
    >
      {/* Row 1: Official Hisense International Supplier Header */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          {/* Left: Brand Logo + Verified Supplier Note */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center shrink-0 cursor-pointer text-left"
              aria-label="Hisense International Home"
            >
              <HisenseLogo size="lg" light={false} />
            </button>

            <div className="hidden lg:flex items-center gap-2 pl-3 border-l border-slate-200 text-[11px] text-slate-600">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-bold">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                Verified Supplier
              </span>
              <span className="text-slate-400">·</span>
              <span className="font-medium text-slate-700 whitespace-nowrap">16 yrs · Lahore OEM</span>
            </div>
          </div>

          {/* Center: Clean Store Search */}
          <form
            onSubmit={handleStoreSearch}
            className="hidden md:flex items-center flex-1 max-w-sm lg:max-w-md border-2 border-[#0f5298] rounded-full overflow-hidden bg-white h-10 shadow-2xs"
          >
            <input
              type="text"
              value={storeSearch}
              onChange={(e) => setStoreSearch(e.target.value)}
              placeholder="Search medical instruments..."
              className="w-full px-4 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none bg-transparent"
            />
            <button
              type="submit"
              className="h-full px-4 bg-[#0f5298] hover:bg-[#0a3b73] text-white flex items-center justify-center transition cursor-pointer"
              aria-label="Search store"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Right: Direct Hisense Contact + Inquiry Basket */}
          <div className="flex items-center gap-3.5 shrink-0">
            <a
              href="tel:+923218000560"
              className="hidden xl:flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-[#0f5298] transition whitespace-nowrap"
            >
              <span className="w-7 h-7 rounded-full bg-blue-50 text-[#0f5298] flex items-center justify-center">
                <Phone className="w-3.5 h-3.5" />
              </span>
              <span>+92 321-8000560</span>
            </a>

            <button
              onClick={onOpenRfq}
              className="px-4 py-2 rounded-full border-2 border-[#0f5298] text-[#0f5298] hover:bg-[#0f5298] hover:text-white text-xs font-bold flex items-center gap-2 transition cursor-pointer whitespace-nowrap group"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Inquiry Basket</span>
              {rfqCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-[#0f5298] group-hover:bg-white text-white group-hover:text-[#0f5298] text-[10px] font-bold leading-none transition-colors">
                  {rfqCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded-lg text-slate-700 hover:bg-slate-100 border border-slate-200 cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Row 2: Hisense Corporate Deep Navy Navigation Strip */}
      <nav className="hidden md:block bg-[#0c2a4d] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center h-11 text-[13px] font-medium">
          <button
            onClick={() => handleNavClick('home')}
            className={`h-full px-5 transition cursor-pointer whitespace-nowrap ${
              currentPage === 'home' ? 'bg-[#0f5298] text-white font-semibold' : 'text-white/95 hover:bg-[#143d6b]'
            }`}
          >
            Home
          </button>

          {/* Products Dropdown */}
          <div
            ref={dropdownRef}
            className="relative h-full flex items-center"
            onMouseEnter={handleProductsEnter}
            onMouseLeave={handleProductsLeave}
          >
            <button
              onClick={() => handleNavClick('products')}
              className={`h-full px-5 flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                currentPage === 'products' || currentPage === 'product-detail' || productDropdownOpen
                  ? 'bg-[#0f5298] text-white font-semibold'
                  : 'text-white/95 hover:bg-[#143d6b]'
              }`}
              aria-expanded={productDropdownOpen}
            >
              <span>Products</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  productDropdownOpen ? 'rotate-180 text-white' : 'text-white/80'
                }`}
              />
            </button>

            {productDropdownOpen && (
              <div
                className="absolute top-full left-0 w-64 bg-white rounded-b border border-slate-200 shadow-xl py-1.5 z-50 max-h-[75vh] overflow-y-auto"
                onMouseEnter={handleProductsEnter}
                onMouseLeave={handleProductsLeave}
              >
                <button
                  onClick={() => handleCategoryClick('all', true)}
                  className="w-full text-left px-4 py-2 text-[13px] font-medium text-slate-900 hover:bg-blue-50 hover:text-[#0f5298] transition cursor-pointer border-b border-slate-100"
                >
                  See all categories
                </button>
                {PRODUCT_MENU_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryClick(cat.id, true)}
                    className="w-full text-left px-4 py-2 text-[13px] font-normal text-slate-800 hover:bg-blue-50 hover:text-[#0f5298] transition cursor-pointer flex items-center justify-between"
                  >
                    <span className="truncate">{cat.name}</span>
                    {cat.hasChevron && <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Company Profile Dropdown */}
          <div
            ref={companyRef}
            className="relative h-full flex items-center"
            onMouseEnter={handleCompanyEnter}
            onMouseLeave={handleCompanyLeave}
          >
            <button
              onClick={() => handleNavClick('about')}
              className={`h-full px-5 flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                currentPage === 'about' || companyDropdownOpen
                  ? 'bg-[#0f5298] text-white font-semibold'
                  : 'text-white/95 hover:bg-[#143d6b]'
              }`}
              aria-expanded={companyDropdownOpen}
            >
              <span>Company profile</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  companyDropdownOpen ? 'rotate-180 text-white' : 'text-white/80'
                }`}
              />
            </button>

            {companyDropdownOpen && (
              <div
                className="absolute top-full left-0 w-52 bg-white rounded-b border border-slate-200 shadow-xl py-1.5 z-50"
                onMouseEnter={handleCompanyEnter}
                onMouseLeave={handleCompanyLeave}
              >
                <button
                  onClick={() => handleNavClick('about')}
                  className="w-full text-left px-4 py-2 text-[13px] text-slate-800 hover:bg-blue-50 hover:text-[#0f5298] transition cursor-pointer"
                >
                  Company Overview
                </button>
                <button
                  onClick={() => handleNavClick('services')}
                  className="w-full text-left px-4 py-2 text-[13px] text-slate-800 hover:bg-blue-50 hover:text-[#0f5298] transition cursor-pointer"
                >
                  Capabilities &amp; OEM
                </button>
                <button
                  onClick={() => handleNavClick('home', 'exhibitions-section')}
                  className="w-full text-left px-4 py-2 text-[13px] text-slate-800 hover:bg-blue-50 hover:text-[#0f5298] transition cursor-pointer"
                >
                  Exhibitions &amp; Quality
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => handleNavClick('home', 'dept-overview-grid')}
            className="h-full px-5 text-white/95 hover:bg-[#143d6b] transition cursor-pointer whitespace-nowrap"
          >
            Clinical Divisions
          </button>

          <button
            onClick={() => handleNavClick('home', 'contraceptives-pakistan')}
            className="h-full px-5 text-white/95 hover:bg-[#ec008c] transition cursor-pointer whitespace-nowrap"
          >
            Contraceptives
          </button>

          <button
            onClick={() => handleNavClick('contact')}
            className={`h-full px-5 transition cursor-pointer whitespace-nowrap ${
              currentPage === 'contact' ? 'bg-[#0f5298] text-white font-semibold' : 'text-white/95 hover:bg-[#143d6b]'
            }`}
          >
            Contacts
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-5 py-4 shadow-xl space-y-2 max-h-[80vh] overflow-y-auto">
          <form
            onSubmit={handleStoreSearch}
            className="flex items-center border-2 border-[#0f5298] rounded-full overflow-hidden bg-white h-10 mb-3"
          >
            <input
              type="text"
              value={storeSearch}
              onChange={(e) => setStoreSearch(e.target.value)}
              placeholder="Search medical instruments..."
              className="w-full px-3.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              className="h-full px-4 bg-[#0f5298] text-white flex items-center justify-center"
              aria-label="Search store"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>

          <button
            onClick={() => handleNavClick('home')}
            className="w-full text-left py-2 text-xs font-bold text-slate-800 border-b border-slate-100"
          >
            Home
          </button>

          <div className="border-b border-slate-100 pb-2">
            <button
              onClick={() => setMobileProductsExpanded(!mobileProductsExpanded)}
              className="w-full flex items-center justify-between py-2 text-xs font-bold text-slate-800"
            >
              <span>Products (16 Categories)</span>
              <ChevronDown className={`w-4 h-4 ${mobileProductsExpanded ? 'rotate-180' : ''}`} />
            </button>
            {mobileProductsExpanded && (
              <div className="pl-3 flex flex-col gap-0.5">
                <button
                  onClick={() => handleCategoryClick('all', true)}
                  className="text-left py-1.5 text-xs font-bold text-[#0f5298]"
                >
                  See all categories
                </button>
                {PRODUCT_MENU_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryClick(cat.id, true)}
                    className="text-left py-1 text-xs text-slate-700 flex items-center justify-between pr-2"
                  >
                    <span>{cat.name}</span>
                    {cat.hasChevron && <ChevronRight className="w-3 h-3 text-slate-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => handleNavClick('home', 'contraceptives-pakistan')}
            className="w-full text-left py-2 text-xs font-bold text-[#ec008c] border-b border-slate-100"
          >
            Contraceptives Pakistan
          </button>

          <button
            onClick={() => handleNavClick('about')}
            className="w-full text-left py-2 text-xs font-bold text-slate-800 border-b border-slate-100"
          >
            Company profile
          </button>

          <button
            onClick={() => handleNavClick('contact')}
            className="w-full text-left py-2 text-xs font-bold text-slate-800 border-b border-slate-100"
          >
            Contacts
          </button>

          <div className="pt-2 flex flex-col gap-1.5 text-xs text-slate-600">
            <a href="tel:+923218000560" className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-blue-600" /> +92 321-8000560
            </a>
            <a href="mailto:hisenseinternational@gmail.com" className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-blue-600" /> hisenseinternational@gmail.com
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
