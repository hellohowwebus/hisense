import { Product } from '../types';
import { VIDEO_CATALOG_PRODUCTS } from './mockData';

export const ALL_CATALOG_PRODUCTS: Product[] = VIDEO_CATALOG_PRODUCTS;

export const getProductPriceMeta = (
  product: Product
): { price: string; originalPrice?: string; discountLabel?: string; moq: string; delivery: string } => {
  return {
    price: product.priceRange || '$25',
    originalPrice: product.originalPrice,
    discountLabel: product.discountLabel,
    moq: product.minOrder || 'Min. Order: 1 piece',
    delivery: product.guaranteedDelivery || 'Guaranteed delivery by Jan 18',
  };
};

export const productMatchesCategory = (product: Product, categoryId: string): boolean => {
  if (!categoryId || categoryId === 'all') return true;
  if (product.category === categoryId) return true;
  if (product.department === categoryId) return true;
  if (product.extraCategories && product.extraCategories.includes(categoryId)) return true;
  return false;
};

export interface SidebarCategory {
  id: string;
  label: string;
  image: string;
  hasChevron?: boolean;
}

export const SIDEBAR_CATEGORIES: SidebarCategory[] = [
  { id: 'ivf-iui-icsi', label: 'IVF IUI ICSI Solution', image: '/assets/exact/mob_gynecology.jpg' },
  { id: 'gastroenterology', label: 'Gastroenterology', image: '/assets/exact/prod_bs_band_ligator.jpg' },
  { id: 'gynecology', label: 'Gynaecology', image: '/assets/exact/dept_gynecology.jpg', hasChevron: true },
  { id: 'urology', label: 'Urology', image: '/assets/exact/dept_urology.jpg' },
  { id: 'anesthesiology', label: 'Anesthesiology', image: '/assets/exact/dept_anesthesiology.jpg' },
  { id: 'general-surgery', label: 'General Surgery', image: '/assets/exact/dept_general_surgery.jpg', hasChevron: true },
  { id: 'dermatology', label: 'Dermatology', image: '/assets/exact/prod_bs_cryogun.jpg' },
  { id: 'ent', label: 'ENT', image: '/assets/exact/dept_others.jpg' },
  { id: 'laparoscopy', label: 'Laparoscopy', image: '/assets/exact/prod_bs_myoma.jpg' },
  { id: 'cardiology', label: 'Cardiology', image: '/assets/exact/dept_cardiology.jpg' },
  { id: 'neurology', label: 'Neurology', image: '/assets/exact/dept_neurology.jpg' },
  { id: 'surgical-diathermy', label: 'Surgical Diathermy', image: '/assets/exact/prod_bs_smoke_pencil.jpg' },
  { id: 'basic-products', label: 'Basic Surgical Products', image: '/assets/exact/prod_gen_infusor.jpg' },
  { id: 'orthopedics', label: 'Orthopaedic', image: '/assets/exact/dept_orthopedics.jpg' },
  { id: 'veterinary', label: 'Veterinary', image: '/assets/exact/prod_gen_suction.jpg' },
  { id: 'ungrouped', label: 'Ungrouped', image: '/assets/exact/dept_ot_equipment.jpg' },
];

export interface DepartmentConfig {
  id: string;
  anchorId: string;
  title: string;
  bannerTitle: string;
  catalogFilterId: string;
  iconKey:
    | 'gynecology'
    | 'urology'
    | 'surgery'
    | 'cardiology'
    | 'anesthesiology'
    | 'neurology'
    | 'orthopedics'
    | 'ot'
    | 'others';
  thumbnail: string;
  bannerBgGradient: string;
  titleColorClass: string;
  borderAccentClass: string;
  rightClinicPhoto: string;
  circleImage?: string;
  productIds: string[];
  showDeliveryLine?: boolean;
}

export const CLINICAL_DEPARTMENTS: DepartmentConfig[] = [
  {
    id: 'gynecology',
    anchorId: 'dept-gynecology',
    title: 'Gynecology',
    bannerTitle: 'GYNAECOLOGY',
    catalogFilterId: 'gynecology',
    iconKey: 'gynecology',
    thumbnail: '/assets/exact/dept_gynecology.jpg',
    bannerBgGradient: 'from-white via-[#fff5f8] to-[#ffdde8]',
    titleColorClass: 'text-[#d92662]',
    borderAccentClass: 'border-rose-200 hover:border-rose-400',
    rightClinicPhoto: '/assets/exact/banner_gynecology.jpg',
    circleImage: '/assets/exact/prod_gyn_lifedop.jpg',
    productIds: ['hs-gyn-01'],
    showDeliveryLine: false,
  },
  {
    id: 'urology',
    anchorId: 'dept-urology',
    title: 'Urology',
    bannerTitle: 'UROLOGY',
    catalogFilterId: 'urology',
    iconKey: 'urology',
    thumbnail: '/assets/exact/dept_urology.jpg',
    bannerBgGradient: 'from-white via-[#eff6ff] to-[#dbeafe]',
    titleColorClass: 'text-[#1d4ed8]',
    borderAccentClass: 'border-blue-200 hover:border-blue-400',
    rightClinicPhoto: '/assets/exact/banner_urology.jpg',
    circleImage: '/assets/exact/dept_urology.jpg',
    // Matches screenshot 06: Urology banner displays standalone on homepage; clicking opens all Urology products
    productIds: [],
    showDeliveryLine: true,
  },
  {
    id: 'general-surgery',
    anchorId: 'dept-general-surgery',
    title: 'General Surgery',
    bannerTitle: 'GENERAL SURGERY',
    catalogFilterId: 'general-surgery',
    iconKey: 'surgery',
    thumbnail: '/assets/exact/dept_general_surgery.jpg',
    bannerBgGradient: 'from-white via-[#ecfdf5] to-[#ccfbf1]',
    titleColorClass: 'text-[#0f766e]',
    borderAccentClass: 'border-teal-200 hover:border-teal-400',
    rightClinicPhoto: '/assets/exact/banner_general_surgery.jpg',
    circleImage: '/assets/exact/dept_general_surgery.jpg',
    productIds: ['hs-gen-01', 'hs-gen-02', 'hs-gen-03', 'hs-gen-04', 'hs-gen-05'],
    showDeliveryLine: true,
  },
  {
    id: 'cardiology',
    anchorId: 'dept-cardiology',
    title: 'Cardiology',
    bannerTitle: 'CARDIOLOGY',
    catalogFilterId: 'cardiology',
    iconKey: 'cardiology',
    thumbnail: '/assets/exact/dept_cardiology.jpg',
    bannerBgGradient: 'from-white via-[#fff1f2] to-[#e0f2fe]',
    titleColorClass: 'text-[#be123c]',
    borderAccentClass: 'border-rose-200 hover:border-rose-400',
    rightClinicPhoto: '/assets/exact/banner_cardiology.jpg',
    circleImage: '/assets/exact/prod_crd_ptca_y.jpg',
    productIds: ['hs-crd-01', 'hs-crd-02', 'hs-crd-03', 'hs-crd-04', 'hs-crd-05'],
    showDeliveryLine: true,
  },
  {
    id: 'anesthesiology',
    anchorId: 'dept-anesthesiology',
    title: 'Anesthesiology',
    bannerTitle: 'ANESTHESIOLOGY',
    catalogFilterId: 'anesthesiology',
    iconKey: 'anesthesiology',
    thumbnail: '/assets/exact/dept_anesthesiology.jpg',
    bannerBgGradient: 'from-white via-[#ecfeff] to-[#bae6fd]',
    titleColorClass: 'text-[#0369a1]',
    borderAccentClass: 'border-sky-200 hover:border-sky-400',
    rightClinicPhoto: '/assets/exact/banner_anesthesiology.jpg',
    circleImage: '/assets/exact/dept_anesthesiology.jpg',
    productIds: ['hs-ans-01', 'hs-ans-02', 'hs-ans-03', 'hs-ans-04', 'hs-ans-05', 'hs-ans-06'],
    showDeliveryLine: true,
  },
  {
    id: 'neurology',
    anchorId: 'dept-neurology',
    title: 'Neurology',
    bannerTitle: 'NEUROLOGY',
    catalogFilterId: 'neurology',
    iconKey: 'neurology',
    thumbnail: '/assets/exact/dept_neurology.jpg',
    bannerBgGradient: 'from-white via-[#f5f3ff] to-[#e9d5ff]',
    titleColorClass: 'text-[#6d28d9]',
    borderAccentClass: 'border-purple-200 hover:border-purple-400',
    rightClinicPhoto: '/assets/exact/banner_neurology.jpg',
    circleImage: '/assets/exact/dept_neurology.jpg',
    productIds: ['hs-neu-01', 'hs-neu-02', 'hs-neu-03', 'hs-neu-04', 'hs-neu-05'],
    showDeliveryLine: false,
  },
  {
    id: 'orthopedics',
    anchorId: 'dept-orthopedics',
    title: 'Orthopedics',
    bannerTitle: 'ORTHOPAEDIC',
    catalogFilterId: 'orthopedics',
    iconKey: 'orthopedics',
    thumbnail: '/assets/exact/dept_orthopedics.jpg',
    bannerBgGradient: 'from-white via-[#f0fdf4] to-[#bbf7d0]',
    titleColorClass: 'text-[#15803d]',
    borderAccentClass: 'border-green-200 hover:border-green-500',
    rightClinicPhoto: '/assets/exact/banner_orthopedics.jpg',
    circleImage: '/assets/exact/prod_ort_charnley.jpg',
    productIds: ['hs-ort-01', 'hs-ort-02', 'hs-ort-03', 'hs-ort-04', 'hs-ort-05'],
    showDeliveryLine: true,
  },
  {
    id: 'ot-equipment',
    anchorId: 'dept-ot-equipment',
    title: 'OT Equipments',
    bannerTitle: 'OT EQUIPMENT',
    catalogFilterId: 'ot-equipment',
    iconKey: 'ot',
    thumbnail: '/assets/exact/dept_ot_equipment.jpg',
    bannerBgGradient: 'from-white via-[#eff6ff] to-[#bfdbfe]',
    titleColorClass: 'text-[#1e3a8a]',
    borderAccentClass: 'border-blue-200 hover:border-blue-500',
    rightClinicPhoto: '/assets/exact/banner_ot_equipment.jpg',
    circleImage: '/assets/exact/dept_ot_equipment.jpg',
    // Matches screenshot 12: OT Equipment banner displays standalone on homepage; clicking opens OT Equipment category
    productIds: [],
    showDeliveryLine: true,
  },
  {
    id: 'others',
    anchorId: 'dept-others',
    title: 'Other Departments',
    bannerTitle: 'OTHERS',
    catalogFilterId: 'others',
    iconKey: 'others',
    thumbnail: '/assets/exact/dept_others.jpg',
    bannerBgGradient: 'from-white via-[#f8fafc] to-[#cbd5e1]',
    titleColorClass: 'text-[#1e293b]',
    borderAccentClass: 'border-slate-200 hover:border-cyan-500',
    rightClinicPhoto: '/assets/exact/banner_others.jpg',
    circleImage: '/assets/exact/prod_oth_gel_headrest.jpg',
    productIds: ['hs-crd-03', 'hs-oth-02'],
    showDeliveryLine: true,
  },
];

export const BEST_SELLER_IDS: string[] = [
  'hs-bs-01',
  'hs-bs-04',
  'hs-bs-05',
  'hs-ort-06',
  'hs-bs-06',
  'hs-bs-03',
  'hs-bs-02',
  'hs-bs-07',
];

export interface SpecialtyDirectoryItem {
  id: string;
  title: string;
  filterId: string;
  image: string;
  itemsList: string;
}

export const SPECIALTY_DIRECTORY: SpecialtyDirectoryItem[] = [
  {
    id: 'dir-cardiology',
    title: 'Cardiology',
    filterId: 'cardiology',
    image: '/assets/exact/mob_cardiology.jpg',
    itemsList:
      'Guide Wire, ECG Gel Electrodes, Cordis Femoral Sheath, Luxtec Headlight System, Aortic Punch, Suture Organizer, Vein Striper, Ecg Paper Roll, Vascular Doppler, Ecg Machine Battery, IV Line Organizer, Micro Vascular Set, Embolectomy Catheter, Introducer Sheath, Guiding Catheter, Balloon Vascular Catheter, Coronary Control Syringe, Angioplasty Balloon Inflation Device, Tissue Stabilizer',
  },
  {
    id: 'dir-orthopaedics',
    title: 'Orthopaedics',
    filterId: 'orthopedics',
    image: '/assets/exact/mob_orthopaedics.jpg',
    itemsList:
      'Tourniquet Machine, Tourniquet Cuff, Arthroscopy Shaver System, Arthroscopy Shaver Blade (Smith& Nephew), Orthopedic Wound Protector, Orthoscopy Sheath & Obturator, Arthroscopy Irrigation Pump, Arthroscopy Trocar, Bone Drill Machine, Skin Grafting Knife, Bone Cement, Gigli Saw Wire, Pulse Lavage Set, Bone Cement Injector Gun, Charley Hip Retractor, Arthroscopy Full Set',
  },
  {
    id: 'dir-anesthesiology',
    title: 'Anesthesiology',
    filterId: 'anesthesiology',
    image: '/assets/exact/mob_anesthesiology.jpg',
    itemsList:
      'C-pap, Bi-pap, Face Mask, PNS Nerve Stimulator, Nerve Stimulator With Locator, Bain Circuit, Bougie, Nerve Stimulator Needle, B Braun Echogenic Needle, Laryngoscope, Video Laryngoscope, Rigid Bronchoscope, Ventilator Circuit, I Gel Supraglottic Airway, Airway Set, Mapleson C Circuit, Epidural Catheter Kit, Infusion Pump, Rebreathing Bag, Resuscitator Ambu Bag, Portable Anesthesia Machine, Test Lung, Chloroform Below, HME Filter',
  },
  {
    id: 'dir-general-surgery',
    title: 'General Surgery',
    filterId: 'general-surgery',
    image: '/assets/exact/mob_general_surgery.jpg',
    itemsList:
      'Laparoscopic Hand Instruments, Trocar, Veress Needle, Clip Applier, Suction Irrigation Set, Harmonic Scalpel, Surgical Stapler, Mesh for Hernia, Electrosurgical Unit, Bipolar Forceps, Monopolar Handle, Smoke Evacuator.',
  },
  {
    id: 'dir-urology',
    title: 'Urology',
    filterId: 'urology',
    image: '/assets/exact/mob_urology.jpg',
    itemsList:
      'Resectoscope Set, Cystoscope, Ureteroscope, Nephroscope, Lithotripsy System, DJ Stent, Foley Catheter, Turp Loop, Stone Retrieval Basket, Ureteral Access Sheath, Bladder Evacuator, Percutaneous Nephrostomy Kit.',
  },
  {
    id: 'dir-gynecology',
    title: 'Gynecology',
    filterId: 'gynecology',
    image: '/assets/exact/mob_gynecology.jpg',
    itemsList:
      'Hysteroscope, Colposcope, Speculum, Tenaculum Forceps, Uterine Sound, Dilator Set, MVA Kit, Thermal Ablation System, LEEP Electrodes, Fetal Monitor, Doppler Fetal Heart Rate, Vacuum Extractor.',
  },
  {
    id: 'dir-radiology',
    title: 'Radiology',
    filterId: 'ot-equipment',
    image: '/assets/exact/mob_radiology.jpg',
    itemsList:
      'Digital X-Ray System, C-Arm Machine, Ultrasound Scanner, Lead Apron, Thyroid Shield, X-Ray Film, Contrast Media, Lead Glass, MRI Compatible Stretcher, CT Scan Injector, Radiology Workstation.',
  },
  {
    id: 'dir-icu',
    title: 'ICU & Critical Care',
    filterId: 'anesthesiology',
    image: '/assets/exact/mob_icu.jpg',
    itemsList:
      'Multi-Para Patient Monitor, Syringe Pump, Infusion Pump, Defibrillator, ABG Machine, Pulse Oximeter, Oxygen Concentrator, Medical Ventilator, Suction Machine, Crash Cart, ICU Bed (Electric).',
  },
  {
    id: 'dir-lab',
    title: 'Laboratory Systems',
    filterId: 'others',
    image: '/assets/exact/mob_lab.jpg',
    itemsList:
      'Hematology Analyzer, Biochemistry Analyzer, Centrifuge, Microscope, Incubator, Autoclave, Pipette Set, Reagents, Blood Collection Tubes, Urine Analyzer, Electrolyte Analyzer.',
  },
];

export const CERTIFICATIONS_DATA = [
  {
    code: 'ISO 13485',
    issuer: 'Medical Quality Management Systems',
    certNo: 'HIS-QMS-13485-2026',
    scope: 'Design, Manufacturing & Export of Clinical, Endourology, Cardiology & Surgical Instruments',
    stampLabel: 'ISO 13485 CERTIFIED',
    image: '',
  },
  {
    code: 'FDA Approved',
    issuer: 'DRAP & Global Regulatory Clearance',
    certNo: 'DRAP-FDA-0492-LHR',
    scope: 'Class I & Class II Medical Devices Approved for Institutional Hospital Supply',
    stampLabel: 'FDA & DRAP CLEARED',
    image: '/assets/exact/cert_fda.jpg',
  },
  {
    code: 'CE Mark',
    issuer: 'European Medical Conformity',
    certNo: 'CE-HIS-0123-MD',
    scope: 'Compliant with EU Medical Device Directive 93/42/EEC & MDR Safety Standards',
    stampLabel: 'CE MARK 0123',
    image: '/assets/exact/cert_ce.jpg',
  },
];

export const EXHIBITION_GALLERY = [
  {
    title: 'Hisense International Pavilion',
    location: 'Global MedTech & Clinical Expo',
    image: '/assets/exact/expo_1.jpg',
  },
  {
    title: 'Women Health & Maternal Innovations',
    location: 'Clinical OB/GYN Exhibition',
    image: '/assets/exact/expo_2.jpg',
  },
  {
    title: 'Surgical & Diagnostic Equipment Display',
    location: 'Hospital Infrastructure Forum',
    image: '/assets/exact/expo_3.jpg',
  },
  {
    title: 'International Buyer Delegations',
    location: 'Global Healthcare Summit',
    image: '/assets/exact/expo_4.jpg',
  },
  {
    title: 'Conference Showcase Backdrop',
    location: 'Annual Clinical Expo',
    image: '/assets/exact/expo_5.jpg',
  },
  {
    title: 'Clinical Leadership & Guest Highlights',
    location: 'Global Partner Reception',
    image: '/assets/exact/expo_6.jpg',
  },
];
