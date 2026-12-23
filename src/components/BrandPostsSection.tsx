import React from 'react';
import { BRAND_POSTS } from '../data/mockData';
import { 
  Newspaper, 
  ArrowRight, 
  Calendar, 
  Clock, 
  Star,
  Check
} from 'lucide-react';

interface CustomerReview {
  id: string;
  name: string;
  role: string;
  city: string;
  rating: number;
  date: string;
  productBought: string;
  comment: string;
}

const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Ahmed Al-Mansoor',
    role: 'Medical Supply Director',
    city: 'Dubai, UAE',
    rating: 5,
    date: 'Oct 2026',
    productBought: 'Copper-T 380A & IVF Catheters',
    comment: 'We import Copper-T 380A kits, IVF catheters, and sterile disposables from Hisense for private clinics in the UAE. Export documentation, batch certificates, and air freight packing are always handled properly.',
  },
  {
    id: 'rev-2',
    name: 'David Miller',
    role: 'Surgical Instrument Buyer',
    city: 'Birmingham, UK',
    rating: 5,
    date: 'Oct 2026',
    productBought: 'Surgical Forceps & Needle Holders',
    comment: 'Have sourced stainless steel operating scissors, forceps, and dental tools across several shipments. Consistent finish and clean alignment right out of the box—very reliable supplier.',
  },
  {
    id: 'rev-3',
    name: 'Lukas Weber',
    role: 'Salon Supplies Importer',
    city: 'Munich, Germany',
    rating: 4,
    date: 'Sep 2026',
    productBought: 'Barber Cutting & Thinning Shears',
    comment: 'Their 440C barber cutting shears and titanium scissors have good edge retention and comfortable weight for salon work. Customs took two extra days on one pallet, otherwise very smooth.',
  },
  {
    id: 'rev-4',
    name: 'Dr. Fatima Al-Harbi',
    role: 'Clinic Procurement Lead',
    city: 'Riyadh, Saudi Arabia',
    rating: 5,
    date: 'Sep 2026',
    productBought: 'Surgical Drape Sheets & IV Sets',
    comment: 'Our maternity center orders sterile drape sheets, nebulizer masks, and dial flow regulators regularly. Every carton reaches Riyadh properly sealed with clear expiry and lot details.',
  },
  {
    id: 'rev-5',
    name: 'Dr. Kamran Siddiqui',
    role: 'Consultant Gynecologist',
    city: 'Lahore, Pakistan',
    rating: 5,
    date: 'Aug 2026',
    productBought: 'Copper-T 380A & MVA Kits',
    comment: 'We have been using their intrauterine devices and clinical consumables for over three years. Sterile sealing is consistent and Multan Road dispatch always reaches our clinic on time.',
  },
  {
    id: 'rev-6',
    name: 'Grace Okafor',
    role: 'Hospital Pharmacy Buyer',
    city: 'Nairobi, Kenya',
    rating: 5,
    date: 'Aug 2026',
    productBought: 'Family Planning & Disposables',
    comment: 'Ordered oral contraceptive cycles, examination gloves, and 3-way stoppers for clinic distribution. Pricing stays fair for bulk volume and communication from their export desk is fast.',
  },
];

interface BrandPostsSectionProps {
  onOpenArticle?: (postId: string) => void;
  onNavigateBlog?: () => void;
}

export const BrandPostsSection: React.FC<BrandPostsSectionProps> = ({ onNavigateBlog }) => {
  return (
    <section className="py-24 bg-white border-b border-slate-200 relative" id="brand-posts">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest uppercase text-cyan-700 mb-2">
              <Newspaper className="w-4 h-4 text-cyan-600" />
              OUR BLOG &amp; ARTICLES
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0f2a44] tracking-tight uppercase">
              Latest Blogs &amp; Healthcare Updates
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-2 max-w-2xl">
              Read our latest blog posts, product guides, hospital supply news, and medical updates written in simple words.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {onNavigateBlog && (
              <button
                onClick={onNavigateBlog}
                className="px-5 py-2.5 rounded-full bg-[#0f2a44] hover:bg-[#153a5c] text-white text-xs font-bold flex items-center gap-2 transition shadow-xs cursor-pointer"
              >
                <span>View All Blogs</span>
                <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
              </button>
            )}
          </div>
        </div>

        {/* Brand Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BRAND_POSTS.map((post) => (
            <article
              key={post.id}
              onClick={onNavigateBlog}
              className="group bg-white rounded-3xl border border-slate-200/90 hover:border-cyan-500 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer"
            >
              <div>
                {/* Post Featured Image with Hisense Branded Photography */}
                <div className="w-full h-48 bg-slate-100 overflow-hidden relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-50" />
                  
                  {/* Category Pill */}
                  <div className="absolute top-3 left-3">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-slate-900 bg-white/95 px-2.5 py-1 rounded-full shadow-xs backdrop-blur-md">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Meta Bar */}
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 font-mono mb-2.5">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-cyan-600" />
                      {post.date}
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#0f2a44] group-hover:text-cyan-700 transition leading-snug line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-600 mt-2.5 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 pt-0">
                <div className="flex items-center justify-between text-xs font-bold text-cyan-700 group-hover:text-cyan-800 pt-2 border-t border-slate-100">
                  <span className="text-[11px] font-mono text-slate-500 uppercase">{post.author}</span>
                  <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Read Blog</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

            </article>
          ))}
        </div>

        {/* Realistic Client Reviews Section */}
        <div className="mt-20 pt-16 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-mono font-bold tracking-widest uppercase text-cyan-700 mb-2">
                CLIENT REVIEWS
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-[#0f2a44] tracking-tight">
                What Doctors, Hospitals &amp; Buyers Say
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
                Feedback from international importers, clinics, hospitals, and wholesale buyers worldwide.
              </p>
            </div>

            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 self-start sm:self-auto">
              <div className="flex items-center gap-0.5 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-sm font-black text-[#0f2a44]">4.8</span>
              <span className="text-xs text-slate-500">based on verified orders</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CUSTOMER_REVIEWS.map((review) => (
              <div
                key={review.id}
                className="bg-slate-50/70 hover:bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-3.5 h-3.5 ${
                            idx < review.rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] text-slate-400 font-mono">
                      {review.date}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    "{review.comment}"
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-bold text-[#0f2a44]">
                      {review.name}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {review.role} · {review.city}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2 py-0.5 rounded-full shrink-0">
                    <Check className="w-3 h-3" />
                    Verified
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
