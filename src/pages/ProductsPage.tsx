import React, { useState, useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  SIDEBAR_CATEGORIES,
  getProductPriceMeta,
  productMatchesCategory,
} from '../data/storefrontData';
import { getMergedCatalogProducts, CATALOG_UPDATED_EVENT } from '../data/catalogStore';
import { Product } from '../types';
import { CLINICAL_EASE } from '../components/storefront/MotionPrimitives';
import {
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  LayoutGrid,
  LayoutList,
  Store,
  CheckCircle2,
  X,
  Play,
} from 'lucide-react';

interface ProductsPageProps {
  onNavigateHome: () => void;
  onOpenProductDetail: (product: Product) => void;
  onOpenProductPage: (product: Product) => void;
  onAddToRfq: (product: Product, quantity?: number) => void;
  onOpenRfq: () => void;
  initialCategory?: string;
  initialSearch?: string;
}

// Keep exact Alibaba Urology Row 1 visual order at the top when browsing Urology
const UROLOGY_DISPLAY_ORDER: string[] = [
  'hs-bs-03', // TURP Loop Electrodes ($9.50-10)
  'hs-uro-03', // Penile Incontinence Clamp ($9, 10% off)
  'hs-uro-04', // Stainless Steel Urology Stone Retrieval Basket ($150)
  'hs-uro-05', // TURP Gyrus Cutting Loop ($45)
  'hs-uro-06', // Rigid Cystoscope Dual Sheath
  'hs-uro-07', // Semi-Rigid Ureteroscope
  'hs-uro-08', // PCNL Percutaneous Nephroscope Set
  'hs-uro-09', // Hydrophilic Ureteral Access Sheath
  'hs-uro-10', // Two-Way Silicone Foley Balloon Catheter
  'hs-uro-11', // Ellik Bladder Evacuator
  'hs-uro-01', // Resectoscope Sheath & Working Element
  'hs-uro-02', // Double-J Ureteral Stent
  'hs-uro-12', // Complete Endourology & ENT Rigid Endoscope Set
];

// Map homepage aliases cleanly to the 16 sidebar categories
const normalizeCategory = (catId: string): string => {
  if (!catId || catId === 'all') return 'all';
  if (catId === 'ot-equipment' || catId === 'others') return 'ungrouped';
  return catId;
};

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onNavigateHome,
  onOpenProductPage,
  onAddToRfq,
  initialCategory = 'all',
  initialSearch = '',
}) => {
  const [catalogProducts, setCatalogProducts] = useState<Product[]>(() => getMergedCatalogProducts());
  const [selectedCategory, setSelectedCategory] = useState<string>(() => normalizeCategory(initialCategory));
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [expandedSidebarCats, setExpandedSidebarCats] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [videoOnly, setVideoOnly] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 16;

  useEffect(() => {
    const sync = () => setCatalogProducts(getMergedCatalogProducts());
    window.addEventListener(CATALOG_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CATALOG_UPDATED_EVENT, sync);
  }, []);

  useEffect(() => {
    const normalized = normalizeCategory(initialCategory);
    setSelectedCategory(normalized);
    setSelectedSubcategory('all');
    if (normalized === 'gynecology' || normalized === 'general-surgery') {
      setExpandedSidebarCats((prev) => ({ ...prev, [normalized]: true }));
    }
  }, [initialCategory]);

  useEffect(() => {
    setSearchQuery(initialSearch);
  }, [initialSearch]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedSubcategory, searchQuery, videoOnly]);

  const countByCat = (catId: string) =>
    catalogProducts.filter((p) => productMatchesCategory(p, catId)).length;

  const getSubcategories = (catId: string) => {
    const pool =
      catId === 'all'
        ? catalogProducts
        : catalogProducts.filter((p) => productMatchesCategory(p, catId));
    const counts: Record<string, number> = {};
    pool.forEach((p) => {
      if (p.subcategory) {
        counts[p.subcategory] = (counts[p.subcategory] || 0) + 1;
      }
    });
    return Object.entries(counts).map(([name, count]) => ({ name, count }));
  };

  const activeCategoryObj = SIDEBAR_CATEGORIES.find((c) => c.id === selectedCategory);
  const isShowingCategoriesOverview = selectedCategory === 'all' && searchQuery.trim() === '' && !videoOnly;

  const videoCountInView = useMemo(
    () =>
      catalogProducts.filter(
        (p) => productMatchesCategory(p, selectedCategory) && Boolean(p.videoUrl)
      ).length,
    [selectedCategory, catalogProducts]
  );

  const activeSubcategories = useMemo(
    () => getSubcategories(selectedCategory),
    [selectedCategory, catalogProducts]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const list = catalogProducts.filter((p) => {
      const matchesCat = productMatchesCategory(p, selectedCategory);
      const matchesSubcat = selectedSubcategory === 'all' || p.subcategory === selectedSubcategory;
      const matchesVideo = !videoOnly || Boolean(p.videoUrl);
      const matchesSearch =
        q === '' ||
        p.name.toLowerCase().includes(q) ||
        p.articleNo.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.extraCategories || []).some((ec) => ec.toLowerCase().includes(q));
      return matchesCat && matchesSubcat && matchesVideo && matchesSearch;
    });

    if (selectedCategory === 'urology' && !list.some((p) => p.id.startsWith('imp-'))) {
      return [...list].sort((a, b) => {
        const ia = UROLOGY_DISPLAY_ORDER.indexOf(a.id);
        const ib = UROLOGY_DISPLAY_ORDER.indexOf(b.id);
        return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
      });
    }
    if (selectedCategory === 'gastroenterology' && !list.some((p) => p.id.startsWith('imp-'))) {
      const gastroOrder = ['hs-gas-01', 'hs-gas-02', 'hs-gas-03', 'hs-gas-04', 'hs-bs-07'];
      return [...list].sort((a, b) => {
        const ia = gastroOrder.indexOf(a.id);
        const ib = gastroOrder.indexOf(b.id);
        return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
      });
    }
    return list;
  }, [selectedCategory, selectedSubcategory, searchQuery, videoOnly, catalogProducts]);

  const totalItems = filteredProducts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const validCurrentPage = Math.min(Math.max(currentPage, 1), totalPages);
  const startIndex = (validCurrentPage - 1) * itemsPerPage;
  const displayedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const handleSelectSidebarCat = (catId: string) => {
    setSelectedCategory(catId);
    setSelectedSubcategory('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleExpandSidebarCat = (catId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedSidebarCats((prev) => ({ ...prev, [catId]: !prev[catId] }));
  };

  const handleChatNow = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToRfq(product, 1);
  };

  return (
    <div className="min-h-screen bg-[#f4f5f7] pt-5 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-start gap-5">
          {/* LEFT SIDEBAR: Top picks + 16 Product categories (Matches Reference Screenshot 1:1) */}
          <aside className="w-full lg:w-[235px] shrink-0 space-y-4">
            {/* Top picks header tile */}
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedSubcategory('all');
                setSearchQuery('');
              }}
              className="w-full flex items-center gap-3 px-4 py-3 bg-[#e9eff6] hover:bg-[#dfe8f2] transition rounded text-left cursor-pointer"
            >
              <span className="w-8 h-8 rounded-full bg-[#b6cbe1] text-white flex items-center justify-center shrink-0">
                <Store className="w-4 h-4" />
              </span>
              <span className="text-[15px] font-medium text-slate-800">Top picks</span>
            </button>

            {/* Mobile horizontal scroller / Desktop vertical category card */}
            <div className="bg-white border border-slate-200 border-t-2 border-t-slate-900 overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100">
                <h2 className="text-[15px] font-bold text-slate-900">Product categories</h2>
              </div>

              <div className="flex lg:flex-col overflow-x-auto lg:overflow-x-visible py-1.5 scrollbar-none">
                {SIDEBAR_CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat.id;
                  const count = countByCat(cat.id);
                  const isExpanded = !!expandedSidebarCats[cat.id];
                  const subcats = cat.hasChevron ? getSubcategories(cat.id) : [];

                  return (
                    <div key={cat.id} className="shrink-0">
                      <button
                        onClick={() => handleSelectSidebarCat(cat.id)}
                        className={`w-full text-left px-4 py-2 text-[13px] transition flex items-center justify-between gap-2 cursor-pointer whitespace-nowrap lg:whitespace-normal ${
                          isActive
                            ? 'bg-[#eff5fb] text-[#1d4ed8] font-semibold'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-[#0f5298]'
                        }`}
                      >
                        <span className="truncate">{cat.label}</span>
                        <span className="flex items-center gap-1 shrink-0">
                          <span className="hidden lg:inline text-[11px] text-slate-400 tabular-nums">
                            {count}
                          </span>
                          {cat.hasChevron && (
                            <span
                              onClick={(e) => toggleExpandSidebarCat(cat.id, e)}
                              className="hidden lg:inline-flex p-0.5 text-slate-400 hover:text-slate-700"
                              aria-label={`Expand ${cat.label}`}
                            >
                              {isExpanded ? (
                                <ChevronDown className="w-3.5 h-3.5" />
                              ) : (
                                <ChevronRight className="w-3.5 h-3.5" />
                              )}
                            </span>
                          )}
                        </span>
                      </button>

                      {/* Inline expanded subcategories for Gynaecology & General Surgery */}
                      {cat.hasChevron && isExpanded && subcats.length > 0 && (
                        <div className="hidden lg:flex flex-col bg-slate-50/70 border-y border-slate-100 py-1">
                          {subcats.map((sub) => (
                            <button
                              key={sub.name}
                              onClick={() => {
                                setSelectedCategory(cat.id);
                                setSelectedSubcategory(sub.name);
                              }}
                              className={`text-left pl-7 pr-4 py-1.5 text-[12px] transition cursor-pointer flex items-center justify-between ${
                                selectedCategory === cat.id && selectedSubcategory === sub.name
                                  ? 'text-[#1d4ed8] font-semibold'
                                  : 'text-slate-600 hover:text-[#0f5298]'
                              }`}
                            >
                              <span className="truncate">{sub.name}</span>
                              <span className="text-[10px] text-slate-400 tabular-nums">{sub.count}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* RIGHT MAIN AREA: Header Breadcrumb + View Toggle + Product Grid */}
          <div className="flex-1 min-w-0 w-full space-y-4">
            {/* White Header Box matching Alibaba reference screenshot */}
            <div className="bg-white border border-slate-200 px-5 py-4 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
                    {searchQuery.trim()
                      ? `Search: "${searchQuery.trim()}"`
                      : activeCategoryObj
                        ? activeCategoryObj.label
                        : 'All Categories'}
                  </h1>

                  {/* Breadcrumb */}
                  <div className="mt-1 flex items-center flex-wrap gap-1.5 text-xs text-slate-500">
                    <button
                      onClick={() => {
                        setSelectedCategory('all');
                        setSelectedSubcategory('all');
                        setSearchQuery('');
                      }}
                      className="hover:text-slate-900 transition cursor-pointer"
                    >
                      All products
                    </button>
                    {activeCategoryObj && (
                      <>
                        <span>&gt;</span>
                        <span className="text-slate-700 font-medium">{activeCategoryObj.label}</span>
                      </>
                    )}
                    {selectedSubcategory !== 'all' && (
                      <>
                        <span>&gt;</span>
                        <span className="text-slate-900 font-medium">{selectedSubcategory}</span>
                      </>
                    )}
                    {!isShowingCategoriesOverview && (
                      <>
                        <span className="text-slate-300">·</span>
                        <span className="tabular-nums text-slate-500">{totalItems} items</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Search + List/Grid View Toggles */}
                <div className="flex items-center gap-2.5 w-full sm:w-auto">
                  <div className="relative flex-1 sm:w-56">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Filter products..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-8 pr-7 py-1.5 rounded border border-slate-200 bg-slate-50 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:bg-white transition"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                        aria-label="Clear search"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {videoCountInView > 0 && (
                    <button
                      onClick={() => setVideoOnly((v) => !v)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border text-xs font-semibold whitespace-nowrap transition cursor-pointer shrink-0 ${
                        videoOnly
                          ? 'bg-[#0f5298] text-white border-[#0f5298]'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                      }`}
                      title="Show only products with demo videos"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Videos ({videoCountInView})</span>
                    </button>
                  )}

                  {!isShowingCategoriesOverview && (
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => setViewMode('list')}
                        className={`p-1.5 rounded border transition cursor-pointer ${
                          viewMode === 'list'
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-500 border-slate-200 hover:text-slate-900'
                        }`}
                        aria-label="List view"
                      >
                        <LayoutList className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setViewMode('grid')}
                        className={`p-1.5 rounded border transition cursor-pointer ${
                          viewMode === 'grid'
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-500 border-slate-200 hover:text-slate-900'
                        }`}
                        aria-label="Grid view"
                      >
                        <LayoutGrid className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Subcategory filter buttons when category has multiple subcategories */}
              {!isShowingCategoriesOverview && activeSubcategories.length > 1 && (
                <div className="pt-2 border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                  <button
                    onClick={() => setSelectedSubcategory('all')}
                    className={`px-3 py-1 rounded text-xs font-medium whitespace-nowrap shrink-0 transition cursor-pointer ${
                      selectedSubcategory === 'all'
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    All ({countByCat(selectedCategory)})
                  </button>
                  {activeSubcategories.map((sub) => (
                    <button
                      key={sub.name}
                      onClick={() => setSelectedSubcategory(sub.name)}
                      className={`px-3 py-1 rounded text-xs font-medium whitespace-nowrap shrink-0 transition cursor-pointer ${
                        selectedSubcategory === sub.name
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {sub.name} ({sub.count})
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* CONTENT: Categories Overview OR Products Grid/List */}
            <AnimatePresence mode="wait">
              {isShowingCategoriesOverview ? (
                <motion.div
                  key="all-categories-grid"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: CLINICAL_EASE }}
                  className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
                >
                  {SIDEBAR_CATEGORIES.map((cat, idx) => (
                    <motion.button
                      key={cat.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: Math.min(idx * 0.025, 0.25), ease: CLINICAL_EASE }}
                      onClick={() => handleSelectSidebarCat(cat.id)}
                      className="group bg-white rounded-lg border border-slate-200 hover:border-slate-400 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 overflow-hidden flex flex-col text-left cursor-pointer"
                    >
                      <div className="w-full aspect-square bg-[#f7f8fa] flex items-center justify-center p-4 overflow-hidden">
                        <img
                          src={cat.image}
                          alt={cat.label}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="px-3.5 py-3 border-t border-slate-100 bg-white">
                        <div className="text-[13px] font-semibold text-slate-900 group-hover:text-[#0f5298] transition truncate">
                          {cat.label}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                          {countByCat(cat.id)} products
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </motion.div>
              ) : displayedProducts.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white border border-slate-200 rounded-lg p-14 text-center"
                >
                  <Search className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                  <h3 className="text-sm font-semibold text-slate-800">
                    No products found matching your filter
                  </h3>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedSubcategory('all');
                    }}
                    className="mt-4 px-4 py-1.5 rounded-full border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Clear filter
                  </button>
                </motion.div>
              ) : viewMode === 'grid' ? (
                <motion.div
                  key={`grid-${selectedCategory}-${selectedSubcategory}-${validCurrentPage}-${searchQuery}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: CLINICAL_EASE }}
                  className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
                >
                  {displayedProducts.map((product, idx) => {
                    const { price, originalPrice, discountLabel, moq, delivery } =
                      getProductPriceMeta(product);
                    return (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.28, delay: Math.min(idx * 0.025, 0.25), ease: CLINICAL_EASE }}
                        onClick={() => onOpenProductPage(product)}
                        className="group bg-white rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between p-3 cursor-pointer"
                      >
                        <div>
                          {/* Clean square image matching Alibaba reference card */}
                          <div className="relative w-full aspect-square bg-[#f7f8fa] rounded-lg flex items-center justify-center p-2.5 overflow-hidden mb-3">
                            <img
                              src={product.image}
                              alt={product.name}
                              referrerPolicy="no-referrer"
                              onError={(e) => {
                                (e.currentTarget as HTMLImageElement).src = '/assets/exact/dept_others.jpg';
                              }}
                              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                            />
                            {product.videoUrl && (
                              <span
                                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                                aria-label="Product demo video available"
                              >
                                <span className="w-10 h-10 rounded-full bg-black/45 border-2 border-white/90 flex items-center justify-center shadow-md group-hover:bg-[#0f5298]/90 transition-colors">
                                  <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                                </span>
                              </span>
                            )}
                          </div>

                          <h3 className="text-[13px] font-normal text-slate-900 group-hover:text-[#0f5298] transition line-clamp-2 leading-snug min-h-[2.3rem]">
                            {product.name}
                          </h3>

                          <div className="mt-2.5 text-[18px] font-bold text-slate-950 leading-none tabular-nums">
                            {price}
                          </div>

                          {(originalPrice || discountLabel) && (
                            <div className="mt-1 flex items-center gap-1.5 text-[11px] tabular-nums">
                              {originalPrice && (
                                <span className="text-slate-400 line-through">{originalPrice}</span>
                              )}
                              {discountLabel && (
                                <span className="text-[#d93025] font-medium">{discountLabel}</span>
                              )}
                            </div>
                          )}

                          <div className="mt-1.5 text-[11px] text-slate-700">{moq}</div>

                          <div className="mt-1.5 flex items-center gap-1 text-[11px] text-slate-800">
                            <CheckCircle2 className="w-3.5 h-3.5 text-slate-700 shrink-0" />
                            <span className="truncate font-medium">{delivery}</span>
                          </div>
                        </div>

                        {/* Alibaba-style outlined rounded Chat now button */}
                        <button
                          onClick={(e) => handleChatNow(product, e)}
                          className="mt-4 w-full py-2 rounded-full border border-slate-800 text-slate-900 hover:bg-slate-900 hover:text-white text-[12px] font-semibold transition cursor-pointer"
                        >
                          Chat now
                        </button>
                      </motion.div>
                    );
                  })}
                </motion.div>
              ) : (
                <motion.div
                  key={`list-${selectedCategory}-${selectedSubcategory}-${validCurrentPage}-${searchQuery}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: CLINICAL_EASE }}
                  className="space-y-3"
                >
                  {displayedProducts.map((product) => {
                    const { price, originalPrice, discountLabel, moq, delivery } =
                      getProductPriceMeta(product);
                    return (
                      <div
                        key={product.id}
                        onClick={() => onOpenProductPage(product)}
                        className="group bg-white rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 cursor-pointer"
                      >
                        <div className="relative w-full sm:w-36 h-36 bg-[#f7f8fa] rounded-lg flex items-center justify-center p-2 shrink-0 overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.name}
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              (e.currentTarget as HTMLImageElement).src = '/assets/exact/dept_others.jpg';
                            }}
                            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                          />
                          {product.videoUrl && (
                            <span
                              className="absolute inset-0 flex items-center justify-center pointer-events-none"
                              aria-label="Product demo video available"
                            >
                              <span className="w-9 h-9 rounded-full bg-black/45 border-2 border-white/90 flex items-center justify-center shadow-md group-hover:bg-[#0f5298]/90 transition-colors">
                                <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
                              </span>
                            </span>
                          )}
                        </div>

                        <div className="flex-1 min-w-0 space-y-1.5">
                          <div className="text-[11px] text-slate-500">{product.subcategory}</div>
                          <h3 className="text-sm font-semibold text-slate-900 group-hover:text-[#0f5298] transition line-clamp-2">
                            {product.name}
                          </h3>
                          <p className="text-xs text-slate-500 line-clamp-2">{product.shortDesc}</p>
                          <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-slate-700">
                            <span>{moq}</span>
                            <span className="text-slate-300">·</span>
                            <span className="inline-flex items-center gap-1 font-medium">
                              <CheckCircle2 className="w-3.5 h-3.5 text-slate-700" />
                              {delivery}
                            </span>
                          </div>
                        </div>

                        <div className="w-full sm:w-36 shrink-0 flex sm:flex-col items-center sm:items-end justify-between gap-2">
                          <div className="sm:text-right">
                            <div className="text-lg font-bold text-slate-950 tabular-nums">{price}</div>
                            {(originalPrice || discountLabel) && (
                              <div className="flex items-center sm:justify-end gap-1.5 text-[11px] tabular-nums">
                                {originalPrice && (
                                  <span className="text-slate-400 line-through">{originalPrice}</span>
                                )}
                                {discountLabel && (
                                  <span className="text-[#d93025] font-medium">{discountLabel}</span>
                                )}
                              </div>
                            )}
                          </div>
                          <button
                            onClick={(e) => handleChatNow(product, e)}
                            className="px-6 py-2 rounded-full border border-slate-800 text-slate-900 hover:bg-slate-900 hover:text-white text-xs font-semibold transition cursor-pointer whitespace-nowrap"
                          >
                            Chat now
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Pagination */}
            {!isShowingCategoriesOverview && totalPages > 1 && (
              <div className="pt-4 flex items-center justify-between gap-4">
                <button
                  onClick={() => {
                    setCurrentPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  disabled={validCurrentPage === 1}
                  className="px-3.5 py-1.5 rounded bg-white border border-slate-200 text-xs font-medium flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> Prev
                </button>
                <span className="text-xs text-slate-500 tabular-nums">
                  Page {validCurrentPage} of {totalPages}
                </span>
                <button
                  onClick={() => {
                    setCurrentPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  disabled={validCurrentPage === totalPages}
                  className="px-3.5 py-1.5 rounded bg-white border border-slate-200 text-xs font-medium flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Back to Home link */}
            <div className="pt-6 text-center">
              <button
                onClick={onNavigateHome}
                className="text-xs font-medium text-slate-500 hover:text-slate-900 underline underline-offset-4 transition cursor-pointer"
              >
                Return to Home Storefront
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
