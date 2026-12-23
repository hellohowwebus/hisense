import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { CountryFlag, COUNTRY_LIST } from '../CountryFlag';
import { CLINICAL_DEPARTMENTS } from '../../data/storefrontData';
import { MedicalDeptIcon } from './MedicalDeptIcons';
import {
  AnimatedCounter,
  CLINICAL_EASE,
  ScrollChoreo,
  ScrollHorizontalDrift,
  ScrollRuleLine,
  TiltHoverCard,
} from './MotionPrimitives';

interface AlibabaTopSectionsProps {
  onSelectDepartmentBanner: (anchorId: string) => void;
}

export const AlibabaTopSections: React.FC<AlibabaTopSectionsProps> = ({
  onSelectDepartmentBanner,
}) => {
  // Exact row split matching reference screenshot: 14 in Row 1, 8 in Row 2
  const firstRowFlags = COUNTRY_LIST.slice(0, 14);
  const secondRowFlags = COUNTRY_LIST.slice(14);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothHero = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 22,
    mass: 0.35,
  });

  // Dramatic 2-way hero scroll transformations
  const heroTextY = useTransform(smoothHero, [0, 1], [0, -85]);
  const heroTextX = useTransform(smoothHero, [0, 1], [0, -45]);
  const heroTextScale = useTransform(smoothHero, [0, 1], [1, 0.88]);
  const heroTextOpacity = useTransform(smoothHero, [0, 0.85, 1], [1, 0.45, 0.2]);

  const heroVisualY = useTransform(smoothHero, [0, 1], [0, 120]);
  const heroVisualX = useTransform(smoothHero, [0, 1], [0, 48]);
  const heroVisualScale = useTransform(smoothHero, [0, 1], [1, 0.8]);
  const heroVisualRotateY = useTransform(smoothHero, [0, 1], [0, -24]);
  const heroVisualRotateX = useTransform(smoothHero, [0, 1], [0, 12]);
  const heroVisualRotateZ = useTransform(smoothHero, [0, 1], [0, -5]);

  const kpiY = useTransform(smoothHero, [0, 1], [0, -35]);
  const orbLeftY = useTransform(smoothHero, [0, 1], [0, 160]);
  const orbLeftX = useTransform(smoothHero, [0, 1], [0, 90]);
  const orbRightY = useTransform(smoothHero, [0, 1], [0, -140]);
  const orbRightX = useTransform(smoothHero, [0, 1], [0, -80]);
  const orbScale = useTransform(smoothHero, [0, 1], [1, 1.55]);

  return (
    <>
      {/* 1. Hero Showcase Strip + Floating White KPI Card with Dramatic Scroll 3D Depth */}
      <section
        ref={heroRef}
        className="relative bg-gradient-to-br from-[#e7fbf3] via-[#f6fcf9] to-[#fce8cf] overflow-hidden pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
      >
        {/* Bold Scroll-Linked Ambient Orbs */}
        <motion.div
          aria-hidden="true"
          style={{ y: orbLeftY, x: orbLeftX, scale: orbScale }}
          className="pointer-events-none absolute -top-24 -left-20 w-[420px] h-[420px] rounded-full bg-emerald-300/40 blur-3xl will-change-transform"
        />
        <motion.div
          aria-hidden="true"
          style={{ y: orbRightY, x: orbRightX, scale: orbScale }}
          className="pointer-events-none absolute -bottom-28 -right-20 w-[460px] h-[460px] rounded-full bg-amber-300/45 blur-3xl will-change-transform"
        />
        <motion.div
          aria-hidden="true"
          style={{ y: orbLeftY, scale: orbScale }}
          className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[340px] h-[340px] rounded-full bg-sky-200/35 blur-3xl will-change-transform"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Floating KPI Pill Card */}
            <motion.div
              style={{
                y: heroTextY,
                x: heroTextX,
                scale: heroTextScale,
                opacity: heroTextOpacity,
              }}
              className="lg:col-span-7 space-y-7 will-change-transform"
            >
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 18, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.55, ease: CLINICAL_EASE }}
                  className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 border border-emerald-200 text-xs font-bold text-[#0f5298] tracking-wide shadow-xs"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>HISENSE INTERNATIONAL · OFFICIAL MEDICAL STORE</span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.08, ease: CLINICAL_EASE }}
                  className="text-4xl sm:text-5xl lg:text-[58px] font-black text-slate-950 tracking-tight leading-[1.08]"
                >
                  Precision Surgical &amp;{' '}
                  <span className="text-[#0f5298]">Clinical Equipment</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.62, delay: 0.16, ease: CLINICAL_EASE }}
                  className="text-sm sm:text-base lg:text-[17px] text-slate-600 max-w-2xl leading-relaxed"
                >
                  ISO 13485, CE &amp; FDA compliant hospital instruments, interventional cardiology kits,
                  anesthesiology suites, and surgical systems exported globally from Lahore.
                </motion.p>
              </div>

              {/* Bold White Rounded KPI Box with Animated Counter */}
              <motion.div
                style={{ y: kpiY }}
                initial={{ opacity: 0, y: 26, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.68, delay: 0.24, ease: CLINICAL_EASE }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="inline-flex flex-wrap items-center gap-8 sm:gap-12 bg-white rounded-3xl px-8 sm:px-10 py-6 sm:py-7 shadow-[0_18px_48px_rgba(15,82,152,0.12)] border border-white transition-shadow will-change-transform"
              >
                <div>
                  <div className="text-2xl sm:text-[34px] font-black text-[#0f5298] tracking-tight leading-none">
                    <AnimatedCounter target={99.9} decimals={1} suffix="%" />
                  </div>
                  <div className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-400 mt-2">
                    PRECISION RATE
                  </div>
                </div>

                <div>
                  <div className="text-2xl sm:text-[34px] font-black text-[#0f5298] tracking-tight leading-none">
                    ISO 13485
                  </div>
                  <div className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-400 mt-2">
                    CERTIFIED QUALITY
                  </div>
                </div>

                <div>
                  <div className="text-2xl sm:text-[34px] font-black text-[#0f5298] tracking-tight leading-none">
                    Global
                  </div>
                  <div className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-400 mt-2">
                    OEM PARTNER
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Frosted Clinical Device Visual with Bold 3D Scroll Rotation */}
            <div style={{ perspective: '1200px' }} className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, x: 42, scale: 0.92 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.78, delay: 0.14, ease: CLINICAL_EASE }}
                style={{
                  y: heroVisualY,
                  x: heroVisualX,
                  scale: heroVisualScale,
                  rotateY: heroVisualRotateY,
                  rotateX: heroVisualRotateX,
                  rotateZ: heroVisualRotateZ,
                  transformStyle: 'preserve-3d',
                }}
                className="will-change-transform"
              >
                <div className="rounded-[34px] bg-white/85 backdrop-blur-md border-2 border-white p-5 sm:p-6 shadow-[0_28px_65px_rgba(15,82,152,0.14)]">
                  <div className="rounded-2xl overflow-hidden bg-white h-64 sm:h-80 lg:h-[340px] flex items-center justify-center group">
                    <img
                      src="/assets/exact/mob_radiology.jpg"
                      alt="Hisense International Clinical Precision Equipment"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Global Medical Network (14+8 Flags with Dramatic Opposing Scroll Glide) */}
      <section className="bg-white py-10 sm:py-14 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-t border-b border-slate-200/80 py-14 sm:py-16 text-center">
            <ScrollChoreo
              yRange={[45, 0, -30]}
              scaleRange={[0.88, 1, 0.94]}
              opacityRange={[0.25, 1, 0.85]}
            >
              <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
                Global Medical Network
              </h2>
              <ScrollRuleLine className="w-24 h-[3px] mx-auto mt-3.5 rounded-full bg-gradient-to-r from-[#0c2a4d] via-[#0f5298] to-[#0ea5e9]" />
              <p className="text-sm sm:text-base text-slate-500 mt-3.5 max-w-xl mx-auto leading-relaxed">
                Connecting healthcare professionals across borders with localized support and resources.
              </p>
            </ScrollChoreo>

            <div className="mt-12 space-y-6">
              <ScrollHorizontalDrift direction="left" distance={85}>
                <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
                  {firstRowFlags.map((c) => (
                    <motion.div
                      key={c.code}
                      whileHover={{ y: -8, scale: 1.22, rotate: 6 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 16 }}
                    >
                      <CountryFlag code={c.code} name={c.name} />
                    </motion.div>
                  ))}
                </div>
              </ScrollHorizontalDrift>

              <ScrollHorizontalDrift direction="right" distance={85}>
                <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
                  {secondRowFlags.map((c) => (
                    <motion.div
                      key={c.code}
                      whileHover={{ y: -8, scale: 1.22, rotate: -6 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 16 }}
                    >
                      <CountryFlag code={c.code} name={c.name} />
                    </motion.div>
                  ))}
                </div>
              </ScrollHorizontalDrift>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Future of Clinical Precision — Full-Width 3x3 Department Cards with 3D Scroll Fan & Counter-Parallax */}
      <section
        id="dept-overview-grid"
        className="py-18 sm:py-24 bg-gradient-to-b from-[#e4faef]/90 via-[#f4fdf8] to-white overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollChoreo
            yRange={[55, 0, -35]}
            scaleRange={[0.86, 1, 0.94]}
            opacityRange={[0.2, 1, 0.85]}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight">
              The Future of{' '}
              <span className="bg-gradient-to-r from-[#d97706] to-[#b45309] bg-clip-text text-transparent">
                Clinical Precision
              </span>
            </h2>
            <ScrollRuleLine className="w-28 h-[3px] mx-auto mt-4 rounded-full bg-gradient-to-r from-[#d97706] via-[#f59e0b] to-[#0f5298]" />
            <p className="text-sm sm:text-base text-slate-500 mt-4 leading-relaxed">
              Explore our curated ecosystem of high-performance medical instruments and specialized
              healthcare solutions designed for the modern practitioner.
            </p>
          </ScrollChoreo>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
            {CLINICAL_DEPARTMENTS.map((dept, idx) => {
              const col = idx % 3;
              const xRange: [number, number, number] =
                col === 0 ? [-48, 0, -18] : col === 2 ? [48, 0, 18] : [0, 0, 0];
              const yRange: [number, number, number] =
                col === 1 ? [95, 0, -48] : [65, 0, -24];
              const rotateRange: [number, number, number] =
                col === 0 ? [-5, 0, -1.5] : col === 2 ? [5, 0, 1.5] : [0, 0, 0];

              return (
                <ScrollChoreo
                  key={dept.id}
                  xRange={xRange}
                  yRange={yRange}
                  rotateRange={rotateRange}
                  rotateXRange={[20, 0, -6]}
                  scaleRange={[0.84, 1, 0.94]}
                  opacityRange={[0.25, 1, 0.85]}
                >
                  <TiltHoverCard
                    onClick={() => onSelectDepartmentBanner(dept.anchorId)}
                    maxTilt={10}
                    className="group h-full bg-white rounded-[28px] border border-slate-100 hover:border-cyan-300 shadow-[0_12px_36px_rgba(0,0,0,0.06)] hover:shadow-[0_28px_56px_rgba(15,82,152,0.18)] transition-shadow duration-300 overflow-hidden cursor-pointer flex flex-col items-center pb-7 pt-6 px-6"
                  >
                    <div className="w-full h-56 sm:h-64 flex items-center justify-center p-3 mb-4 bg-white overflow-hidden rounded-2xl">
                      <img
                        src={dept.thumbnail}
                        alt={dept.title}
                        className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>

                    <div className="mb-3 group-hover:scale-120 group-hover:-translate-y-1 transition-transform duration-300">
                      <MedicalDeptIcon iconKey={dept.iconKey} className="w-11 h-11" />
                    </div>

                    <div className="text-base sm:text-lg font-bold text-slate-800 group-hover:text-[#0f5298] transition text-center">
                      {dept.title}
                    </div>
                  </TiltHoverCard>
                </ScrollChoreo>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
