import { Product } from '../types';
import { REAL_ALIBABA_PRODUCTS } from './realAlibabaProducts';

export const IMPORTED_STORAGE_KEY = 'hisense_imported_products_v3';
export const CATALOG_UPDATED_EVENT = 'hisense-catalog-updated';

export const SOURCE_STORE_URL =
  'https://in1331097917nwfv.m.trustpass.alibaba.com/productlist.html?spm=a2700.shop_plgr.88.10.66f54662BY6pAb';

// Strip competitor branding from scraped titles/descriptions automatically
export const sanitizeCompetitorText = (text: string): string => {
  if (!text) return '';
  return text
    .replace(/\bpaul\s*medical\s*systems?\b/gi, 'Hisense International')
    .replace(/\bpaul\s*medical\b/gi, 'Hisense')
    .replace(/\brainbowmmed\b/gi, 'Hisense')
    .replace(/\+?91[\s\-]?8122041531/g, '+92 321-8000560')
    .replace(/\bchennai\b/gi, 'Lahore')
    .replace(/\btamil\s*nadu\b/gi, 'Punjab')
    .replace(/\btopaz\s*infotech\b/gi, 'Hisense International')
    .replace(/\s+/g, ' ')
    .trim();
};

export const getYouTubeEmbedUrl = (url?: string): string | null => {
  if (!url) return null;
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{8,15})/i);
  if (!m) return null;
  return `https://www.youtube-nocookie.com/embed/${m[1]}?rel=0`;
};

export const normalizeImageUrl = (raw: string): string => {
  if (!raw) return '/assets/exact/dept_others.jpg';
  let url = raw.trim().replace(/\\u002F/gi, '/').replace(/\\\//g, '/');
  if (url.startsWith('//')) {
    url = `https:${url}`;
  }
  if (/alicdn\.com/i.test(url)) {
    url = url.replace(/_250x250\.(jpg|jpeg|png|webp)/i, '_480x480.$1');
  }
  return url;
};

export const slugifyCategory = (raw: string): string => {
  const s = (raw || '').toLowerCase().trim();
  if (s.includes('ivf') || s.includes('iui') || s.includes('icsi')) return 'ivf-iui-icsi';
  if (s.includes('gastro')) return 'gastroenterology';
  if (s.includes('gyna') || s.includes('gyne')) return 'gynecology';
  if (s.includes('urol')) return 'urology';
  if (s.includes('anesth')) return 'anesthesiology';
  if (s.includes('general')) return 'general-surgery';
  if (s.includes('derma')) return 'dermatology';
  if (/\bent\b/.test(s)) return 'ent';
  if (s.includes('lapro') || s.includes('lapar')) return 'laparoscopy';
  if (s.includes('cardio')) return 'cardiology';
  if (s.includes('neuro')) return 'neurology';
  if (s.includes('diatherm')) return 'surgical-diathermy';
  if (s.includes('basco') || s.includes('basic')) return 'basic-products';
  if (s.includes('ortho')) return 'orthopedics';
  if (s.includes('vet')) return 'veterinary';
  if (s.includes('ungroup') || s.includes('other') || s.includes('ot ')) return 'ungrouped';
  return 'ungrouped';
};

export interface RawCapturedItem {
  name?: string;
  title?: string;
  price?: string;
  priceRange?: string;
  originalPrice?: string;
  discountLabel?: string;
  minOrder?: string;
  moq?: string;
  delivery?: string;
  guaranteedDelivery?: string;
  image?: string;
  img?: string;
  category?: string;
  subcategory?: string;
  url?: string;
}

export const toCatalogProduct = (
  raw: RawCapturedItem,
  index: number,
  overrideCategory?: string
): Product | null => {
  const rawName = (raw.name || raw.title || '').trim();
  if (!rawName || rawName.length < 4) return null;
  if (
    /^(home|products?|contact|chat now|see all|top picks|company profile|alibaba|log in|sign up|gmvchallengebadge)$/i.test(
      rawName
    ) ||
    /gmvchallengebadge|shop image with|shop promotional|icon$/i.test(rawName)
  ) {
    return null;
  }

  const name = sanitizeCompetitorText(rawName);
  const category =
    overrideCategory && overrideCategory !== 'auto'
      ? overrideCategory
      : slugifyCategory(raw.category || '');
  const rawPrice = (raw.priceRange || raw.price || 'Contact for price').trim();
  const price = /^\$\d,\d\d$/.test(rawPrice) ? `${rawPrice}0` : rawPrice;
  const rawOrig = raw.originalPrice ? raw.originalPrice.trim() : undefined;
  const originalPrice = rawOrig && /^\$\d,\d\d$/.test(rawOrig) ? `${rawOrig}0` : rawOrig;
  let discountLabel = raw.discountLabel ? raw.discountLabel.trim() : undefined;
  if (!discountLabel && originalPrice) {
    const pNum = parseFloat(price.replace(/[^0-9.]/g, ''));
    const oNum = parseFloat(originalPrice.replace(/[^0-9.]/g, ''));
    if (isFinite(pNum) && isFinite(oNum) && oNum > pNum && oNum > 0) {
      const pct = Math.round(((oNum - pNum) / oNum) * 100);
      if (pct >= 1 && pct <= 90) discountLabel = `${pct}% off`;
    }
  }
  const minOrderRaw = (raw.minOrder || raw.moq || 'Min. Order: 1 piece')
    .replace(/Guaranteed$/i, '')
    .trim();
  const minOrder = /^min\.?\s*order/i.test(minOrderRaw)
    ? minOrderRaw
    : `Min. Order: ${minOrderRaw}`;
  const delivery = (raw.guaranteedDelivery || raw.delivery || 'Guaranteed delivery available').trim();
  const image = normalizeImageUrl(raw.image || raw.img || '');

  const safeSlug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 32);

  return {
    id: `imp-${category}-${safeSlug}-${index}`,
    articleNo: `HS-IMP-${String(index + 1).padStart(3, '0')}`,
    name,
    category,
    subcategory: (raw.subcategory || category.replace(/-/g, ' ')).replace(/\b\w/g, (c) =>
      c.toUpperCase()
    ),
    shortDesc: name,
    fullDesc: `${name}. Supplied by Hisense International under ISO 13485 quality assurance protocols for hospital and clinical procurement.`,
    specifications: [
      { label: 'Category', value: category.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) },
      { label: 'Minimum Order', value: minOrder },
      { label: 'Quality Standard', value: 'ISO 13485:2016 / CE Medical' },
    ],
    features: [
      'Direct institutional supply via Hisense International',
      'Bulk hospital tender pricing available on request',
    ],
    certifications: ['ISO 13485:2016', 'CE Medical'],
    inStock: true,
    leadTime: '3-5 Business Days',
    image,
    priceRange: price,
    originalPrice,
    discountLabel,
    minOrder,
    guaranteedDelivery: delivery,
    department: category,
  };
};

export const getImportedProducts = (): Product[] => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(IMPORTED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const getMergedCatalogProducts = (): Product[] => {
  const imported = getImportedProducts();
  // When user imports a newer Alibaba catalog JSON, show that exact file;
  // otherwise serve the built-in sanitized 160-product real Alibaba catalog.
  if (imported.length > 0) return imported;
  return REAL_ALIBABA_PRODUCTS;
};

export const saveImportedProducts = (newItems: Product[], mode: 'merge' | 'replace' = 'merge'): Product[] => {
  let finalList = newItems;
  if (mode === 'merge') {
    const existing = getImportedProducts();
    const seen = new Set(existing.map((p) => p.name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 42)));
    const added = newItems.filter((p) => {
      const k = p.name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 42);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    finalList = [...existing, ...added];
  }
  window.localStorage.setItem(IMPORTED_STORAGE_KEY, JSON.stringify(finalList));
  window.dispatchEvent(new Event(CATALOG_UPDATED_EVENT));
  return finalList;
};

export const clearImportedProducts = () => {
  window.localStorage.removeItem(IMPORTED_STORAGE_KEY);
  window.dispatchEvent(new Event(CATALOG_UPDATED_EVENT));
};

// Recursively scan embedded JSON objects (from Alibaba <script> tags) for product records
const scanObjectForProducts = (node: unknown, out: RawCapturedItem[], fallbackCategory: string, depth = 0) => {
  if (!node || depth > 14 || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    for (const item of node) scanObjectForProducts(item, out, fallbackCategory, depth + 1);
    return;
  }
  const obj = node as Record<string, unknown>;
  const rawName = obj.subject || obj.productTitle || obj.title || obj.productName;
  const rawImg =
    obj.imageUrl ||
    obj.mainImage ||
    obj.productImage ||
    obj.imgUrl ||
    obj.image ||
    (Array.isArray(obj.imageList) ? obj.imageList[0] : undefined) ||
    (Array.isArray(obj.images) ? obj.images[0] : undefined);
  const rawPrice =
    obj.priceStr ||
    obj.priceText ||
    obj.promotionPrice ||
    obj.displayPrice ||
    obj.fobPrice ||
    obj.price ||
    obj.priceRange;

  if (
    typeof rawName === 'string' &&
    rawName.trim().length >= 6 &&
    typeof rawImg === 'string' &&
    /alicdn|http|\/\/.*\.?(jpg|jpeg|png|webp)/i.test(rawImg)
  ) {
    const moqVal = obj.moq || obj.minOrder || obj.minOrderQuantity || obj.moqStr;
    const catVal = obj.groupName || obj.categoryName || obj.category || fallbackCategory;
    const delivVal = obj.guaranteedDelivery || obj.deliveryText || obj.delivery;
    const origVal = obj.originalPrice || obj.originPrice;
    const discVal = obj.discountLabel || obj.discount;
    out.push({
      name: rawName.replace(/<[^>]+>/g, '').trim(),
      price: typeof rawPrice === 'string' ? rawPrice.trim() : typeof rawPrice === 'number' ? `$${rawPrice}` : 'Contact for price',
      originalPrice: typeof origVal === 'string' ? origVal.trim() : undefined,
      discountLabel: typeof discVal === 'string' ? discVal.trim() : undefined,
      minOrder: typeof moqVal === 'string' ? moqVal.trim() : typeof moqVal === 'number' ? `Min. Order: ${moqVal} piece` : 'Min. Order: 1 piece',
      delivery: typeof delivVal === 'string' ? delivVal.trim() : undefined,
      image: rawImg,
      category: typeof catVal === 'string' ? catVal : fallbackCategory,
    });
  }

  for (const val of Object.values(obj)) {
    if (val && typeof val === 'object') {
      scanObjectForProducts(val, out, fallbackCategory, depth + 1);
    }
  }
};

// Parse either JSON array/object OR saved Alibaba HTML page source (multi-layer extraction)
export const parseCapturedInput = (
  input: string,
  overrideCategory = 'auto'
): { products: Product[]; detectedCategory: string; format: 'json' | 'html' | 'unknown' } => {
  const trimmed = input.trim();
  if (!trimmed) return { products: [], detectedCategory: '', format: 'unknown' };

  // 1) Try JSON first
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    try {
      const parsed = JSON.parse(trimmed);
      const rawArray: RawCapturedItem[] = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed.products)
          ? parsed.products
          : Array.isArray(parsed.items)
            ? parsed.items
            : [];
      let detectedCat = !Array.isArray(parsed) && parsed.category ? String(parsed.category) : '';
      let candidates = rawArray;

      // Fallback deep scan for unexpected JSON schemas
      if (candidates.length === 0) {
        const deep: RawCapturedItem[] = [];
        scanObjectForProducts(parsed, deep, detectedCat);
        candidates = deep;
      }

      const products = candidates
        .map((item, idx) =>
          toCatalogProduct(
            { ...item, category: item.category || detectedCat },
            idx,
            overrideCategory
          )
        )
        .filter((x): x is Product => x !== null);
      return { products, detectedCategory: detectedCat, format: 'json' };
    } catch {
      // fall through to HTML parsing
    }
  }

  // 2) Multi-layer HTML extraction (Embedded JSON + DOM Cards + alicdn Image Walker)
  if (/<[a-z][\s\S]*>/i.test(trimmed)) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(trimmed, 'text/html');
    const titleEl = doc.querySelector('h1, .group-title, .group-name, .crumb-last, title');
    const detectedCategory = (titleEl?.textContent || '').split('-')[0].trim();

    const extracted: RawCapturedItem[] = [];
    const seen = new Set<string>();
    const pushUnique = (item: RawCapturedItem) => {
      const key = (item.name || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 42);
      if (!key || key.length < 4 || seen.has(key)) return;
      seen.add(key);
      extracted.push(item);
    };

    // Layer A: Scan <script> JSON blocks inside saved HTML
    const scripts = Array.from(doc.querySelectorAll('script'));
    for (const sc of scripts) {
      const body = sc.textContent || '';
      if (!/subject|productTitle|mainImage|productImage/i.test(body)) continue;
      const matches = body.match(/\{[\s\S]{80,}?\}/g) || [];
      for (const snippet of matches.slice(0, 200)) {
        if (!/alicdn|subject/i.test(snippet)) continue;
        // Quick regex extraction inside embedded Alibaba product JSON objects
        const subM = snippet.match(/"(?:subject|productTitle|productName)"\s*:\s*"([^"]{6,200})"/);
        const imgM = snippet.match(/"(?:imageUrl|mainImage|productImage|imgUrl|image)"\s*:\s*"((?:https?:)?\\?\/\\?\/[^"]+?\.(?:jpg|jpeg|png|webp)[^"]*)"/i);
        const prM = snippet.match(/"(?:priceStr|priceText|displayPrice|fobPrice|promotionPrice|price)"\s*:\s*"?(\$\s*[\d.,\-–]+|[\d.,]+\s*-\s*[\d.,]+)"?/i);
        const moqM = snippet.match(/"(?:moq|minOrder|minOrderQuantity|moqStr)"\s*:\s*"([^"]{2,40})"/i);
        if (subM && imgM) {
          pushUnique({
            name: subM[1].replace(/\\u0026/g, '&').replace(/<[^>]+>/g, ''),
            price: prM ? (prM[1].includes('$') ? prM[1] : `$${prM[1]}`) : 'Contact for price',
            minOrder: moqM ? moqM[1] : 'Min. Order: 1 piece',
            image: imgM[1],
            category: detectedCategory,
          });
        }
      }
      // Also try full JSON.parse when script tag is pure JSON
      if (body.trim().startsWith('{') || body.trim().startsWith('[')) {
        try {
          const deep: RawCapturedItem[] = [];
          scanObjectForProducts(JSON.parse(body), deep, detectedCategory);
          deep.forEach(pushUnique);
        } catch {
          // ignore
        }
      }
    }

    // Layer B: Standard DOM cards & product-detail links
    const cardNodes = Array.from(
      doc.querySelectorAll(
        '.product-item, .icbu-product-card, .product-card, .offer-item, .grid-item, .m-product-item, [data-content="productItem"], [data-spm*="product"], a[href*="product-detail"], a[href*="/product/"], a[href*="offer/"]'
      )
    );
    for (const node of cardNodes) {
      const container =
        node.tagName === 'A'
          ? node.closest('div[class*="card"], div[class*="item"], li, article') || node.parentElement || node
          : node;
      const img = container.querySelector('img');
      const imgUrl =
        img?.getAttribute('src') ||
        img?.getAttribute('data-src') ||
        img?.getAttribute('data-lazy-src') ||
        '';
      if (!imgUrl || /icon|logo|flag|badge|avatar|sprite/i.test(imgUrl)) continue;
      const titleNode = container.querySelector('h2, h3, h4, .title, .product-title, [class*="title"], [class*="name"], [class*="subject"]');
      const name = (titleNode?.textContent || img?.getAttribute('alt') || '').replace(/\s+/g, ' ').trim();
      if (!name || name.length < 5) continue;

      const textAll = (container.textContent || '').replace(/\s+/g, ' ');
      const prices = textAll.match(/\$\s*\d+(?:[.,]\d{1,2})?(?:\s*[-–]\s*\$?\d+(?:[.,]\d{1,2})?)?/g) || [];
      const discountMatch = textAll.match(/\d{1,2}%\s*off/i);
      const moqMatch = textAll.match(/Min\.?\s*Order:?\s*\d+\s*[a-zA-Z]+/i);
      const deliveryMatch = textAll.match(/Guaranteed\s+delivery\s+by\s+[A-Za-z]+\s+\d+/i);

      pushUnique({
        name,
        price: prices[0] ? prices[0].replace(/\s+/g, '') : 'Contact for price',
        originalPrice: prices[1] ? prices[1].replace(/\s+/g, '') : undefined,
        discountLabel: discountMatch ? discountMatch[0] : undefined,
        minOrder: moqMatch ? moqMatch[0].trim() : 'Min. Order: 1 piece',
        delivery: deliveryMatch ? deliveryMatch[0].trim() : 'Guaranteed delivery available',
        image: imgUrl,
        category: detectedCategory,
      });
    }

    // Layer C: Broad alicdn product image walker (catches custom hashed React/Tailwind cards)
    const allImgs = Array.from(doc.querySelectorAll('img'));
    for (const img of allImgs) {
      const src =
        img.getAttribute('src') ||
        img.getAttribute('data-src') ||
        img.getAttribute('data-lazy-src') ||
        '';
      if (!/alicdn\.com.*\/kf\//i.test(src) || /badge|icon|logo|verified|flag|svg/i.test(src)) continue;
      let container: HTMLElement | null = img.parentElement;
      for (let i = 0; i < 4 && container; i++) {
        if ((container.textContent || '').trim().length > 15) break;
        container = container.parentElement;
      }
      if (!container) continue;
      const textAll = (container.textContent || '').replace(/\s+/g, ' ').trim();
      const rawAlt = (img.getAttribute('alt') || '').trim();
      const nameCandidate =
        rawAlt.length >= 6
          ? rawAlt
          : (container.querySelector('a, h2, h3, [class*="title"]')?.textContent || textAll.slice(0, 90)).replace(/\s+/g, ' ').trim();
      if (!nameCandidate || nameCandidate.length < 6) continue;
      const prices = textAll.match(/\$\s*\d+(?:[.,]\d{1,2})?(?:\s*[-–]\s*\$?\d+(?:[.,]\d{1,2})?)?/g) || [];
      const discountMatch = textAll.match(/\d{1,2}%\s*off/i);
      const moqMatch = textAll.match(/Min\.?\s*Order:?\s*\d+\s*[a-zA-Z]+/i);
      const deliveryMatch = textAll.match(/Guaranteed\s+delivery\s+by\s+[A-Za-z]+\s+\d+/i);

      pushUnique({
        name: nameCandidate,
        price: prices[0] ? prices[0].replace(/\s+/g, '') : 'Contact for price',
        originalPrice: prices[1] ? prices[1].replace(/\s+/g, '') : undefined,
        discountLabel: discountMatch ? discountMatch[0] : undefined,
        minOrder: moqMatch ? moqMatch[0].trim() : 'Min. Order: 1 piece',
        delivery: deliveryMatch ? deliveryMatch[0].trim() : 'Guaranteed delivery available',
        image: src,
        category: detectedCategory,
      });
    }

    const products = extracted
      .map((item, idx) => toCatalogProduct(item, idx, overrideCategory))
      .filter((x): x is Product => x !== null);

    return { products, detectedCategory, format: 'html' };
  }

  return { products: [], detectedCategory: '', format: 'unknown' };
};

// FULL-WEBSITE Rendered Iframe Crawler (runs INSIDE user's verified Alibaba tab)
// Uses same-origin hidden <iframe> so Alibaba's OWN JS renders EVERY video card (▶),
// every lazy image, every subcategory, and every page across ALL 18 categories with ZERO CORS errors!
export const ALIBABA_FULL_SITE_SCRIPT = `(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const seenPerCat = new Set();
  const allProducts = [];
  const allVideos = [];
  const seenVideos = new Set();

  // Floating progress HUD inside Alibaba tab so user sees live counts
  const oldHud = document.getElementById('hs-crawler-hud');
  if (oldHud) oldHud.remove();
  const hud = document.createElement('div');
  hud.id = 'hs-crawler-hud';
  hud.style.cssText = 'position:fixed;bottom:16px;right:16px;z-index:2147483647;background:#111827;color:#fff;padding:14px 18px;border-radius:12px;font:600 13px/1.5 system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.35);min-width:300px;border:2px solid #ff6a00;';
  hud.innerHTML = '<div style="color:#ff8a3d;font-size:12px;letter-spacing:.04em;text-transform:uppercase;">Hisense Full-Store Capture</div><div id="hs-hud-status">Preparing 18 categories...</div><div id="hs-hud-count" style="color:#4ade80;margin-top:4px;">0 products captured</div>';
  document.body.appendChild(hud);
  const setStatus = (msg) => {
    const s = document.getElementById('hs-hud-status');
    const c = document.getElementById('hs-hud-count');
    if (s) s.textContent = msg;
    if (c) c.textContent = allProducts.length + ' products | ' + allVideos.length + ' videos';
  };

  const pushProduct = (categoryName, item) => {
    const name = (item.name || '').replace(/\\s+/g, ' ').trim();
    if (!name || name.length < 5) return false;
    if (/^(home|products?|chat now|contact supplier|messages|top picks|company profile|search in this store|gmvchallengebadge|all products)$/i.test(name)) return false;
    if (/gmvchallengebadge|shop image with|shop promotional|icon$/i.test(name)) return false;
    if (!item.price || item.price === 'Contact for price') return false;
    const catKey = (categoryName || 'ungrouped').toLowerCase().trim();
    const priceKey = (item.price || '').replace(/\\s+/g, '');
    const key = catKey + '::' + name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 48) + '::' + priceKey;
    if (seenPerCat.has(key)) return false;
    seenPerCat.add(key);

    let image = (item.image || '').replace(/\\\\\\//g, '/').replace(/\\\\u002F/gi, '/').trim();
    if (image.startsWith('//')) image = 'https:' + image;
    if (!image || /tps-\\d+-\\d+|imgextra|badge|icon|logo|flag|avatar|verified/i.test(image)) return false;

    let videoUrl = (item.videoUrl || '').replace(/\\\\\\//g, '/').replace(/\\\\u002F/gi, '/').trim();
    if (videoUrl.startsWith('//')) videoUrl = 'https:' + videoUrl;
    if (videoUrl && !seenVideos.has(videoUrl)) {
      seenVideos.add(videoUrl);
      allVideos.push({ category: categoryName || 'Ungrouped', name, videoUrl, image });
    }

    const moqClean = (item.minOrder || 'Min. Order: 1 piece').toString().replace(/Guaranteed$/i, '').trim();
    allProducts.push({
      name,
      category: categoryName || item.category || 'Ungrouped',
      price: (item.price || '').toString().trim(),
      originalPrice: (item.originalPrice || '').toString().trim(),
      discountLabel: (item.discountLabel || '').toString().trim(),
      minOrder: moqClean,
      delivery: (item.delivery || 'Guaranteed delivery available').toString().trim(),
      image,
      hasVideo: Boolean(item.hasVideo || videoUrl),
      ...(videoUrl ? { videoUrl } : {})
    });
    return true;
  };

  // Pick the REAL product photo (NEVER the 34x34 play button icon!)
  const pickRealImg = (box) => {
    const imgs = Array.from(box.querySelectorAll('img'));
    const valid = imgs
      .map((el) => ({
        el,
        src: el.currentSrc || el.getAttribute('src') || el.getAttribute('data-src') || el.getAttribute('data-lazy-src') || '',
        w: el.naturalWidth || el.width || 0
      }))
      .filter((x) => x.src && !/tps-\\d+-\\d+|imgextra|badge|icon|logo|flag|avatar|verified|\\.svg/i.test(x.src));

    const kfHit = valid.find((x) => /alicdn\\.com.*\\/kf\\//i.test(x.src));
    if (kfHit) return { src: kfHit.src, alt: kfHit.el.getAttribute('alt') || '' };

    valid.sort((a, b) => b.w - a.w);
    if (valid[0]) return { src: valid[0].src, alt: valid[0].el.getAttribute('alt') || '' };

    const vid = box.querySelector('video');
    if (vid && vid.getAttribute('poster') && !/tps-\\d+-\\d+/i.test(vid.getAttribute('poster'))) {
      return { src: vid.getAttribute('poster'), alt: '' };
    }

    const bgNodes = Array.from(box.querySelectorAll('[style*="background-image"], [data-bg]'));
    for (const bgNode of bgNodes) {
      const s = (bgNode.getAttribute('style') || '') + ' ' + (bgNode.getAttribute('data-bg') || '');
      const m = s.match(/((?:https?:)?\\/\\/[^"')\\s]*alicdn\\.com[^"')\\s]*\\/kf\\/[^"')\\s]+)/i) || s.match(/((?:https?:)?\\/\\/[^"')\\s]+(?:jpg|jpeg|png|webp)[^"')\\s]*)/i);
      if (m && !/tps-\\d+-\\d+|imgextra|badge|icon/i.test(m[1])) {
        return { src: m[1], alt: '' };
      }
    }
    return { src: '', alt: '' };
  };

  const extractCardFields = (box) => {
    const text = (box.innerText || box.textContent || '').replace(/\\s+/g, ' ').trim();
    if (!text.includes('$') || text.length > 1000) return null;

    const picked = pickRealImg(box);
    const imgUrl = picked.src;
    if (!imgUrl) return null;

    const vid = box.querySelector('video');
    const hasVideo = Boolean(
      vid ||
      box.querySelector('img[src*="tps-34-34"], [class*="video"], [class*="play"], .icbu-video-player, [aria-label*="play" i]')
    );
    const videoUrl = vid ? (vid.getAttribute('src') || vid.getAttribute('data-video') || '') : '';

    const titleEl = box.querySelector('h2, h3, h4, .title, .product-title, [class*="title"], [class*="subject"]');
    let nameCandidate = (titleEl && (titleEl.textContent || '').trim()) || picked.alt.trim() || '';
    if (nameCandidate.length < 5) {
      const aEl = box.querySelector('a');
      nameCandidate = (aEl && (aEl.textContent || '').trim()) || text.split('$')[0].trim();
    }
    if (!nameCandidate || nameCandidate.length < 5) return null;

    const prices = text.match(/\\$\\s*\\d{1,3}(?:,\\d{3})*(?:\\.\\d{1,2})?(?:\\s*[-–]\\s*\\$?\\d{1,3}(?:,\\d{3})*(?:\\.\\d{1,2})?)?/g) || [];
    if (!prices[0]) return null;
    const disc = text.match(/\\d{1,2}%\\s*off/i);
    const moq = text.match(/Min\\.?\\s*Order:?\\s*\\d+\\s*[a-zA-Z]+/i);
    const deliv = text.match(/Guaranteed\\s+delivery\\s+by\\s+[A-Za-z]+\\s+\\d+/i);

    return {
      name: nameCandidate,
      image: imgUrl,
      videoUrl,
      hasVideo,
      price: prices[0].replace(/\\s+/g, ''),
      originalPrice: prices[1] ? prices[1].replace(/\\s+/g, '') : '',
      discountLabel: disc ? disc[0] : '',
      minOrder: moq ? moq[0] : 'Min. Order: 1 piece',
      delivery: deliv ? deliv[0] : 'Guaranteed delivery available'
    };
  };

  const extractDoc = (doc, rawHtml, categoryName) => {
    let added = 0;

    // 1) Rendered card containers (catches ALL normal + video ▶ cards with real /kf/ photos!)
    const cards = doc.querySelectorAll('.component-product-list .product-item, [class*="gallery-offer"], [class*="offer-item"], [class*="product-card"], [class*="product-item"]');
    cards.forEach((card) => {
      const item = extractCardFields(card);
      if (item && pushProduct(categoryName, item)) added++;
    });

    // 2) Walk every <img>, <video>, and product link to catch hashed Tailwind/React cards
    doc.querySelectorAll('img, video[poster], a[href*="product-detail"]').forEach((node) => {
      let box = node.parentElement;
      for (let i = 0; i < 6 && box; i++) {
        const txt = (box.textContent || '').replace(/\\s+/g, ' ').trim();
        if (txt.includes('$') && txt.length >= 20 && txt.length < 750) break;
        box = box.parentElement;
      }
      if (!box) return;
      const item = extractCardFields(box);
      if (item && pushProduct(categoryName, item)) added++;
    });

    // 3) Unconditional SSR JSON fallback scan
    if (rawHtml) {
      const normalized = rawHtml.replace(/\\\\"/g, '"').replace(/\\\\\\//g, '/').replace(/\\\\u002F/gi, '/');
      const re = /"((?:subject|productTitle|title))"\\s*:\\s*"([^"]{8,180})"/g;
      let m;
      while ((m = re.exec(normalized)) !== null) {
        const win = normalized.slice(Math.max(0, m.index - 250), m.index + 1400);
        const imgM = win.match(/"(?:imageUrl|picUrl|mainImage|poster|videoPoster|thumbnail|image)"\\s*:\\s*"((?:https?:)?\\/\\/[^"]+)"/i) || win.match(/((?:https?:)?\\/\\/[a-z0-9.\\-]*alicdn\\.com\\/kf\\/[A-Za-z0-9_\\-./]+\\.(?:jpg|jpeg|png|webp))/i);
        const prM = win.match(/"(?:priceStr|priceText|displayPrice|fobPrice|price)"\\s*:\\s*"([^"]{1,35})"/i);
        const moqM = win.match(/"(?:moq|minOrder|minOrderQuantity|moqStr)"\\s*:\\s*"([^"]{1,40})"/i);
        const vidM = win.match(/"(?:videoUrl|videoPath|mp4Url)"\\s*:\\s*"((?:https?:)?\\/\\/[^"]+\\.mp4[^"]*)"/i);
        if (imgM && prM && !/tps-\\d+-\\d+|imgextra/i.test(imgM[1])) {
          if (pushProduct(categoryName, {
            name: m[2].replace(/<[^>]+>/g, '').replace(/\\\\u0026/g, '&'),
            image: imgM[1],
            videoUrl: vidM ? vidM[1] : '',
            hasVideo: Boolean(vidM),
            price: prM[1],
            minOrder: moqM ? moqM[1] : 'Min. Order: 1 piece'
          })) added++;
        }
      }
    }

    return added;
  };

  // Collect REAL sidebar categories only (skip "06", "08", "View Collection", "All products")
  const catMap = new Map();
  document.querySelectorAll('a[href*="productgrouplist-"]').forEach((a) => {
    try {
      const label = (a.textContent || '').replace(/\\s+/g, ' ').trim();
      if (!label || label.length < 3 || label.length > 50) return;
      if (/^\\d+$|view collection|all products|see all|view more|learn more|shop now/i.test(label)) return;
      const u = new URL(a.href, location.origin);
      u.protocol = location.protocol;
      u.host = location.host;
      u.search = '';
      u.hash = '';
      const href = u.toString();
      if (!catMap.has(href)) catMap.set(href, label);
    } catch (e) {}
  });
  const cats = Array.from(catMap.entries());
  console.log('%c[Hisense Iframe Crawler] Found ' + cats.length + ' clean categories!', 'color:#ff6a00;font-weight:bold;font-size:14px');

  // Create reusable hidden same-origin iframe so Alibaba's OWN JS renders video cards!
  const frame = document.createElement('iframe');
  frame.style.cssText = 'position:fixed;top:-9999px;left:-9999px;width:1280px;height:1400px;opacity:0;pointer-events:none;';
  document.body.appendChild(frame);

  const loadInIframe = (url) => new Promise((resolve) => {
    let done = false;
    const finish = (ok) => { if (!done) { done = true; resolve(ok); } };
    const timer = setTimeout(() => finish(false), 14000);
    frame.onload = () => { clearTimeout(timer); finish(true); };
    frame.onerror = () => { clearTimeout(timer); finish(false); };
    frame.src = url;
  });

  const scrollAndExtractIframe = async (label) => {
    const win = frame.contentWindow;
    const doc = frame.contentDocument;
    if (!win || !doc || !doc.body) return { found: 0, doc: null };

    // Wait for JS-rendered product cards & video thumbnails to hydrate
    for (let t = 0; t < 18; t++) {
      const kfImgs = doc.querySelectorAll('img[src*="/kf/"], img[data-src*="/kf/"]').length;
      if ((doc.body.innerText || '').includes('$') && kfImgs >= 1) break;
      await sleep(350);
    }
    await sleep(1100);

    // Check CAPTCHA
    if (/bxpunish|captcha|verify/i.test((doc.title || '') + ' ' + (doc.body.innerText || '').slice(0, 300))) {
      return { found: -1, doc: null };
    }

    // Scroll to trigger ALL lazy-loaded images & video posters
    const maxH = Math.max(doc.body.scrollHeight || 2200, 2000);
    for (let y = 0; y <= maxH; y += 500) {
      win.scrollTo(0, y);
      await sleep(200);
    }
    win.scrollTo(0, 0);
    await sleep(500);

    const found = extractDoc(doc, doc.documentElement.innerHTML, label);
    return { found, doc };
  };

  for (let i = 0; i < cats.length; i++) {
    const [baseUrl, label] = cats[i];
    setStatus('[' + (i + 1) + '/' + cats.length + '] Rendering ' + label + '...');

    let page = 1;
    const visitedPages = new Set();
    let nextUrl = baseUrl;

    while (nextUrl && page <= 10 && !visitedPages.has(nextUrl)) {
      visitedPages.add(nextUrl);
      const ok = await loadInIframe(nextUrl);
      nextUrl = '';
      if (!ok) {
        try {
          const r = await fetch(baseUrl, { credentials: 'include' });
          if (r.ok) {
            const html = await r.text();
            const d = new DOMParser().parseFromString(html, 'text/html');
            extractDoc(d, html, label);
          }
        } catch (e) {}
        break;
      }

      const res = await scrollAndExtractIframe(label);
      if (res.found === -1) {
        setStatus('CAPTCHA hit on ' + label + '! Downloading collected items...');
        i = cats.length;
        break;
      }
      console.log('[' + (i + 1) + '/' + cats.length + '] ' + label + ' (p' + page + '): +' + res.found + ' (Total: ' + allProducts.length + ')');
      setStatus('[' + (i + 1) + '/' + cats.length + '] ' + label + ' p' + page + ': +' + res.found);

      // Find next page URL OR click rendered Next button
      if (res.doc) {
        const nextEl = Array.from(res.doc.querySelectorAll('a, button, li')).find((el) => {
          const cls = (el.className || '').toString();
          const txt = (el.textContent || '').trim();
          const aria = (el.getAttribute('aria-label') || '').trim();
          const disabled = /disabled/i.test(cls) || el.hasAttribute('disabled') || el.getAttribute('aria-disabled') === 'true';
          return !disabled && (/^next$|^>$|^»$/i.test(txt) || /next/i.test(aria) || /pagination-next|ui-pagination-next|next-btn/i.test(cls));
        });
        const href = nextEl && nextEl.getAttribute && nextEl.getAttribute('href');
        if (href && !/^javascript:/i.test(href)) {
          try {
            const pu = new URL(href, baseUrl);
            pu.protocol = location.protocol;
            pu.host = location.host;
            nextUrl = pu.toString();
          } catch (e) {}
        } else if (nextEl && res.found > 0) {
          nextEl.click();
          page++;
          await sleep(2200);
          const p2 = await scrollAndExtractIframe(label);
          if (p2.found > 0) {
            console.log('[' + (i + 1) + '/' + cats.length + '] ' + label + ' (p' + page + '): +' + p2.found + ' (Total: ' + allProducts.length + ')');
          }
          break;
        }
        // Fallback: try Alibaba standard productgrouplist-ID-2 path if page 1 had 12+ items
        if (!nextUrl && page === 1 && res.found >= 12) {
          const alt = baseUrl.replace(/(productgrouplist-\\d+)(\\/)/i, '$1-2$2');
          if (alt !== baseUrl && !visitedPages.has(alt)) nextUrl = alt;
        }
      }
      page++;
      await sleep(350);
    }
    await sleep(350);
  }

  frame.remove();
  setStatus('DONE! Downloaded JSON with ' + allProducts.length + ' exact products!');

  const payload = JSON.stringify({
    category: 'FULL-STORE-RENDERED',
    source: location.origin,
    exportedAt: new Date().toISOString(),
    count: allProducts.length,
    videoCount: allVideos.length,
    categoriesScanned: cats.length,
    videos: allVideos,
    products: allProducts
  }, null, 2);

  try { await navigator.clipboard.writeText(payload); } catch (e) {}
  const blob = new Blob([payload], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'hisense-EXACT-ALL-alibaba-catalog.json';
  a.click();
  console.log('%cDONE! Total ' + allProducts.length + ' EXACT products (ZERO play icons, ALL real thumbnails!) downloaded!', 'color:#16a34a;font-weight:bold;font-size:15px');
  setTimeout(() => hud.remove(), 12000);
})();`;

// Single-page fast extractor (current open category page only)
export const ALIBABA_EXTRACTOR_SCRIPT = `(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 8; i++) {
    window.scrollTo(0, (document.body.scrollHeight / 8) * i);
    await sleep(300);
  }
  window.scrollTo(0, 0);
  await sleep(250);

  const h1 = document.querySelector('h1, .group-name, .crumb-last, .selected');
  const category = (h1 ? h1.innerText : document.title.split('-')[0] || '').trim();
  const seen = new Set();
  const products = [];

  const push = (item) => {
    const name = (item.name || '').replace(/\\s+/g, ' ').trim();
    if (!name || name.length < 5) return;
    const key = name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 42);
    if (seen.has(key)) return;
    seen.add(key);
    let image = item.image || '';
    if (image.startsWith('//')) image = 'https:' + image;
    products.push({ ...item, name, category, image });
  };

  document.querySelectorAll('img').forEach((img) => {
    const src = img.currentSrc || img.src || img.dataset.src || '';
    if (!/alicdn\\.com.*\\/kf\\//i.test(src) || /badge|icon|logo|flag/i.test(src)) return;
    let box = img.parentElement;
    for (let i = 0; i < 5 && box; i++) {
      if ((box.innerText || '').trim().length > 20) break;
      box = box.parentElement;
    }
    if (!box) return;
    const text = (box.innerText || '').replace(/\\s+/g, ' ').trim();
    const titleEl = box.querySelector('h2, h3, .title, .product-title, [class*="title"]');
    const name = (titleEl ? titleEl.innerText : img.alt || text.slice(0, 90)).trim();
    const prices = text.match(/\\$\\s*\\d+(?:[.,]\\d{1,2})?(?:\\s*[-–]\\s*\\$?\\d+(?:[.,]\\d{1,2})?)?/g) || [];
    const disc = text.match(/\\d{1,2}%\\s*off/i);
    const moq = text.match(/Min\\.?\\s*Order:?\\s*\\d+\\s*[a-zA-Z]+/i);
    const deliv = text.match(/Guaranteed\\s+delivery\\s+by\\s+[A-Za-z]+\\s+\\d+/i);
    push({
      name,
      price: prices[0] ? prices[0].replace(/\\s+/g, '') : 'Contact for price',
      originalPrice: prices[1] ? prices[1].replace(/\\s+/g, '') : '',
      discountLabel: disc ? disc[0] : '',
      minOrder: moq ? moq[0] : 'Min. Order: 1 piece',
      delivery: deliv ? deliv[0] : 'Guaranteed delivery available',
      image: src
    });
  });

  const payload = JSON.stringify({ category, url: location.href, count: products.length, products }, null, 2);
  try { await navigator.clipboard.writeText(payload); } catch (e) {}
  const blob = new Blob([payload], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = (category || 'category').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 32) + '.json';
  a.click();
  console.log('%cCaptured ' + products.length + ' products from: ' + category, 'color:#16a34a;font-weight:bold;font-size:14px');
})();`;
