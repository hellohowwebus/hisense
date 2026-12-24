import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  ShoppingBag,
  ShieldCheck,
  Building2,
} from 'lucide-react';
import {
  CONTRACEPTIVE_FILTER_TABS,
  CONTRACEPTIVE_METHODS,
  CONTRACEPTIVE_PRODUCTS,
  CONTRACEPTIVE_SPECIALIZATIONS,
  CONTRACEPTIVE_STATS,
  ContraceptiveMethodKey,
  ContraceptiveMethodTile,
  ContraceptiveProduct,
} from '../../data/contraceptivesData';
import { Product } from '../../types';
import { CLINICAL_EASE, ScrollChoreo } from './MotionPrimitives';

interface ContraceptivesSectionProps {
  onAddToRfq?: (product: Product, quantity?: number) => void;
  onOpenRfq?: () => void;
}

const toCatalogProduct = (cp: ContraceptiveProduct): Product => ({
  id: cp.id,
  articleNo: cp.articleNo,
  name: `${cp.name} — ${cp.brand}`,
  category: 'gynecology',
  subcategory: cp.methodLabel,
  shortDesc: `${cp.composition} · ${cp.packSize}`,
  fullDesc: cp.description,
  specifications: [
    { label: 'Composition', value: cp.composition },
    { label: 'Brand', value: cp.brand },
    { label: 'Pack Size', value: cp.packSize },
    { label: 'Category', value: cp.methodLabel },
  ],
  features: [
    'Clinic and pharmacy sealed authentic stock',
    'Nationwide institutional & wholesale supply',
  ],
  certifications: ['DRAP / WHO Quality Reference'],
  image: cp.image,
  priceRange: 'Contact for wholesale quote',
  inStock: true,
  leadTime: '2–5 Business Days',
});

const MethodIcon: React.FC<{ iconKey: ContraceptiveMethodTile['iconKey'] }> = ({ iconKey }) => {
  switch (iconKey) {
    case 'pill':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" aria-hidden="true">
          <rect x="14" y="10" width="28" height="44" rx="4" fill="#ec008c" />
          {[0, 1, 2, 3, 4].map((row) => (
            <React.Fragment key={row}>
              <circle cx="22" cy={18 + row * 7} r="2.2" fill="#ffe0f2" />
              <circle cx="30" cy={18 + row * 7} r="2.2" fill="#ffe0f2" />
              <circle cx="37" cy={18 + row * 7} r="2.2" fill="#ffe0f2" />
            </React.Fragment>
          ))}
          <circle cx="44" cy="40" r="10" fill="#ffffff" stroke="#ec008c" strokeWidth="2.5" />
          <path d="M38 46L50 34" stroke="#0044b5" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'iud':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" aria-hidden="true">
          <path d="M16 18H48" stroke="#94a3b8" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M16 18C14 18 14 23 17 23" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M48 18C50 18 50 23 47 23" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M32 18V45" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M29 24H35M29 29H35M29 34H35M29 39H35" stroke="#d97706" strokeWidth="2" />
          <path d="M32 45C31 50 28 53 26 56M32 45C33 50 36 53 38 56" stroke="#475569" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'implant':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" aria-hidden="true">
          <path d="M14 50L30 30L46 14" stroke="#f5c6c0" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M30 34H44V52H26V40L30 34Z" fill="#ec008c" opacity="0.22" />
          <path d="M22 38L30 29" stroke="#ec008c" strokeWidth="3.2" strokeLinecap="round" />
          <rect x="28" y="34" width="16" height="16" rx="2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <path d="M32 46L40 38" stroke="#e11d48" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'shot':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" aria-hidden="true">
          <g transform="rotate(-45 32 32)">
            <rect x="24" y="18" width="16" height="28" rx="2" fill="#f8fafc" stroke="#ec008c" strokeWidth="2.5" />
            <rect x="26" y="28" width="12" height="16" fill="#ec008c" opacity="0.78" />
            <path d="M20 46H44" stroke="#0044b5" strokeWidth="3" strokeLinecap="round" />
            <path d="M32 46V56M27 56H37" stroke="#0044b5" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M32 18V7" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M28 24H32M28 29H32M28 34H32" stroke="#ec008c" strokeWidth="1.6" />
          </g>
        </svg>
      );
    case 'patch':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" aria-hidden="true">
          <rect x="13" y="15" width="32" height="32" rx="4" fill="#fde68a" stroke="#d97706" strokeWidth="1.5" />
          <rect x="20" y="22" width="18" height="18" rx="2" fill="#fcd34d" stroke="#b45309" strokeWidth="1.2" />
          {[24, 29, 34].map((x) =>
            [26, 31, 36].map((y) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="1" fill="#92400e" opacity="0.45" />
            ))
          )}
          <circle cx="44" cy="41" r="10" fill="#ffffff" stroke="#ec008c" strokeWidth="2.5" />
          <path d="M38 47L50 35" stroke="#0044b5" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'condom':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" aria-hidden="true">
          <path d="M24 22C24 16.5 27.5 13 32 13C36.5 13 40 16.5 40 22V46H24V22Z" fill="#ec008c" />
          <rect x="21" y="45" width="22" height="6" rx="3" fill="#be185d" />
          <path d="M28 22C28 19.5 29.5 18 32 18" stroke="#ffd6ec" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="32" cy="11" r="2.2" fill="#ec008c" />
        </svg>
      );
    case 'spermicide':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" aria-hidden="true">
          <path d="M20 14H38L35 44H23L20 14Z" fill="#fef08a" stroke="#64748b" strokeWidth="2" />
          <rect x="22" y="14" width="14" height="5" fill="#0044b5" />
          <rect x="25" y="44" width="8" height="8" rx="1.5" fill="#0044b5" />
          <path d="M24 28H34" stroke="#ec008c" strokeWidth="3" strokeLinecap="round" />
          <circle cx="44" cy="24" r="10" fill="#ffffff" stroke="#ec008c" strokeWidth="2.5" />
          <path d="M38 30L50 18" stroke="#0044b5" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'cap':
    default:
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" aria-hidden="true">
          <path d="M18 42C18 24 23 16 32 16C41 16 46 24 46 42H18Z" fill="#ec008c" stroke="#1e293b" strokeWidth="2.5" />
          <path d="M25 27C25 23 28 21 31 21" stroke="#ffd6ec" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="14" y="41" width="36" height="8" rx="4" fill="#0044b5" stroke="#1e293b" strokeWidth="2.5" />
        </svg>
      );
  }
};

const SpecializationRing: React.FC<{ value: number; label: string; gradId: string }> = ({
  value,
  label,
  gradId,
}) => {
  const size = 148;
  const stroke = 7;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference * (1 - value / 100);

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-[136px] h-[136px] sm:w-[148px] sm:h-[148px] flex items-center justify-center">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="w-full h-full -rotate-90 drop-shadow-[0_10px_22px_rgba(236,0,140,0.12)]"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ec008c" />
              <stop offset="100%" stopColor="#7b1fa2" />
            </linearGradient>
          </defs>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="#ffffff"
            stroke="#edf1f5"
            strokeWidth={stroke}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: targetOffset }}
            viewport={{ once: false, amount: 'some' }}
            transition={{ duration: 1.05, ease: CLINICAL_EASE }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
          <span className="text-2xl sm:text-[26px] font-extrabold text-[#ec008c] tabular-nums leading-none">
            {value}%
          </span>
          <span className="mt-1.5 text-[11px] font-semibold text-[#0044b5] leading-tight">
            {label}
          </span>
        </div>
      </div>
    </div>
  );
};

export const ContraceptivesSection: React.FC<ContraceptivesSectionProps> = ({
  onAddToRfq,
  onOpenRfq,
}) => {
  const [activeFilter, setActiveFilter] = useState<ContraceptiveMethodKey>('all');
  const [carouselIdx, setCarouselIdx] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [showAboutModal, setShowAboutModal] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<ContraceptiveProduct | null>(null);

  const totalSlides = CONTRACEPTIVE_PRODUCTS.length;

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCarouselIdx((prev) => (prev + 1) % totalSlides);
    }, 3600);
    return () => clearInterval(timer);
  }, [isPaused, totalSlides]);

  const activeSlide = CONTRACEPTIVE_PRODUCTS[carouselIdx];

  const filteredProducts =
    activeFilter === 'all'
      ? CONTRACEPTIVE_PRODUCTS
      : CONTRACEPTIVE_PRODUCTS.filter((p) => p.methodKey === activeFilter);

  const scrollToCatalog = (filterKey?: ContraceptiveMethodKey) => {
    if (filterKey) setActiveFilter(filterKey);
    const el = document.getElementById('contraceptives-catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleInquireProduct = (cp: ContraceptiveProduct) => {
    if (onAddToRfq) {
      onAddToRfq(toCatalogProduct(cp), 1);
    } else if (onOpenRfq) {
      onOpenRfq();
    }
    setSelectedProduct(null);
  };

  const prevSlide = () => setCarouselIdx((i) => (i - 1 + totalSlides) % totalSlides);
  const nextSlide = () => setCarouselIdx((i) => (i + 1) % totalSlides);

  return (
    <section
      id="contraceptives-pakistan"
      className="bg-white py-14 sm:py-20 border-t border-slate-100 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        {/* 1. Split Hero Banner: Magenta Card + 8 Contraceptive Method Tiles */}
        <ScrollChoreo yRange={[40, 0, -28]} scaleRange={[0.95, 1, 0.97]} opacityRange={[0.3, 1, 0.9]}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Hot Magenta Card */}
            <div className="lg:col-span-5 relative overflow-hidden rounded-md bg-[#ec008c] text-white p-8 sm:p-10 lg:p-11 flex flex-col justify-center min-h-[340px] shadow-[0_14px_38px_rgba(236,0,140,0.22)]">
              {/* Subtle geometric circle-arrow emblem matching screenshot */}
              <svg
                viewBox="0 0 260 260"
                className="pointer-events-none absolute right-[-28px] top-1/2 -translate-y-1/2 w-64 h-64 text-black/10"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="130" cy="130" r="102" stroke="currentColor" strokeWidth="20" />
                <polygon points="108,84 184,130 108,176" fill="currentColor" />
              </svg>

              <div className="relative z-10 max-w-md space-y-4">
                <h2 className="text-3xl sm:text-4xl font-extrabold leading-[1.15] tracking-tight">
                  <span className="block text-white">World leading</span>
                  <span className="block text-[#0044b5] mt-1">Contraceptives products</span>
                </h2>

                <p className="text-sm sm:text-[15px] leading-relaxed text-white/95 font-medium">
                  For providing complete resources to the tremendous manufacturers from the world to
                  right customers for their products &amp; Services in Pakistan started another
                  setup named Contraceptives Pakistan.
                </p>

                <div className="pt-3">
                  <button
                    onClick={() => scrollToCatalog('all')}
                    className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#0044b5] hover:bg-[#00348c] text-white text-sm font-bold shadow-md transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                  >
                    <span>Choose Methods</span>
                    <span className="w-5 h-5 rounded-full bg-white text-[#0044b5] flex items-center justify-center">
                      <ArrowRight className="w-3.5 h-3.5 stroke-[2.6]" />
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Light Slate Panel with 4×2 Method Tiles */}
            <div className="lg:col-span-7 rounded-md bg-[#eaf0f4] p-5 sm:p-7 flex items-center">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
                {CONTRACEPTIVE_METHODS.map((method) => {
                  const isActive = activeFilter === method.filterKey && activeFilter !== 'all';
                  return (
                    <motion.button
                      key={method.id}
                      whileHover={{ y: -4, scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ duration: 0.18 }}
                      onClick={() => scrollToCatalog(method.filterKey)}
                      className={`bg-white rounded-md px-3 py-5 flex flex-col items-center justify-center text-center gap-3 min-h-[136px] shadow-[0_6px_18px_rgba(15,23,42,0.06)] hover:shadow-[0_12px_26px_rgba(0,68,181,0.14)] border transition-all cursor-pointer ${
                        isActive ? 'border-[#ec008c]' : 'border-transparent hover:border-[#0044b5]/30'
                      }`}
                    >
                      <MethodIcon iconKey={method.iconKey} />
                      <span className="text-[13px] font-bold text-[#0044b5] leading-snug">
                        {method.label}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </ScrollChoreo>

        {/* 2. About Us & Our Specializations (3 Circular Progress Rings) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: About Us */}
          <ScrollChoreo
            className="lg:col-span-5"
            yRange={[36, 0, -24]}
            scaleRange={[0.96, 1, 0.98]}
            opacityRange={[0.3, 1, 0.9]}
          >
            <div className="space-y-4">
              <h3 className="text-3xl sm:text-4xl font-extrabold text-[#ec008c] tracking-tight">
                About us
              </h3>
              <h4 className="text-lg sm:text-xl font-extrabold text-[#0044b5]">
                Why people choose our products?
              </h4>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#0044b5]/90">
                We provide contraceptive medicines, devices and spread awareness in Pakistan about
                contraception by using all advanced methods news media, and social media. Ch.
                Liaquat Hanif CEO Contraceptives Pakistan Private Limited, A Successful senior
                executive, leading responsibilities in the pharmaceutical industry with 30 years
                experience in the Hansel Pharma, Healthcare Pharmaceutical Industry, and Information
                sectors recognized his abilities and awarded performance awards in recent years.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => setShowAboutModal(true)}
                  className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-[#ec008c] hover:bg-[#cf007b] text-white text-sm font-bold shadow-md transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                >
                  <span>Read more</span>
                  <span className="w-5 h-5 rounded-full bg-white text-[#ec008c] flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2.6]" />
                  </span>
                </button>
              </div>
            </div>
          </ScrollChoreo>

          {/* Right: Specializations + 3 Gradient Progress Rings */}
          <ScrollChoreo
            className="lg:col-span-7"
            yRange={[44, 0, -28]}
            scaleRange={[0.96, 1, 0.98]}
            opacityRange={[0.3, 1, 0.9]}
          >
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-3xl sm:text-4xl font-extrabold text-[#ec008c] tracking-tight">
                  Contraceptives Pakistan
                </h3>
                <h4 className="text-lg sm:text-xl font-extrabold text-[#0044b5]">
                  Our specializations
                </h4>
              </div>
              <div className="flex flex-wrap items-center justify-start sm:justify-between gap-6 pt-2">
                {CONTRACEPTIVE_SPECIALIZATIONS.map((spec, idx) => (
                  <SpecializationRing
                    key={spec.label}
                    value={spec.value}
                    label={spec.label}
                    gradId={`cp-spec-grad-${idx}`}
                  />
                ))}
              </div>
            </div>
          </ScrollChoreo>
        </div>

        {/* 3. Professional Experts & Our Products Interactive Carousel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Professional Experts */}
          <ScrollChoreo
            className="lg:col-span-6 text-center"
            yRange={[36, 0, -20]}
            opacityRange={[0.3, 1, 0.92]}
          >
            <h3 className="text-3xl sm:text-4xl font-extrabold text-[#ec008c] tracking-tight mb-6">
              Professional Experts
            </h3>
            <div className="bg-white rounded-md overflow-hidden flex items-end justify-center max-w-xl mx-auto">
              <img
                src="/assets/contraceptives/experts-team.jpg"
                alt="Contraceptives Pakistan medical specialists and doctors team"
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[340px] object-contain object-bottom"
              />
            </div>
          </ScrollChoreo>

          {/* Right: Our Products Carousel (Cycles All 18 Attached Images) */}
          <ScrollChoreo
            className="lg:col-span-6 text-center"
            yRange={[42, 0, -24]}
            opacityRange={[0.3, 1, 0.92]}
          >
            <h3 className="text-3xl sm:text-4xl font-extrabold text-[#ec008c] tracking-tight mb-6">
              Our Products
            </h3>

            <div
              className="relative max-w-lg mx-auto px-10 sm:px-12"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <button
                onClick={prevSlide}
                aria-label="Previous product"
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full flex items-center justify-center text-[#0044b5] hover:bg-[#eaf0f4] transition cursor-pointer"
              >
                <ChevronLeft className="w-7 h-7 stroke-[2.2]" />
              </button>

              <button
                onClick={nextSlide}
                aria-label="Next product"
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full flex items-center justify-center text-[#0044b5] hover:bg-[#eaf0f4] transition cursor-pointer"
              >
                <ChevronRight className="w-7 h-7 stroke-[2.2]" />
              </button>

              <div
                onClick={() => setSelectedProduct(activeSlide)}
                className="cursor-pointer group"
              >
                <div className="relative h-[220px] sm:h-[250px] flex items-center justify-center overflow-hidden bg-white rounded-md">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeSlide.id}
                      src={activeSlide.image}
                      alt={activeSlide.name}
                      referrerPolicy="no-referrer"
                      initial={{ opacity: 0, x: 24, scale: 0.96 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -24, scale: 0.96 }}
                      transition={{ duration: 0.3, ease: CLINICAL_EASE }}
                      className="max-h-full max-w-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                    />
                  </AnimatePresence>
                </div>

                <div className="mt-3">
                  <div className="text-base font-bold text-[#0044b5] group-hover:text-[#ec008c] transition-colors">
                    {activeSlide.name}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {activeSlide.brand} · {activeSlide.methodLabel}
                  </div>
                </div>
              </div>

              {/* Clean Dash Pagination matching screenshot */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
                {CONTRACEPTIVE_PRODUCTS.map((p, idx) => (
                  <button
                    key={p.id}
                    onClick={() => setCarouselIdx(idx)}
                    aria-label={`View ${p.name}`}
                    className={`h-[3px] rounded-full transition-all cursor-pointer ${
                      idx === carouselIdx
                        ? 'w-6 bg-[#ec008c]'
                        : 'w-3 bg-slate-300 hover:bg-[#0044b5]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </ScrollChoreo>
        </div>

        {/* 4. White Floating Stats Strip with Dashed Vertical Dividers */}
        <ScrollChoreo yRange={[30, 0, -18]} opacityRange={[0.3, 1, 0.95]}>
          <div className="bg-white rounded-md shadow-[0_12px_38px_rgba(15,23,42,0.08)] border border-slate-100 px-4 sm:px-6 py-8 sm:py-9">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-7">
              {CONTRACEPTIVE_STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`px-3 text-center flex flex-col items-center justify-start ${
                    idx < CONTRACEPTIVE_STATS.length - 1
                      ? 'lg:border-r lg:border-dashed lg:border-slate-300'
                      : ''
                  }`}
                >
                  <span className="text-3xl sm:text-[34px] font-extrabold text-[#ec008c] tabular-nums leading-none">
                    {stat.value}
                  </span>
                  <span className="mt-2.5 text-xs font-bold text-[#0044b5] leading-snug max-w-[130px]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </ScrollChoreo>

        {/* 5. Complete Interactive 18-Product Contraceptive Range Grid */}
        <div id="contraceptives-catalog" className="scroll-mt-28 space-y-7 pt-2">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#ec008c] tracking-tight">
                Complete Contraceptives Range
              </h3>
              <p className="text-sm text-[#0044b5] font-medium mt-1">
                Showing {filteredProducts.length} of {CONTRACEPTIVE_PRODUCTS.length} verified
                contraceptive medicines, IUDs, implants, and injectables
              </p>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              {CONTRACEPTIVE_FILTER_TABS.map((tab) => {
                const count =
                  tab.key === 'all'
                    ? CONTRACEPTIVE_PRODUCTS.length
                    : CONTRACEPTIVE_PRODUCTS.filter((p) => p.methodKey === tab.key).length;
                const active = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setActiveFilter(tab.key)}
                    className={`px-3.5 py-2 rounded-md text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
                      active
                        ? 'bg-[#0044b5] text-white shadow-sm'
                        : 'bg-[#eaf0f4] text-[#0044b5] hover:bg-[#ec008c] hover:text-white'
                    }`}
                  >
                    {tab.label} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((cp) => (
                <motion.div
                  layout
                  key={cp.id}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.24, ease: CLINICAL_EASE }}
                  onClick={() => setSelectedProduct(cp)}
                  className="group bg-white rounded-md border border-slate-200 hover:border-[#ec008c] hover:shadow-[0_12px_28px_rgba(236,0,140,0.12)] transition-all duration-200 p-4 flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="w-full aspect-[4/3] bg-white rounded flex items-center justify-center p-2 mb-3 overflow-hidden">
                      <img
                        src={cp.image}
                        alt={cp.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">
                      {cp.methodLabel} · {cp.brand}
                    </div>
                    <h4 className="mt-1 text-sm font-bold text-[#0044b5] group-hover:text-[#ec008c] transition-colors line-clamp-2 leading-snug">
                      {cp.name}
                    </h4>
                    <p className="mt-1 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {cp.composition}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-slate-500 truncate">
                      {cp.packSize}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleInquireProduct(cp);
                      }}
                      className="px-3 py-1.5 rounded-full bg-[#ec008c] hover:bg-[#cf007b] text-white text-[11px] font-bold whitespace-nowrap shrink-0 transition cursor-pointer"
                    >
                      Inquire
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* About Us Read More Modal */}
      <AnimatePresence>
        {showAboutModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAboutModal(false)}
            className="fixed inset-0 z-[80] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative space-y-4"
            >
              <button
                onClick={() => setShowAboutModal(false)}
                aria-label="Close"
                className="absolute top-4 right-4 p-1.5 rounded-full text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-2xl font-extrabold text-[#ec008c]">
                Contraceptives Pakistan Private Limited
              </h3>
              <h4 className="text-sm font-bold text-[#0044b5]">
                Leadership &amp; Nationwide Family Planning Mission
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed">
                We provide contraceptive medicines, devices and spread awareness in Pakistan about
                contraception by using all advanced methods, news media, and social media.
                Connecting world-leading manufacturers directly with clinics, hospitals, NGOs, and
                pharmacies nationwide across 6 regional branches.
              </p>
              <div className="p-4 rounded-lg bg-[#eaf0f4] space-y-1.5 text-sm">
                <div className="flex items-center gap-2 font-bold text-[#0044b5]">
                  <Building2 className="w-4 h-4 text-[#ec008c]" />
                  <span>Ch. Liaquat Hanif — Chief Executive Officer</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Over 30 years of senior executive leadership across Hansel Pharma, Healthcare
                  Pharmaceutical Industry, and Information sectors, recognized with national
                  performance awards.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => setShowAboutModal(false)}
                  className="px-4 py-2 rounded-full border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setShowAboutModal(false);
                    if (onOpenRfq) onOpenRfq();
                  }}
                  className="px-5 py-2 rounded-full bg-[#0044b5] hover:bg-[#00348c] text-white text-xs font-bold cursor-pointer"
                >
                  Request Wholesale Quote
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contraceptive Product Detail & Quick-Inquiry Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-[80] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 relative"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                aria-label="Close"
                className="absolute top-4 right-4 p-1.5 rounded-full text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                <div className="aspect-square bg-[#f8fafc] rounded-lg p-4 flex items-center justify-center">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                <div className="space-y-3">
                  <div className="text-xs font-medium text-slate-500">
                    {selectedProduct.methodLabel} · {selectedProduct.articleNo}
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#ec008c] leading-tight">
                    {selectedProduct.name}
                  </h3>
                  <div className="text-sm font-bold text-[#0044b5]">{selectedProduct.brand}</div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {selectedProduct.description}
                  </p>
                  <div className="pt-2 space-y-1.5 text-xs text-slate-700 border-t border-slate-100">
                    <div>
                      <span className="font-bold text-slate-900">Composition: </span>
                      {selectedProduct.composition}
                    </div>
                    <div>
                      <span className="font-bold text-slate-900">Pack Size: </span>
                      {selectedProduct.packSize}
                    </div>
                    <div className="flex items-center gap-1.5 text-emerald-700 font-semibold pt-1">
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                      <span>Available for Institutional &amp; Wholesale Supply</span>
                    </div>
                  </div>
                  <div className="pt-3 flex items-center gap-2">
                    <button
                      onClick={() => handleInquireProduct(selectedProduct)}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#0044b5] hover:bg-[#00348c] text-white text-xs font-bold cursor-pointer transition"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Inquiry Basket</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
