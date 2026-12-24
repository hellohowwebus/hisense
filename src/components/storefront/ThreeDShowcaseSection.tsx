import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Maximize2, X } from 'lucide-react';
import { CLINICAL_EASE, ScrollChoreo, ScrollRuleLine } from './MotionPrimitives';

interface ThreeDVideoItem {
  id: string;
  title: string;
  category: string;
  src: string;
  poster: string;
  description: string;
}

const THREE_D_VIDEOS: ThreeDVideoItem[] = [
  {
    id: '3d-catheter',
    title: 'Intrauterine Catheter System',
    category: 'Gynaecology · 3D Visualization',
    src: '/videos/3d1.mp4',
    poster: '/videos/3d1-poster.jpg',
    description: 'Graduated balloon-tip intrauterine catheter designed for controlled clinical placement.',
  },
  {
    id: '3d-icsi',
    title: 'ICSI Micro-Injection Procedure',
    category: 'IVF & Fertility · 3D Animation',
    src: '/videos/3d2.mp4',
    poster: '/videos/3d2-poster.jpg',
    description: 'Precision microscopic oocyte holding pipette and micro-injection visualization.',
  },
  {
    id: '3d-copper-t',
    title: 'Copper-T 380A IUD',
    category: 'Contraception · 3D Showcase',
    src: '/videos/3d3.mp4',
    poster: '/videos/3d3-poster.jpg',
    description: 'Long-acting hormone-free copper intrauterine contraceptive device engineering view.',
  },
];

export const ThreeDShowcaseSection: React.FC = () => {
  const [expandedVideo, setExpandedVideo] = useState<ThreeDVideoItem | null>(null);

  return (
    <section
      id="3d-showcase"
      className="bg-gradient-to-b from-[#f4f7fb] via-white to-white py-12 sm:py-16 border-t border-slate-100 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollChoreo yRange={[36, 0, -22]} opacityRange={[0.35, 1, 0.94]}>
          <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-11">
            <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
              3D Product <span className="text-[#ec008c]">Showcase</span>
            </h2>
            <ScrollRuleLine className="w-24 h-[3px] mx-auto mt-3 rounded-full bg-gradient-to-r from-[#0044b5] via-[#0ea5e9] to-[#ec008c]" />
            <p className="text-sm sm:text-base text-slate-500 mt-3 leading-relaxed">
              Interactive 3D animations of our flagship reproductive, IVF, and contraceptive
              solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {THREE_D_VIDEOS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0.2, y: 28, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 'some' }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: CLINICAL_EASE }}
                onClick={() => setExpandedVideo(item)}
                className="group bg-white rounded-xl border border-slate-200 hover:border-[#ec008c] shadow-[0_10px_28px_rgba(15,23,42,0.06)] hover:shadow-[0_18px_40px_rgba(236,0,140,0.14)] overflow-hidden flex flex-col cursor-pointer transition-[border-color,box-shadow]"
              >
                <div className="relative aspect-video w-full bg-white overflow-hidden">
                  <video
                    src={item.src}
                    poster={item.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <button
                    type="button"
                    aria-label={`Expand ${item.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setExpandedVideo(item);
                    }}
                    className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#0044b5]/85 hover:bg-[#ec008c] text-white flex items-center justify-center shadow-md opacity-90 group-hover:opacity-100 transition-all cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-1.5 border-t border-slate-100">
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">{item.category}</div>
                    <h3 className="mt-1 text-base font-bold text-[#0044b5] group-hover:text-[#ec008c] transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </ScrollChoreo>
      </div>

      {/* Fullscreen Lightbox Player */}
      <AnimatePresence>
        {expandedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpandedVideo(null)}
            className="fixed inset-0 z-[85] bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25, ease: CLINICAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl overflow-hidden max-w-4xl w-full shadow-2xl border border-slate-200"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#0044b5] text-white">
                <div className="min-w-0">
                  <div className="text-[11px] text-white/80 font-medium">
                    {expandedVideo.category}
                  </div>
                  <h3 className="text-sm sm:text-base font-bold truncate">{expandedVideo.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setExpandedVideo(null)}
                  aria-label="Close video"
                  className="p-1.5 rounded-full hover:bg-white/15 text-white cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="aspect-video w-full bg-white">
                <video
                  src={expandedVideo.src}
                  poster={expandedVideo.poster}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="w-full h-full object-contain bg-white"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
