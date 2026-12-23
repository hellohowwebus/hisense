import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export const CLINICAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const TACTILE_SPRING = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 22,
  mass: 0.75,
};

/**
 * Bold scroll progress bar fixed along the top edge of the viewport.
 */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-[#0c2a4d] via-[#0f5298] to-[#0ea5e9] shadow-[0_0_16px_rgba(14,165,233,0.75)] z-[70] pointer-events-none"
      aria-hidden="true"
    />
  );
};

interface ScrollChoreoProps {
  children: React.ReactNode;
  className?: string;
  yRange?: [number, number, number];
  xRange?: [number, number, number];
  scaleRange?: [number, number, number];
  rotateRange?: [number, number, number];
  rotateXRange?: [number, number, number];
  rotateYRange?: [number, number, number];
  opacityRange?: [number, number, number];
}

/**
 * Continuous 2-way scroll-scrubbed 3D choreography wrapper.
 * Reacts live on every pixel scrolled both DOWN and UP.
 */
export const ScrollChoreo: React.FC<ScrollChoreoProps> = ({
  children,
  className = '',
  yRange = [60, 0, -40],
  xRange = [0, 0, 0],
  scaleRange = [0.9, 1, 0.94],
  rotateRange = [0, 0, 0],
  rotateXRange = [0, 0, 0],
  rotateYRange = [0, 0, 0],
  opacityRange = [0.25, 1, 0.85],
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const p = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.35,
  });

  const y = useTransform(p, [0, 0.48, 1], yRange);
  const x = useTransform(p, [0, 0.48, 1], xRange);
  const scale = useTransform(p, [0, 0.48, 1], scaleRange);
  const rotate = useTransform(p, [0, 0.48, 1], rotateRange);
  const rotateX = useTransform(p, [0, 0.48, 1], rotateXRange);
  const rotateY = useTransform(p, [0, 0.48, 1], rotateYRange);
  const opacity = useTransform(p, [0, 0.3, 1], opacityRange);

  return (
    <div ref={ref} style={{ perspective: '1200px' }} className={className}>
      <motion.div
        style={{
          y,
          x,
          scale,
          rotate,
          rotateX,
          rotateY,
          opacity,
          transformStyle: 'preserve-3d',
        }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  xOffset?: number;
  scaleFrom?: number;
}

/**
 * Scroll-driven reveal that visibly moves and resets when scrolling back up.
 */
export const RevealBlock: React.FC<RevealBlockProps> = ({
  children,
  className = '',
  delay = 0,
  yOffset = 44,
  xOffset = 0,
  scaleFrom = 0.92,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0.05, y: yOffset, x: xOffset, scale: scaleFrom }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: false, amount: 'some' }}
      transition={{ duration: 0.65, delay, ease: CLINICAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  className = '',
  staggerDelay = 0.06,
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 'some' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const StaggerCard: React.FC<StaggerCardProps> = ({
  children,
  className = '',
  onClick,
}) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0.08, y: 42, scale: 0.9 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.56, ease: CLINICAL_EASE },
        },
      }}
      onClick={onClick}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}

/**
 * Counts up numeric KPI metrics smoothly whenever scrolled into view.
 */
export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix = '',
  decimals = 0,
  duration = 1200,
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: false, amount: 'some' });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let frameId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplayValue(eased * target);
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setDisplayValue(target);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target, duration]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString();

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {formatted}
      {suffix}
    </span>
  );
};

interface ParallaxBannerMediaProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

/**
 * Dramatic continuous scroll parallax + zoom for clinic banner photos.
 */
export const ParallaxBannerMedia: React.FC<ParallaxBannerMediaProps> = ({
  children,
  offset = 42,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 22,
    mass: 0.35,
  });
  const y = useTransform(smoothProgress, [0, 1], [-offset, offset]);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [1.18, 1.04, 1.16]);

  const hasPositionClass = /\b(absolute|fixed|sticky|relative)\b/.test(className);

  return (
    <div
      ref={ref}
      className={`${hasPositionClass ? '' : 'relative'} overflow-hidden ${className}`}
    >
      <motion.div
        style={{ y, scale }}
        className="absolute inset-x-0 -top-[20%] -bottom-[20%] will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};

interface ScrollDepthSectionProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Noticeable scrubbed perspective scale & glide on whole sections.
 */
export const ScrollDepthSection: React.FC<ScrollDepthSectionProps> = ({
  children,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    mass: 0.4,
  });
  const scale = useTransform(smooth, [0, 0.25, 0.78, 1], [0.91, 1, 1, 0.94]);
  const y = useTransform(smooth, [0, 0.28, 0.82, 1], [55, 0, 0, -40]);
  const opacity = useTransform(smooth, [0, 0.16, 0.88, 1], [0.35, 1, 1, 0.55]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ scale, y, opacity }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
};

interface ScrollCurtainImageProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Bold continuous clip-path curtain wipe + zoom settle on scroll.
 */
export const ScrollCurtainImage: React.FC<ScrollCurtainImageProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  return (
    <motion.div
      initial={{ clipPath: 'inset(24% 0% 0% 0%)', opacity: 0.2, scale: 1.18 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, scale: 1 }}
      viewport={{ once: false, amount: 'some' }}
      transition={{ duration: 0.72, delay, ease: CLINICAL_EASE }}
      className={`overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface ScrollParallaxFloatProps {
  children: React.ReactNode;
  yRange?: [number, number];
  rotateRange?: [number, number];
  scaleRange?: [number, number];
  className?: string;
}

/**
 * Strong independent counter-scrolling parallax float for tiles, cards, and medallions.
 */
export const ScrollParallaxFloat: React.FC<ScrollParallaxFloatProps> = ({
  children,
  yRange = [42, -42],
  rotateRange = [0, 0],
  scaleRange = [1, 1],
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 22,
    mass: 0.35,
  });
  const y = useTransform(smooth, [0, 1], yRange);
  const rotate = useTransform(smooth, [0, 1], rotateRange);
  const scale = useTransform(smooth, [0, 0.5, 1], [scaleRange[0], scaleRange[1], scaleRange[0]]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{ y, rotate, scale }}
        className="relative w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};

interface ScrollRuleLineProps {
  className?: string;
}

/**
 * Scroll-scrubbed accent rule line that expands smoothly right as you scroll through the heading.
 */
export const ScrollRuleLine: React.FC<ScrollRuleLineProps> = ({
  className = 'w-28 h-[3px] mx-auto mt-3 rounded-full bg-gradient-to-r from-[#0c2a4d] via-[#0f5298] to-[#0ea5e9]',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 24,
  });

  return (
    <div ref={ref} aria-hidden="true">
      <motion.div style={{ scaleX }} className={`origin-center ${className}`} />
    </div>
  );
};

interface ScrollHorizontalDriftProps {
  children: React.ReactNode;
  direction?: 'left' | 'right';
  distance?: number;
  className?: string;
}

/**
 * Dramatic opposing horizontal scroll glide keeping rows centered at viewport middle.
 */
export const ScrollHorizontalDrift: React.FC<ScrollHorizontalDriftProps> = ({
  children,
  direction = 'left',
  distance = 72,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 105,
    damping: 24,
    mass: 0.4,
  });
  const range: [number, number] =
    direction === 'left' ? [distance, -distance] : [-distance, distance];
  const x = useTransform(smooth, [0, 1], range);

  return (
    <div ref={ref} className="overflow-x-clip">
      <motion.div style={{ x }} className={`will-change-transform ${className}`}>
        {children}
      </motion.div>
    </div>
  );
};

interface TiltHoverCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  maxTilt?: number;
}

/**
 * Spring-physics 3D tilt wrapper with a vivid cursor-tracking light sheen.
 */
export const TiltHoverCard: React.FC<TiltHoverCardProps> = ({
  children,
  className = '',
  onClick,
  maxTilt = 9,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const sheenOpacity = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 260,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 260,
    damping: 20,
  });
  const sheenX = useTransform(mouseX, [-0.5, 0.5], ['-40%', '140%']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    sheenOpacity.set(1);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    sheenOpacity.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: 'preserve-3d',
      }}
      whileHover={{ y: -10, scale: 1.02 }}
      transition={TACTILE_SPRING}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      <motion.div
        aria-hidden="true"
        style={{ x: sheenX, opacity: sheenOpacity }}
        transition={{ opacity: { duration: 0.25 } }}
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      >
        <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/45 to-transparent -skew-x-12" />
      </motion.div>
    </motion.div>
  );
};
