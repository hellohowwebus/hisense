import React from 'react';
import { motion } from 'motion/react';
import {
  SPECIALTY_DIRECTORY,
  CERTIFICATIONS_DATA,
  EXHIBITION_GALLERY,
} from '../../data/storefrontData';
import {
  AnimatedCounter,
  CLINICAL_EASE,
  ScrollChoreo,
  ScrollCurtainImage,
  ScrollDepthSection,
  ScrollParallaxFloat,
  ScrollRuleLine,
  TiltHoverCard,
} from './MotionPrimitives';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Compass,
  Globe,
  Mail,
  Phone,
  ShieldCheck,
  Users,
  BadgeDollarSign,
  PlayCircle,
} from 'lucide-react';

interface CorporateImpactSectionsProps {
  onNavigateAbout: () => void;
  onNavigateProducts: (categoryId?: string) => void;
  onNavigateContact: () => void;
  onOpenRfq: () => void;
}

export const CorporateImpactSections: React.FC<CorporateImpactSectionsProps> = ({
  onNavigateAbout,
  onNavigateProducts,
  onNavigateContact,
  onOpenRfq,
}) => {
  return (
    <>
      {/* 1. ESTABLISHED 2010 — Full-Width Dramatic Split Parallax */}
      <section className="py-20 sm:py-28 bg-white overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Content Sweeping In Continuously */}
            <ScrollChoreo
              xRange={[-70, 0, -25]}
              yRange={[30, 0, -20]}
              scaleRange={[0.92, 1, 0.96]}
              opacityRange={[0.2, 1, 0.85]}
              className="lg:col-span-6"
            >
              <div className="space-y-6">
              <div className="inline-block px-4 py-1.5 rounded-full bg-slate-100 text-xs font-bold uppercase tracking-widest text-slate-600">
                ESTABLISHED 2010
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-slate-950 tracking-tight leading-[1.08]">
                Engineering the
                <br />
                Future of{' '}
                <span className="text-[#0044b5]">Healthcare</span>
              </h2>

              <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-xl">
                Founded by CEO <strong className="text-slate-700">Mr. Hafiz Asif Ali</strong>,{' '}
                <strong className="text-slate-700">HISENSE INTERNATIONAL</strong> stands at the
                intersection of surgical precision and technological innovation. Headquartered at
                48-Main Multan Road, Lahore, we deliver world-class medical solutions to the global stage.
              </p>

              {/* Two Stacked Highlight Rows */}
              <div className="space-y-4">
                <motion.div
                  whileHover={{ x: 8, y: -2 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                  className="p-5 rounded-2xl bg-slate-50/90 hover:bg-slate-100 border border-slate-100 hover:border-blue-200 hover:shadow-md flex items-start gap-4 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#0044b5] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-bold text-slate-900">OEM &amp; Design Excellence</div>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-snug">
                      Custom engineering services tailored for global medical standards.
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 8, y: -2 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                  className="p-5 rounded-2xl bg-slate-50/90 hover:bg-slate-100 border border-slate-100 hover:border-blue-200 hover:shadow-md flex items-start gap-4 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#0044b5] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-bold text-slate-900">Surgical Precision</div>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-snug">
                      Specialized products designed for the most demanding operating environments.
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Bold Animated Metrics */}
              <div className="pt-3 flex items-center gap-12">
                <div>
                  <div className="text-4xl font-black text-slate-950">
                    <AnimatedCounter target={15} suffix="+" />
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mt-1">
                    YEARS OF INNOVATION
                  </div>
                </div>
                <div>
                  <div className="text-4xl font-black text-slate-950">
                    <AnimatedCounter target={50} suffix="+" />
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mt-1">
                    GLOBAL MARKETS
                  </div>
                </div>
              </div>
              </div>
            </ScrollChoreo>

            {/* Right Asymmetric 3-Tile Collage with Strong Independent Counter-Parallax */}
            <div className="lg:col-span-6 space-y-5">
              <ScrollParallaxFloat yRange={[-35, 35]} rotateRange={[-2, 2]}>
                <ScrollCurtainImage className="rounded-3xl border border-slate-200 shadow-lg bg-white h-60 sm:h-72 group">
                  <img
                    src="/assets/images/departments/hisense_signboard_office_1795293203476.jpg"
                    alt="Hisense International Headquarters Signboard"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </ScrollCurtainImage>
              </ScrollParallaxFloat>

              <div className="grid grid-cols-12 gap-5 items-stretch">
                <ScrollParallaxFloat yRange={[48, -38]} rotateRange={[2.5, -2.5]} className="col-span-6">
                  <ScrollCurtainImage
                    delay={0.08}
                    className="rounded-3xl border border-slate-200 shadow-lg h-60 sm:h-68 group"
                  >
                    <img
                      src="/assets/exact/est_surgeon_prep.jpg"
                      alt="Clinical Engineering & Surgical Theater"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </ScrollCurtainImage>
                </ScrollParallaxFloat>

                <ScrollParallaxFloat yRange={[-45, 42]} rotateRange={[-3, 3]} className="col-span-6">
                  <div className="relative rounded-3xl border border-slate-200 shadow-lg h-60 sm:h-68 bg-[#2c1e16] overflow-visible">
                    <ScrollCurtainImage delay={0.14} className="w-full h-full rounded-3xl">
                      <img
                        src="/assets/exact/est_iso_frame.jpg"
                        alt="ISO Certified Quality Frame"
                        className="w-full h-full object-cover hover:scale-108 transition-transform duration-700"
                      />
                    </ScrollCurtainImage>

                    {/* Floating ISO Badge */}
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                      whileHover={{ scale: 1.08 }}
                      className="absolute -bottom-4 right-3 left-5 bg-white rounded-2xl shadow-[0_14px_34px_rgba(0,0,0,0.18)] border border-slate-100 px-4 py-3 flex items-center gap-3 z-10"
                    >
                      <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <div className="text-xs font-black text-slate-900 leading-tight">
                          ISO Certified
                        </div>
                        <div className="text-[10.5px] text-slate-500 leading-tight">
                          Quality Guaranteed
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </ScrollParallaxFloat>
              </div>

              <div className="pt-6 flex justify-center lg:justify-start">
                <motion.button
                  whileHover={{ scale: 1.06, y: -3 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={onNavigateAbout}
                  className="px-8 py-3.5 rounded-full bg-[#0044b5] hover:bg-[#003591] text-white text-sm font-bold flex items-center gap-2.5 shadow-md hover:shadow-xl transition cursor-pointer group"
                >
                  <span>Explore Our Legacy</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Precision Mobility Solutions — Full-Width 3x3 Tall Cards with Dramatic 3-Column Scroll Parallax */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-[#e4faef]/85 via-[#f2fcf8] to-white overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollChoreo
            yRange={[55, 0, -30]}
            scaleRange={[0.85, 1, 0.95]}
            opacityRange={[0.2, 1, 0.85]}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight">
              Precision Mobility Solutions
            </h2>
            <ScrollRuleLine className="w-28 h-[3px] mx-auto mt-4 rounded-full bg-gradient-to-r from-[#0044b5] via-[#0ea5e9] to-[#10b981]" />
            <p className="text-sm sm:text-base text-slate-500 mt-4 leading-relaxed">
              Redefining independence through aerospace-grade engineering and intuitive, human-centric design.
            </p>
          </ScrollChoreo>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
            {SPECIALTY_DIRECTORY.map((item, idx) => {
              const col = idx % 3;
              const yRange: [number, number, number] =
                col === 1 ? [100, 0, -55] : [55, 0, -25];
              const xRange: [number, number, number] =
                col === 0 ? [-55, 0, -18] : col === 2 ? [55, 0, 18] : [0, 0, 0];
              const rotateRange: [number, number, number] =
                col === 0 ? [-4.5, 0, -1] : col === 2 ? [4.5, 0, 1] : [0, 0, 0];

              return (
                <ScrollChoreo
                  key={item.id}
                  xRange={xRange}
                  yRange={yRange}
                  rotateRange={rotateRange}
                  rotateXRange={[22, 0, -6]}
                  scaleRange={[0.83, 1, 0.94]}
                  opacityRange={[0.25, 1, 0.85]}
                >
                  <TiltHoverCard
                    onClick={() => onNavigateProducts(item.filterId)}
                    maxTilt={10}
                    className="group h-full bg-white rounded-[28px] border border-slate-100 hover:border-cyan-300 shadow-[0_12px_36px_rgba(0,0,0,0.06)] hover:shadow-[0_28px_56px_rgba(15,82,152,0.18)] transition-shadow duration-300 overflow-hidden cursor-pointer flex flex-col"
                  >
                    <div className="h-56 sm:h-64 w-full bg-slate-50 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-600"
                      />
                    </div>
                    <div className="p-6 text-center space-y-3 flex-1">
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#0044b5] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed">
                        {item.itemsList}
                      </p>
                    </div>
                  </TiltHoverCard>
                </ScrollChoreo>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Global Healthcare Impact — Dark Matte Section with Expanding Orbs & 3-Card Fan */}
      <section className="relative py-20 sm:py-28 bg-[#0d0f13] text-white overflow-hidden">
        <motion.div
          aria-hidden="true"
          animate={{ scale: [0.85, 1.35, 0.85], opacity: [0.22, 0.42, 0.22] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-32 left-1/5 w-[480px] h-[480px] rounded-full bg-indigo-500/30 blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1.3, 0.85, 1.3], opacity: [0.2, 0.38, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -bottom-32 right-1/5 w-[480px] h-[480px] rounded-full bg-sky-500/25 blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollChoreo
            yRange={[55, 0, -25]}
            scaleRange={[0.85, 1, 0.96]}
            opacityRange={[0.2, 1, 0.85]}
          >
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              Global Healthcare Impact
            </h2>
            <ScrollRuleLine className="w-28 h-[3px] mx-auto mt-4 rounded-full bg-gradient-to-r from-[#818cf8] via-[#38bdf8] to-[#f43f5e]" />
            <p className="text-sm sm:text-base text-slate-400 mt-4 max-w-2xl mx-auto leading-relaxed">
              Driving innovation and accessibility in medical technology across the globe through strategic partnerships.
            </p>
          </ScrollChoreo>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-7">
            <ScrollChoreo
              xRange={[-90, 0, -25]}
              yRange={[55, 0, -20]}
              rotateRange={[-6, 0, -2]}
              scaleRange={[0.84, 1, 0.94]}
            >
              <div className="h-full p-9 rounded-3xl bg-[#181a20] hover:bg-[#1e212a] border border-white/10 hover:border-indigo-400/50 text-center space-y-3 transition-all hover:-translate-y-2 hover:shadow-[0_22px_48px_rgba(99,102,241,0.22)] duration-300">
                <div className="text-5xl sm:text-6xl font-black text-[#818cf8]">
                  <AnimatedCounter target={50} />
                </div>
                <div className="text-sm sm:text-base font-bold text-slate-100">Countries Served</div>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  A robust distribution network spanning five continents, ensuring critical medical supplies reach those in need.
                </p>
              </div>
            </ScrollChoreo>

            <ScrollChoreo
              yRange={[95, 0, -35]}
              scaleRange={[0.78, 1, 0.92]}
            >
              <div className="h-full p-9 rounded-3xl bg-[#181a20] hover:bg-[#1e212a] border border-white/10 hover:border-sky-400/50 text-center space-y-3 transition-all hover:-translate-y-2 hover:shadow-[0_22px_48px_rgba(56,189,248,0.22)] duration-300">
                <div className="text-5xl sm:text-6xl font-black text-[#38bdf8]">
                  <AnimatedCounter target={12000} />
                </div>
                <div className="text-sm sm:text-base font-bold text-slate-100">Successful Installations</div>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Over 12,000 medical facilities equipped with our state-of-the-art surgical and diagnostic solutions.
                </p>
              </div>
            </ScrollChoreo>

            <ScrollChoreo
              xRange={[90, 0, 25]}
              yRange={[55, 0, -20]}
              rotateRange={[6, 0, 2]}
              scaleRange={[0.84, 1, 0.94]}
            >
              <div className="h-full p-9 rounded-3xl bg-[#181a20] hover:bg-[#1e212a] border border-white/10 hover:border-rose-400/50 text-center space-y-3 transition-all hover:-translate-y-2 hover:shadow-[0_22px_48px_rgba(244,63,94,0.22)] duration-300">
                <div className="text-5xl sm:text-6xl font-black text-[#f43f5e]">24/7</div>
                <div className="text-sm sm:text-base font-bold text-slate-100">Technical Support</div>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Round-the-clock expert assistance and maintenance services to ensure zero downtime in critical care environments.
                </p>
              </div>
            </ScrollChoreo>
          </div>

          {/* 4. Global Sales Network Inner Card with Rotating Scroll Globes */}
          <ScrollDepthSection className="mt-16">
            <div className="rounded-[32px] bg-gradient-to-b from-[#171923] to-[#11131a] border border-white/10 p-8 sm:p-14">
              <h3 className="text-2xl sm:text-4xl font-black bg-gradient-to-r from-[#f59e0b] to-[#b45309] bg-clip-text text-transparent">
                Global Sales Network
              </h3>

              <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  { name: 'North America', img: '/assets/exact/globe_north_america.jpg' },
                  { name: 'Africa', img: '/assets/exact/globe_africa.jpg' },
                  { name: 'Asia Pacific', img: '/assets/exact/globe_asia_pacific.jpg' },
                  { name: 'Latin America', img: '/assets/exact/globe_latin_america.jpg' },
                ].map((region, idx) => (
                  <ScrollParallaxFloat
                    key={region.name}
                    yRange={idx % 2 === 0 ? [38, -38] : [-32, 32]}
                    rotateRange={idx % 2 === 0 ? [-32, 32] : [32, -32]}
                    scaleRange={[0.88, 1.1]}
                  >
                    <div
                      onClick={onNavigateContact}
                      className="flex flex-col items-center cursor-pointer group"
                    >
                      <motion.div
                        whileHover={{ scale: 1.15 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                        className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border-2 border-sky-400/50 flex items-center justify-center relative overflow-hidden shadow-[0_0_36px_rgba(56,189,248,0.34)] group-hover:shadow-[0_0_58px_rgba(56,189,248,0.68)] transition-shadow bg-[#171923]"
                      >
                        <img
                          src={region.img}
                          alt={region.name}
                          className="w-full h-full object-cover scale-110 group-hover:scale-120 transition-transform duration-500"
                        />
                      </motion.div>
                      <div className="text-sm sm:text-base font-bold text-slate-200 mt-4 group-hover:text-sky-300 transition-colors">
                        {region.name}
                      </div>
                    </div>
                  </ScrollParallaxFloat>
                ))}
              </div>
            </div>
          </ScrollDepthSection>
        </div>
      </section>

      {/* 5. Product Showcase Split — Dramatic Horizontal Scroll Converge */}
      <section className="py-20 sm:py-24 bg-white overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollChoreo yRange={[48, 0, -24]} scaleRange={[0.86, 1, 0.96]}>
            <h2 className="text-3xl sm:text-5xl font-black text-center bg-gradient-to-r from-[#92400e] via-[#b45309] to-[#78350f] bg-clip-text text-transparent">
              Product Showcase
            </h2>
            <ScrollRuleLine className="w-28 h-[3px] mx-auto mt-3.5 mb-14 rounded-full bg-gradient-to-r from-[#b45309] to-[#f59e0b]" />
          </ScrollChoreo>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ScrollChoreo
              xRange={[-115, 0, -25]}
              yRange={[30, 0, -18]}
              rotateRange={[-4, 0, -1]}
              scaleRange={[0.88, 1, 0.96]}
            >
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                className="group h-full rounded-[32px] bg-[#f7f8fa] hover:bg-white border border-slate-200/80 hover:border-cyan-300 p-7 sm:p-8 flex flex-col sm:flex-row items-center gap-6 sm:gap-7 shadow-sm hover:shadow-2xl transition-all duration-300"
              >
                <ScrollCurtainImage className="w-full sm:w-48 lg:w-52 h-56 sm:h-60 rounded-2xl bg-white p-2 shadow-sm shrink-0">
                  <img
                    src="/assets/exact/showcase_medical_devices.jpg"
                    alt="Medical Devices & Supplies"
                    className="w-full h-full object-cover rounded-xl group-hover:scale-110 transition-transform duration-500"
                  />
                </ScrollCurtainImage>

                <div className="space-y-3 text-left">
                  <h3 className="text-lg sm:text-xl font-black text-slate-950 leading-tight">
                    Medical Devices &amp; Supplies
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    High-quality medical equipment designed for professional healthcare environments, ensuring reliability and patient safety.
                  </p>
                  <ul className="space-y-1.5 text-xs sm:text-[13px] text-slate-600">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-slate-500 shrink-0" />
                      <span>Advanced medical technology</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-slate-500 shrink-0" />
                      <span>Strict quality control</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-slate-500 shrink-0" />
                      <span>International standards compliance</span>
                    </li>
                  </ul>
                </div>
              </motion.div>
            </ScrollChoreo>

            <ScrollChoreo
              xRange={[115, 0, 25]}
              yRange={[30, 0, -18]}
              rotateRange={[4, 0, 1]}
              scaleRange={[0.88, 1, 0.96]}
            >
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                className="group h-full rounded-[32px] bg-[#f7f8fa] hover:bg-white border border-slate-200/80 hover:border-cyan-300 p-7 sm:p-8 flex flex-col sm:flex-row items-center gap-6 sm:gap-7 shadow-sm hover:shadow-2xl transition-all duration-300"
              >
                <ScrollCurtainImage delay={0.08} className="w-full sm:w-48 lg:w-52 h-56 sm:h-60 rounded-2xl bg-white p-2 shadow-sm shrink-0">
                  <img
                    src="/assets/exact/showcase_surgery_products.jpg"
                    alt="Surgery Products"
                    className="w-full h-full object-cover rounded-xl group-hover:scale-110 transition-transform duration-500"
                  />
                </ScrollCurtainImage>

                <div className="space-y-3 text-left">
                  <h3 className="text-lg sm:text-xl font-black text-slate-950 leading-tight">
                    Surgery Products
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    Precision surgical instruments and consumables tailored for operating theatres and clinical procedures.
                  </p>
                  <ul className="space-y-1.5 text-xs sm:text-[13px] text-slate-600">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-slate-500 shrink-0" />
                      <span>OEM Service Offered</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-slate-500 shrink-0" />
                      <span>Design Service Offered</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-slate-500 shrink-0" />
                      <span>Sterile and durable materials</span>
                    </li>
                  </ul>

                  <motion.button
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onNavigateProducts('all')}
                    className="mt-2 px-5 py-2.5 rounded-xl bg-[#0044b5] hover:bg-[#003591] text-white text-xs sm:text-sm font-bold transition cursor-pointer shadow-sm"
                  >
                    View Collection
                  </motion.button>
                </div>
              </motion.div>
            </ScrollChoreo>
          </div>
        </div>
      </section>

      {/* 6. The Pillars of Medical Excellence — 3D Scroll Fan */}
      <section className="py-20 sm:py-24 bg-[#090a0d] text-white overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollChoreo yRange={[50, 0, -25]} scaleRange={[0.85, 1, 0.95]}>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              The Pillars of Medical Excellence
            </h2>
            <ScrollRuleLine className="w-28 h-[3px] mx-auto mt-4 mb-14 rounded-full bg-gradient-to-r from-sky-400 to-blue-600" />
          </ScrollChoreo>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 text-left">
            <ScrollChoreo
              xRange={[-70, 0, -20]}
              yRange={[65, 0, -25]}
              rotateYRange={[18, 0, -6]}
              scaleRange={[0.84, 1, 0.94]}
            >
              <div className="group h-full p-8 pb-16 rounded-3xl bg-[#111318] hover:bg-[#171a22] border border-white/10 hover:border-sky-400/50 relative overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_22px_48px_rgba(14,165,233,0.2)]">
                <span aria-hidden="true" className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-sky-400 to-blue-600 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                <div className="w-12 h-12 rounded-2xl bg-[#131d2d] border border-sky-500/25 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Users className="w-6 h-6 text-sky-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3">Professional Team</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Our team consists of elite Bio-Medical engineers and technicians dedicated to precision and innovation in medical technology.
                </p>
                <div className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-sky-500 text-slate-300 group-hover:text-white flex items-center justify-center absolute bottom-6 right-6 transition-all group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </ScrollChoreo>

            <ScrollChoreo
              yRange={[100, 0, -40]}
              scaleRange={[0.8, 1, 0.93]}
            >
              <div className="group h-full p-8 pb-16 rounded-3xl bg-[#111318] hover:bg-[#171a22] border border-white/10 hover:border-sky-400/50 relative overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_22px_48px_rgba(14,165,233,0.2)]">
                <span aria-hidden="true" className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-sky-400 to-blue-600 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                <div className="w-12 h-12 rounded-2xl bg-[#131d2d] border border-sky-500/25 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-6 h-6 text-sky-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3">Quality Assurance</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Rigorous multi-stage quality control systems ensuring every device meets and exceeds global medical safety standards.
                </p>
                <div className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-sky-500 text-slate-300 group-hover:text-white flex items-center justify-center absolute bottom-6 right-6 transition-all group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </ScrollChoreo>

            <ScrollChoreo
              xRange={[70, 0, 20]}
              yRange={[65, 0, -25]}
              rotateYRange={[-18, 0, 6]}
              scaleRange={[0.84, 1, 0.94]}
            >
              <div className="group h-full p-8 pb-16 rounded-3xl bg-[#111318] hover:bg-[#171a22] border border-white/10 hover:border-sky-400/50 relative overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_22px_48px_rgba(14,165,233,0.2)]">
                <span aria-hidden="true" className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-sky-400 to-blue-600 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                <div className="w-12 h-12 rounded-2xl bg-[#131d2d] border border-sky-500/25 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <BadgeDollarSign className="w-6 h-6 text-sky-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3">Competitive Pricing</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Optimized manufacturing processes allow us to provide premium medical solutions at highly competitive market rates.
                </p>
                <div className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-sky-500 text-slate-300 group-hover:text-white flex items-center justify-center absolute bottom-6 right-6 transition-all group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </ScrollChoreo>
          </div>
        </div>
      </section>

      {/* 7. Royal Navy Exhibitions Grid — Taller Cards with Alternating Column Counter-Parallax */}
      <section id="exhibitions-section" className="relative py-20 sm:py-28 bg-[#0d356b] text-white overflow-hidden">
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 50, 0], scale: [1, 1.3, 1], opacity: [0.18, 0.34, 0.18] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 right-0 w-[480px] h-[480px] rounded-full bg-sky-400/25 blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollChoreo yRange={[50, 0, -25]} scaleRange={[0.86, 1, 0.96]}>
            <div className="text-xs font-bold uppercase tracking-[0.22em] text-sky-300/90 mb-3">
              PIONEERING THE FUTURE OF MATERNAL HEALTH THROUGH CLINICAL INNOVATION
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight max-w-4xl mx-auto leading-tight">
              Hisense Global Showcase: Shaping the Future of Healthcare
            </h2>
            <ScrollRuleLine className="w-32 h-[3px] mx-auto mt-4 rounded-full bg-gradient-to-r from-sky-300 via-white to-sky-300" />
          </ScrollChoreo>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {EXHIBITION_GALLERY.map((item, idx) => (
              <ScrollParallaxFloat
                key={item.title}
                yRange={idx % 2 === 0 ? [50, -35] : [-32, 48]}
                rotateRange={idx % 2 === 0 ? [-2, 1.5] : [2, -1.5]}
                scaleRange={[0.9, 1.04]}
              >
                <div className="group relative rounded-3xl overflow-hidden bg-[#1a1d24] p-3.5 h-64 sm:h-72 shadow-xl flex items-center justify-center hover:-translate-y-2 hover:shadow-[0_26px_54px_rgba(0,0,0,0.45)] transition-all duration-300">
                  <ScrollCurtainImage delay={idx * 0.04} className="w-full h-48 sm:h-56 rounded-lg relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-112 transition-transform duration-600"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4 text-left">
                      <div>
                        <div className="text-sm font-bold text-white">{item.title}</div>
                        <div className="text-xs text-sky-200">{item.location}</div>
                      </div>
                    </div>
                  </ScrollCurtainImage>
                </div>
              </ScrollParallaxFloat>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Our Certifications — Huge Framed Plaques with Dramatic 3D Scroll Fan Spread */}
      <section
        id="certifications-section"
        className="py-20 sm:py-24 bg-gradient-to-b from-white via-[#f5f9fc] to-[#eef5fa] overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollChoreo yRange={[48, 0, -24]} scaleRange={[0.85, 1, 0.96]}>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight bg-gradient-to-r from-[#92400e] via-[#b45309] to-[#78350f] bg-clip-text text-transparent">
              Our Certifications
            </h2>
            <ScrollRuleLine className="w-28 h-[3px] mx-auto mt-3.5 mb-14 rounded-full bg-gradient-to-r from-[#92400e] via-[#f59e0b] to-[#92400e]" />
          </ScrollChoreo>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CERTIFICATIONS_DATA.map((cert, idx) => {
              const xRange: [number, number, number] =
                idx === 0 ? [-75, 0, -18] : idx === 2 ? [75, 0, 18] : [0, 0, 0];
              const rotateRange: [number, number, number] =
                idx === 0 ? [-10, 0, -2] : idx === 2 ? [10, 0, 2] : [0, 0, 0];
              const yRange: [number, number, number] =
                idx === 1 ? [90, 0, -35] : [55, 0, -20];

              return (
                <ScrollChoreo
                  key={cert.code}
                  xRange={xRange}
                  yRange={yRange}
                  rotateRange={rotateRange}
                  scaleRange={[0.8, 1.03, 0.94]}
                >
                  <div className="space-y-4 group">
                  <TiltHoverCard
                    maxTilt={11}
                    className="bg-[#f1f2f5] rounded-xl p-8 flex items-center justify-center h-[360px] sm:h-[390px] overflow-hidden shadow-sm hover:shadow-2xl transition-shadow"
                  >
                    {cert.image ? (
                      <img
                        src={cert.image}
                        alt={cert.code}
                        className="h-full max-h-[325px] w-auto object-contain shadow-lg group-hover:shadow-2xl rounded-xs transition-shadow"
                      />
                    ) : (
                      <div className="w-[230px] h-[306px] bg-white border-[11px] border-[#36649e] shadow-lg group-hover:shadow-2xl p-5 flex flex-col justify-between text-center transition-shadow">
                        <div className="space-y-1.5">
                          <div className="text-[8.5px] font-bold uppercase tracking-widest text-slate-400">
                            CERTIFICATE OF COMPLIANCE
                          </div>
                          <div className="text-lg font-black text-[#1d4ed8] tracking-tight pt-1">
                            {cert.code}
                          </div>
                          <div className="text-[10px] font-semibold text-slate-500 pt-1">
                            Issued to:
                          </div>
                          <div className="text-xs font-black text-slate-950">
                            HISENSE INTERNATIONAL
                          </div>
                          <p className="text-[9px] text-slate-500 leading-tight pt-1">
                            {cert.scope}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-slate-100 flex flex-col items-center">
                          <div className="w-9 h-9 rounded-full bg-red-600/90 text-white flex items-center justify-center text-[9px] font-mono font-bold mb-1.5">
                            ISO
                          </div>
                          <div className="text-[9px] font-mono text-slate-500">{cert.certNo}</div>
                        </div>
                      </div>
                    )}
                  </TiltHoverCard>

                  <div className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#0f5298] transition-colors">
                    {cert.code}
                  </div>
                  </div>
                </ScrollChoreo>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Let's Advance Healthcare Together — Full-Width Dark CTA Grid */}
      <section className="relative py-20 sm:py-28 bg-[#0d0f13] text-white overflow-hidden">
        <motion.div
          aria-hidden="true"
          animate={{ scale: [0.9, 1.35, 0.9], opacity: [0.22, 0.42, 0.22] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-28 -left-24 w-[480px] h-[480px] rounded-full bg-blue-600/30 blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <ScrollChoreo
              xRange={[-80, 0, -25]}
              yRange={[35, 0, -15]}
              scaleRange={[0.9, 1, 0.96]}
              className="lg:col-span-5"
            >
              <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#241910] border border-amber-500/35 text-xs font-semibold text-amber-400">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Global Support Active</span>
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-[#2563eb] tracking-tight leading-[1.08]">
                Let&apos;s Advance
                <br />
                Healthcare
                <br />
                Together
              </h2>

              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                Partner with Hisense International for cutting-edge biomedical solutions. Our dedicated technical team is standing by to provide world-class support and equipment services across all continents.
              </p>

              <div className="flex items-center gap-12 pt-2">
                <div>
                  <div className="text-3xl font-black text-white">24/7</div>
                  <div className="text-xs text-slate-400 mt-0.5">Technical Support</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-white">
                    <AnimatedCounter target={50} suffix="+" />
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">Countries Served</div>
                </div>
              </div>
              </div>
            </ScrollChoreo>

            <ScrollChoreo
              xRange={[80, 0, 20]}
              yRange={[40, 0, -20]}
              scaleRange={[0.9, 1, 0.96]}
              className="lg:col-span-7"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <motion.button
                initial={{ opacity: 0.15, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 'some' }}
                transition={{ duration: 0.45, ease: CLINICAL_EASE }}
                whileHover={{ y: -7, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenRfq}
                className="p-7 rounded-3xl bg-[#16181e] hover:bg-[#1e212a] border border-white/10 hover:border-blue-500/60 hover:shadow-[0_18px_38px_rgba(37,99,235,0.24)] text-left transition-colors cursor-pointer group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#1d4ed8] text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="text-base font-bold text-white">Direct Inquiry</div>
                <div className="text-xs text-slate-400 mt-1 truncate">
                  hisenseinternational@gmail.com
                </div>
                <div className="text-[11px] font-bold text-[#38bdf8] mt-4 flex items-center gap-1.5">
                  <span>SEND MESSAGE</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </motion.button>

              <motion.a
                initial={{ opacity: 0.15, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 'some' }}
                transition={{ duration: 0.45, delay: 0.06, ease: CLINICAL_EASE }}
                whileHover={{ y: -7, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="tel:+923218000560"
                className="p-7 rounded-3xl bg-[#16181e] hover:bg-[#1e212a] border border-white/10 hover:border-blue-500/60 hover:shadow-[0_18px_38px_rgba(37,99,235,0.24)] text-left transition-colors cursor-pointer group block"
              >
                <div className="w-11 h-11 rounded-xl bg-[#1d4ed8] text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="text-base font-bold text-white">Global Hotline</div>
                <div className="text-xs text-slate-400 mt-1 font-mono">
                  +92 321-8000560
                </div>
                <div className="text-[11px] font-bold text-[#38bdf8] mt-4 flex items-center gap-1.5">
                  <span>CALL NOW</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </motion.a>

              <motion.button
                initial={{ opacity: 0.15, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 'some' }}
                transition={{ duration: 0.45, delay: 0.12, ease: CLINICAL_EASE }}
                whileHover={{ y: -7, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onNavigateProducts('all')}
                className="p-7 rounded-3xl bg-[#16181e] hover:bg-[#1e212a] border border-white/10 hover:border-blue-500/60 hover:shadow-[0_18px_38px_rgba(37,99,235,0.24)] text-left transition-colors cursor-pointer group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#1d4ed8] text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Globe className="w-5 h-5" />
                </div>
                <div className="text-base font-bold text-white">Digital Portal</div>
                <div className="text-xs text-slate-400 mt-1 truncate">
                  www.hisenseinternational.com
                </div>
                <div className="text-[11px] font-bold text-[#38bdf8] mt-4 flex items-center gap-1.5">
                  <span>VISIT SITE</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </motion.button>

              <motion.button
                initial={{ opacity: 0.15, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 'some' }}
                transition={{ duration: 0.45, delay: 0.18, ease: CLINICAL_EASE }}
                whileHover={{ y: -7, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onNavigateContact}
                className="p-7 rounded-3xl bg-[#16181e] hover:bg-[#1e212a] border border-white/10 hover:border-blue-500/60 hover:shadow-[0_18px_38px_rgba(37,99,235,0.24)] text-left transition-colors cursor-pointer group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#1d4ed8] text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <PlayCircle className="w-5 h-5" />
                </div>
                <div className="text-base font-bold text-white">Media Hub</div>
                <div className="text-xs text-slate-400 mt-1">
                  @hisenseinternational
                </div>
                <div className="text-[11px] font-bold text-[#38bdf8] mt-4 flex items-center gap-1.5">
                  <span>CONNECT NOW</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </motion.button>
              </div>
            </ScrollChoreo>
          </div>
        </div>
      </section>
    </>
  );
};
