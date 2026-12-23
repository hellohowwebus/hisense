import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { Product } from '../../types';
import {
  DepartmentConfig,
  ALL_CATALOG_PRODUCTS,
  getProductPriceMeta,
  BEST_SELLER_IDS,
} from '../../data/storefrontData';
import { HisenseLogo } from '../HisenseLogo';
import { MedicalDeptIcon } from './MedicalDeptIcons';
import {
  CLINICAL_EASE,
  ParallaxBannerMedia,
  ScrollChoreo,
  ScrollDepthSection,
  ScrollRuleLine,
  StaggerContainer,
} from './MotionPrimitives';

interface DepartmentShelfSectionProps {
  department: DepartmentConfig;
  onOpenProductPage: (product: Product) => void;
  onOpenDepartmentCatalog: (catalogFilterId: string) => void;
}

const BANNER_THEME_MAP: Record<
  DepartmentConfig['iconKey'],
  { primaryHex: string; secondaryHex: string }
> = {
  gynecology: { primaryHex: '#e84393', secondaryHex: '#f472b6' },
  urology: { primaryHex: '#2f3557', secondaryHex: '#6366f1' },
  surgery: { primaryHex: '#00b875', secondaryHex: '#10b981' },
  cardiology: { primaryHex: '#d90429', secondaryHex: '#ef233c' },
  anesthesiology: { primaryHex: '#1d8fe1', secondaryHex: '#38bdf8' },
  neurology: { primaryHex: '#5b2c86', secondaryHex: '#7c3aed' },
  orthopedics: { primaryHex: '#1b7a3d', secondaryHex: '#22c55e' },
  ot: { primaryHex: '#a8057a', secondaryHex: '#d946ef' },
  others: { primaryHex: '#0f5298', secondaryHex: '#38bdf8' },
};

const ProductB2BCard: React.FC<{
  product: Product;
  onOpenProductPage: (product: Product) => void;
  showDeliveryLine?: boolean;
  accentHex?: string;
}> = ({ product, onOpenProductPage, showDeliveryLine = true, accentHex = '#0f5298' }) => {
  const { price, moq, delivery } = getProductPriceMeta(product);

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0.1, y: 38, scale: 0.92 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.5, ease: CLINICAL_EASE },
        },
      }}
      whileHover={{ y: -6, zIndex: 10 }}
      transition={{ type: 'spring', stiffness: 350, damping: 22 }}
      onClick={() => onOpenProductPage(product)}
      className="relative group bg-white p-4 sm:p-5 hover:bg-slate-50/90 hover:shadow-[0_18px_38px_rgba(15,23,42,0.14)] transition-[background-color,box-shadow] duration-200 flex flex-col justify-between cursor-pointer border-r border-b border-slate-200"
    >
      {/* Top Accent Sweep on Hover */}
      <span
        aria-hidden="true"
        style={{ backgroundColor: accentHex }}
        className="absolute top-0 left-0 right-0 h-[3px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 pointer-events-none"
      />

      {/* Roomier Square Image Box */}
      <div className="relative h-52 sm:h-60 lg:h-64 w-full bg-[#f7f8fa] rounded-sm flex items-center justify-center overflow-hidden p-2">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-400"
        />
      </div>

      {/* Larger Crisp Alibaba B2B Metadata */}
      <div className="pt-4 space-y-1.5 flex-1 flex flex-col justify-between">
        <h3 className="text-[13px] sm:text-sm text-slate-800 group-hover:text-[#0f5298] font-semibold line-clamp-2 leading-snug transition-colors">
          {product.name}
        </h3>

        <div className="pt-1.5 space-y-1">
          <div className="text-base sm:text-lg font-extrabold text-slate-950">{price}</div>
          <div className="text-xs text-slate-500">{moq}</div>
          {showDeliveryLine && (
            <div className="text-[11.5px] text-slate-500 flex items-center gap-1.5 pt-0.5 truncate">
              <span className="inline-flex w-3.5 h-3.5 rounded-full bg-slate-800 text-white text-[8px] items-center justify-center shrink-0">
                ✓
              </span>
              <span className="truncate">{delivery}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export const DepartmentShelfSection: React.FC<DepartmentShelfSectionProps> = ({
  department,
  onOpenProductPage,
  onOpenDepartmentCatalog,
}) => {
  const bannerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 22,
    mass: 0.35,
  });

  // Dramatic 2-way continuous scroll choreography inside EVERY department banner
  const bigCircleY = useTransform(smoothScroll, [0, 1], [68, -68]);
  const bigCircleRotate = useTransform(smoothScroll, [0, 1], [-18, 16]);
  const bigCircleScale = useTransform(smoothScroll, [0, 0.5, 1], [0.82, 1.12, 0.9]);

  const smallCircleY = useTransform(smoothScroll, [0, 1], [-58, 58]);
  const smallCircleRotate = useTransform(smoothScroll, [0, 1], [28, -24]);
  const smallCircleScale = useTransform(smoothScroll, [0, 0.5, 1], [0.86, 1.14, 0.88]);

  const headingX = useTransform(smoothScroll, [0, 0.48, 1], [-52, 0, 18]);
  const headingScale = useTransform(smoothScroll, [0, 0.48, 1], [0.9, 1, 0.96]);
  const waveX = useTransform(smoothScroll, [0, 0.5, 1], [-24, 0, 14]);

  const deptProducts = department.productIds
    .map((id) => ALL_CATALOG_PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const theme = BANNER_THEME_MAP[department.iconKey] || {
    primaryHex: '#0f5298',
    secondaryHex: '#38bdf8',
  };

  const circleImgSrc = department.circleImage || deptProducts[0]?.image || department.thumbnail;

  return (
    <section id={department.anchorId} className="py-6 sm:py-8 bg-white overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Wide Grand Curved Wave Banner with Full-Bleed Clinic Photo & Continuous Scroll Motion */}
        <ScrollChoreo
          yRange={[52, 0, -28]}
          scaleRange={[0.93, 1, 0.97]}
          rotateXRange={[10, 0, -4]}
          opacityRange={[0.3, 1, 0.9]}
        >
          <div
            ref={bannerRef}
            onClick={() => onOpenDepartmentCatalog(department.catalogFilterId)}
            className="group relative h-[215px] sm:h-[285px] lg:h-[310px] w-full overflow-hidden rounded-xl shadow-md hover:shadow-[0_24px_56px_rgba(15,23,42,0.22)] transition-shadow duration-300 cursor-pointer mb-4 bg-white"
          >
            {/* Right ~72%: Full-Bleed Real Clinic / Hospital Photo with Continuous Parallax + Zoom */}
            <ParallaxBannerMedia
              offset={40}
              className="absolute right-0 top-0 bottom-0 w-[72%] h-full z-0"
            >
              <img
                src={department.rightClinicPhoto}
                alt={department.bannerTitle}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white/30 via-transparent to-transparent" />
            </ParallaxBannerMedia>

            {/* Flowing Curved Ribbon Wave Anchored Beyond Both Edges */}
            <motion.svg
              style={{ x: waveX }}
              viewBox="0 0 900 220"
              preserveAspectRatio="none"
              className="absolute -left-12 inset-y-0 w-[calc(100%+96px)] h-full z-10 pointer-events-none will-change-transform"
            >
              <path
                d="M0,0 L435,0 C395,85 330,165 260,220 L0,220 Z"
                fill="#ffffff"
                opacity="0.96"
              />
              <path
                d="M405,120 C445,80 470,40 490,0 L430,0 C400,65 345,140 275,220 L345,220 C370,185 385,155 405,120 Z"
                fill={theme.secondaryHex}
                opacity="0.28"
              />
              <path
                d="M0,0 L420,0 C375,85 275,170 180,220 L0,220 Z"
                fill={theme.primaryHex}
              />
              <path
                d="M815,220 C855,190 885,155 900,115 L900,220 Z"
                fill={theme.primaryHex}
                opacity="0.94"
              />
            </motion.svg>

            {/* Dramatic Diagonal Sheen Sweep on Hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-[140%] transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-20deg] z-20"
            />

            {/* Left: Top White Hisense Logo Badge + Bold Sweeping Department Heading */}
            <div className="relative z-20 h-full flex flex-col justify-between p-6 sm:p-10 max-w-[44%]">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 'some' }}
                transition={{ duration: 0.5, ease: CLINICAL_EASE }}
                className="bg-white px-3.5 py-2 shadow-md inline-flex items-center w-fit rounded-sm"
              >
                <HisenseLogo size="md" light={false} />
              </motion.div>

              <motion.div
                style={{ x: headingX, scale: headingScale }}
                className="mb-1 sm:mb-3 origin-left will-change-transform"
              >
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white uppercase tracking-tight leading-none drop-shadow-sm">
                  {department.bannerTitle}
                </h2>
                <ScrollRuleLine className="w-40 sm:w-64 h-[3px] bg-white/90 mt-3 origin-left" />
              </motion.div>
            </div>

            {/* Center-Left Two BIG Overlapping White Cutout Circles with Strong Counter-Scroll Travel */}
            <div className="hidden sm:flex absolute left-[33%] top-1/2 -translate-y-1/2 z-30 items-center">
              <motion.div
                style={{ y: bigCircleY, rotate: bigCircleRotate, scale: bigCircleScale }}
                whileHover={{ scale: 1.16 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                className="w-32 h-32 sm:w-44 sm:h-44 lg:w-48 lg:h-48 rounded-full bg-white shadow-[0_14px_38px_rgba(0,0,0,0.24)] border-[6px] border-white p-3 flex items-center justify-center -mt-4 overflow-hidden will-change-transform"
              >
                <img
                  src={circleImgSrc}
                  alt={department.bannerTitle}
                  className="w-full h-full object-contain group-hover:scale-108 transition-transform duration-500"
                />
              </motion.div>

              <motion.div
                style={{ y: smallCircleY, rotate: smallCircleRotate, scale: smallCircleScale }}
                whileHover={{ scale: 1.2, rotate: 16 }}
                transition={{ type: 'spring', stiffness: 340, damping: 16 }}
                className="w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-white shadow-[0_12px_30px_rgba(0,0,0,0.22)] border-[5px] border-white flex items-center justify-center -ml-8 mt-24 sm:mt-28 will-change-transform"
              >
                <MedicalDeptIcon iconKey={department.iconKey} className="w-11 h-11 sm:w-14 sm:h-14" />
              </motion.div>
            </div>
          </div>
        </ScrollChoreo>

        {/* Full-Width Alibaba 4-Column Hairline-Bordered Product Table Grid */}
        {deptProducts.length > 0 && (
          <div className="border-t border-l border-r border-slate-200 bg-white overflow-visible">
            <StaggerContainer
              staggerDelay={0.055}
              className="grid grid-cols-2 sm:grid-cols-4"
            >
              {deptProducts.map((product) => (
                <ProductB2BCard
                  key={product.id}
                  product={product}
                  onOpenProductPage={onOpenProductPage}
                  showDeliveryLine={department.showDeliveryLine}
                  accentHex={theme.primaryHex}
                />
              ))}
              {deptProducts.length % 4 !== 0 && (
                <div
                  className="hidden sm:block bg-white border-b border-slate-200"
                  style={{
                    gridColumn: `span ${4 - (deptProducts.length % 4)} / span ${4 - (deptProducts.length % 4)}`,
                  }}
                />
              )}
            </StaggerContainer>
          </div>
        )}
      </div>
    </section>
  );
};

interface BestSellersShelfProps {
  onOpenProductPage: (product: Product) => void;
}

export const BestSellersShelf: React.FC<BestSellersShelfProps> = ({
  onOpenProductPage,
}) => {
  const bestSellers = BEST_SELLER_IDS.map((id) =>
    ALL_CATALOG_PRODUCTS.find((p) => p.id === id)
  ).filter((p): p is Product => Boolean(p));

  return (
    <section className="py-8 sm:py-10 bg-white overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollDepthSection>
          <div className="border-t border-l border-r border-slate-200 bg-white overflow-visible">
            <div className="relative px-5 py-4 border-b border-slate-200 flex items-center justify-between overflow-hidden">
              <h2 className="text-lg sm:text-2xl font-black text-slate-900 tracking-tight">
                Best Sellers
              </h2>
              <ScrollRuleLine className="absolute bottom-0 left-0 w-44 h-[3px] origin-left bg-gradient-to-r from-[#0f5298] via-[#0ea5e9] to-transparent" />
            </div>

            <StaggerContainer
              staggerDelay={0.05}
              className="grid grid-cols-2 sm:grid-cols-4"
            >
              {bestSellers.map((product) => (
                <ProductB2BCard
                  key={`bestseller-${product.id}`}
                  product={product}
                  onOpenProductPage={onOpenProductPage}
                  showDeliveryLine={false}
                  accentHex="#0f5298"
                />
              ))}
            </StaggerContainer>
          </div>
        </ScrollDepthSection>
      </div>
    </section>
  );
};
