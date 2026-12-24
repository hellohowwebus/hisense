export type ContraceptiveMethodKey =
  | 'all'
  | 'pills'
  | 'emergency'
  | 'iuds'
  | 'implants'
  | 'injections'
  | 'care';

export interface ContraceptiveProduct {
  id: string;
  name: string;
  brand: string;
  composition: string;
  packSize: string;
  methodKey: Exclude<ContraceptiveMethodKey, 'all'>;
  methodLabel: string;
  image: string;
  description: string;
  articleNo: string;
}

export interface ContraceptiveMethodTile {
  id: string;
  label: string;
  iconKey:
    | 'pill'
    | 'iud'
    | 'implant'
    | 'shot'
    | 'patch'
    | 'condom'
    | 'spermicide'
    | 'cap';
  filterKey: ContraceptiveMethodKey;
}

export const CONTRACEPTIVE_METHODS: ContraceptiveMethodTile[] = [
  { id: 'pill', label: 'Progestogen Only Pill', iconKey: 'pill', filterKey: 'pills' },
  { id: 'iud', label: 'IUDs', iconKey: 'iud', filterKey: 'iuds' },
  { id: 'implant', label: 'Implant', iconKey: 'implant', filterKey: 'implants' },
  { id: 'shot', label: 'Birth Control Shot', iconKey: 'shot', filterKey: 'injections' },
  { id: 'patch', label: 'Patch', iconKey: 'patch', filterKey: 'pills' },
  { id: 'condom', label: 'Condom', iconKey: 'condom', filterKey: 'emergency' },
  { id: 'spermicide', label: 'Spermicide', iconKey: 'spermicide', filterKey: 'emergency' },
  { id: 'cap', label: 'Cervical Cap', iconKey: 'cap', filterKey: 'care' },
];

export const CONTRACEPTIVE_SPECIALIZATIONS = [
  { value: 85, label: 'Intrauterine Contraception' },
  { value: 68, label: 'Hormonal Methods' },
  { value: 79, label: 'Barrier Methods' },
];

export const CONTRACEPTIVE_STATS = [
  { value: '10%', label: 'Female Mistake Pregnancy Ratio' },
  { value: '35%', label: 'Female Rate of Contraceptive' },
  { value: '30%', label: 'Ratio of Abortions in Women' },
  { value: '27', label: 'Years of Experience' },
  { value: '220M', label: 'Pakistan Population' },
  { value: '6', label: 'Branches in the Country' },
];

export const CONTRACEPTIVE_FILTER_TABS: { key: ContraceptiveMethodKey; label: string }[] = [
  { key: 'all', label: 'All Products' },
  { key: 'pills', label: 'Oral Pills' },
  { key: 'emergency', label: 'Emergency Pills' },
  { key: 'iuds', label: 'IUDs' },
  { key: 'implants', label: 'Implants' },
  { key: 'injections', label: 'Injections' },
  { key: 'care', label: 'Care Kits' },
];

export const CONTRACEPTIVE_PRODUCTS: ContraceptiveProduct[] = [
  {
    id: 'cp-famila-28f',
    name: 'Famila 28F',
    brand: 'ZAFA · DKT Pakistan',
    composition: 'Levonorgestrel & Ethinyl Estradiol Tablets USP',
    packSize: '3 Cycles of 28 Tablets',
    methodKey: 'pills',
    methodLabel: 'Oral Contraceptive Pill',
    image: '/assets/contraceptives/famila-28f.jpg',
    description:
      'Low-dose daily combined oral contraceptive cycle pack with iron-supplement reminder tablets for reliable family planning support.',
    articleNo: 'CP-OP-001',
  },
  {
    id: 'cp-ismila-28f',
    name: 'ISMILA-28F',
    brand: 'Heer · DKT Pakistan',
    composition: 'Levonorgestrel & Ethinyl Estradiol + Ferrous Fumarate',
    packSize: '3 Cycles of 28 Tablets',
    methodKey: 'pills',
    methodLabel: 'Oral Contraceptive Pill',
    image: '/assets/contraceptives/ismila-28f.jpg',
    description:
      'Low-dose oral contraceptive tablet formulation containing daily active hormones paired with ferrous fumarate tablets.',
    articleNo: 'CP-OP-002',
  },
  {
    id: 'cp-famila-28f-oasis',
    name: 'Famila 28F (Oasis Edition)',
    brand: 'ZAFA · DKT International',
    composition: 'Levonorgestrel & Ethinyl Estradiol Tablets USP',
    packSize: '3 Cycles of 28 Tablets',
    methodKey: 'pills',
    methodLabel: 'Oral Contraceptive Pill',
    image: '/assets/contraceptives/famila-28f-oasis.jpg',
    description:
      'International Oasis export edition of the low-dose 28-tablet cycle pack engineered for clinical and pharmacy distribution.',
    articleNo: 'CP-OP-003',
  },
  {
    id: 'cp-primolut-n',
    name: 'Primolut N',
    brand: 'Bayer',
    composition: 'Norethisterone 5 mg Oral Tablets',
    packSize: '3 × 10 Tablets',
    methodKey: 'pills',
    methodLabel: 'Progestogen Tablet',
    image: '/assets/contraceptives/primolut-n.jpg',
    description:
      'Trusted Bayer norethisterone 5 mg progestogen oral therapy used for cycle regulation and gynaecological management.',
    articleNo: 'CP-OP-004',
  },
  {
    id: 'cp-palnet-m',
    name: 'Palnet-M',
    brand: 'Salpex',
    composition: 'Norethisterone 5 mg Tablets',
    packSize: '3 × 10 Tablets',
    methodKey: 'pills',
    methodLabel: 'Progestogen Tablet',
    image: '/assets/contraceptives/palnet-m.jpg',
    description:
      'Norethisterone 5 mg oral tablet formulation packaged in convenient blister strips for prescription hormonal support.',
    articleNo: 'CP-OP-005',
  },
  {
    id: 'cp-sabz-sitara-ecp',
    name: 'Sabz Sitara ECP',
    brand: 'Greenstar Social Marketing',
    composition: 'Levonorgestrel 0.75 mg Emergency Contraceptive',
    packSize: '2 Tablets',
    methodKey: 'emergency',
    methodLabel: 'Emergency Contraceptive',
    image: '/assets/contraceptives/sabz-sitara-ecp.jpg',
    description:
      'Widely recognized two-tablet levonorgestrel 0.75 mg emergency contraceptive pill pack for timely post-coital protection.',
    articleNo: 'CP-EC-006',
  },
  {
    id: 'cp-levonor',
    name: 'Levonor 1.5 mg',
    brand: 'Heer · DKT Pakistan',
    composition: 'Levonorgestrel Tablet BP 1.5 mg',
    packSize: 'Single Dose (1 Tablet)',
    methodKey: 'emergency',
    methodLabel: 'Emergency Contraceptive',
    image: '/assets/contraceptives/levonor-15mg.jpg',
    description:
      'Single-dose oral emergency contraceptive tablet containing 1.5 mg levonorgestrel BP in sealed hygienic packaging.',
    articleNo: 'CP-EC-007',
  },
  {
    id: 'cp-emkit-ds',
    name: 'Emkit-DS',
    brand: 'ZAFA · DKT Pakistan',
    composition: 'Levonorgestrel USP 1.5 mg',
    packSize: 'Single Dose (1 Tablet)',
    methodKey: 'emergency',
    methodLabel: 'Emergency Contraceptive',
    image: '/assets/contraceptives/emkit-ds.jpg',
    description:
      'Single-dose 1.5 mg levonorgestrel oral emergency contraceptive manufactured under ZAFA specifications.',
    articleNo: 'CP-EC-008',
  },
  {
    id: 'cp-heer-sleek-cu375',
    name: 'Heer Sleek ML Cu 375',
    brand: 'Heer · DKT Pakistan',
    composition: 'Multiload Copper Intrauterine Device (Cu 375)',
    packSize: '5 Sterile Units',
    methodKey: 'iuds',
    methodLabel: 'Intrauterine Device (IUD)',
    image: '/assets/contraceptives/heer-sleek-cu375.jpg',
    description:
      'Flexible multiload copper intrauterine contraceptive device designed for long-acting, hormone-free reversible protection.',
    articleNo: 'CP-IU-009',
  },
  {
    id: 'cp-heer-safe-load-cu380a',
    name: 'Heer Safe Load T Cu 380A Plus',
    brand: 'Heer · DKT Pakistan',
    composition: 'Copper-T Intrauterine Device (T Cu 380A Plus)',
    packSize: 'Sterile Single-Load Pack',
    methodKey: 'iuds',
    methodLabel: 'Intrauterine Device (IUD)',
    image: '/assets/contraceptives/heer-safe-load-cu380a.jpg',
    description:
      'Precision safe-load T-frame copper intrauterine device offering dependable long-term non-hormonal contraception.',
    articleNo: 'CP-IU-010',
  },
  {
    id: 'cp-mirena-ius',
    name: 'Mirena IUS',
    brand: 'Bayer',
    composition: 'Levonorgestrel-Releasing Intrauterine System',
    packSize: '1 Sterile Loaded System',
    methodKey: 'iuds',
    methodLabel: 'Intrauterine System (IUS)',
    image: '/assets/contraceptives/mirena-ius.jpg',
    description:
      'Sterile, pre-loaded hormonal intrauterine system by Bayer engineered for multi-year intrauterine contraception and cycle care.',
    articleNo: 'CP-IU-011',
  },
  {
    id: 'cp-jadelle',
    name: 'Jadelle Implant',
    brand: 'Bayer',
    composition: 'Levonorgestrel Subdermal Contraceptive Implant',
    packSize: 'Implant Rods with Sterile Trocar',
    methodKey: 'implants',
    methodLabel: 'Subdermal Implant',
    image: '/assets/contraceptives/jadelle-implant.jpg',
    description:
      'Long-acting reversible subdermal contraceptive implant system supplied complete with a sterile 2.5 mm placement trocar.',
    articleNo: 'CP-IM-012',
  },
  {
    id: 'cp-implanon-nxt',
    name: 'Implanon NXT',
    brand: 'MSD',
    composition: 'Etonogestrel 68 mg Subcutaneous Implant',
    packSize: '1 Pre-Loaded Applicator',
    methodKey: 'implants',
    methodLabel: 'Subcutaneous Implant',
    image: '/assets/contraceptives/implanon-nxt.jpg',
    description:
      'Single-rod etonogestrel 68 mg subcutaneous implant housed inside a sterile ergonomic one-step applicator.',
    articleNo: 'CP-IM-013',
  },
  {
    id: 'cp-famila-injection',
    name: 'Famila Injection',
    brand: 'ZAFA · DKT',
    composition: 'Medroxyprogesterone Acetate 150 mg/ml',
    packSize: '1 ml Sterile Aqueous Suspension',
    methodKey: 'injections',
    methodLabel: 'Birth Control Shot',
    image: '/assets/contraceptives/famila-injection.jpg',
    description:
      'Intramuscular sterile aqueous suspension providing dependable three-month injectable contraception.',
    articleNo: 'CP-IN-014',
  },
  {
    id: 'cp-dreijet',
    name: 'DREIJET 1 ml',
    brand: 'Heer · DKT',
    composition: 'Medroxyprogesterone Acetate 150 mg/ml',
    packSize: '1 ml Glass Ampoule',
    methodKey: 'injections',
    methodLabel: 'Birth Control Shot',
    image: '/assets/contraceptives/dreijet-injection.jpg',
    description:
      'Three-month intramuscular contraceptive injection supplied in a sterile amber-protected 1 ml glass ampoule.',
    articleNo: 'CP-IN-015',
  },
  {
    id: 'cp-norifam-syringe',
    name: 'Norifam Injection & Syringe',
    brand: 'ZAFA Pharmaceuticals',
    composition: 'Norethisterone Enanthate 50 mg + Estradiol Valerate 5 mg',
    packSize: '1 ml Ampoule + Syringe Kit',
    methodKey: 'injections',
    methodLabel: 'Monthly Injectable',
    image: '/assets/contraceptives/norifam-injection-syringe.jpg',
    description:
      'Combined one-month intramuscular contraceptive ampoule paired with a calibrated sterile disposable syringe.',
    articleNo: 'CP-IN-016',
  },
  {
    id: 'cp-norifam-pack',
    name: 'Norifam 1 ml Ampoule Pack',
    brand: 'ZAFA Pharmaceuticals',
    composition: 'Norethisterone 50 mg + Estradiol 5 mg Oily Solution',
    packSize: 'Dual Box Clinic Pack',
    methodKey: 'injections',
    methodLabel: 'Monthly Injectable',
    image: '/assets/contraceptives/norifam-ampoule-pack.jpg',
    description:
      'Clinical dual-pack presentation of sterile oily solution ampoules with patient information leaflets for monthly IM dosing.',
    articleNo: 'CP-IN-017',
  },
  {
    id: 'cp-ipas-mva-plus',
    name: 'Ipas MVA PLUS',
    brand: 'DKT Pakistan · WomanCare',
    composition: 'Manual Vacuum Aspirator & 04 EasyGrip Cannulae',
    packSize: 'Complete Sterile Kit',
    methodKey: 'care',
    methodLabel: 'Reproductive Care Kit',
    image: '/assets/contraceptives/ipas-mva-plus.jpg',
    description:
      'Complete manual vacuum aspiration unit bundled with four EasyGrip cannulae for safe gynaecological and uterine evacuation care.',
    articleNo: 'CP-RC-018',
  },
];
