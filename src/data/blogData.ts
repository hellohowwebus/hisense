import { BlogPost } from '../types';

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-surgical-steel-metallurgy',
    title: 'Mastering Surgical Steel: AISI 420 Martensitic vs AISI 304 in Operating Theatres',
    category: 'Surgical Precision',
    date: 'November 1, 2026',
    excerpt: 'An in-depth metallurgical analysis of why martensitic AISI 420 stainless steel is the benchmark for scissors, clamps, and bone rongeurs, and how passivated chromium oxide prevents saline corrosion.',
    image: '/assets/images/departments/surgery_suction_infuser_1795293177855.jpg',
    readTime: '5 min read',
    author: 'Dr. Tariq Mahmood',
    authorRole: 'Clinical & Materials Director',
    tags: ['Surgical Instruments', 'AISI 420', 'Metallurgy', 'ISO 13485', 'DRAP Approved'],
    featured: true,
    published: true,
    createdAt: '2026-11-01T08:00:00Z',
    content: `
### The Clinical Challenge of Modern Operating Theater Metallurgy
In modern surgical practice, cutting sharpness and tactile feedback are non-negotiable. Surgeons depend on instruments that make clean micro-incisions without tissue dragging, while withstanding hundreds of autoclave sterilization cycles at 134°C.

### Why AISI 420 Martensitic Steel is the Benchmark
While austenitic steels like AISI 304 offer good overall corrosion resistance, they lack sufficient carbon content to achieve the high Rockwell hardness (50–54 HRC) required for cutting edges. 

AISI 420, by contrast, is a martensitic stainless steel with approximately 0.15–0.40% carbon and 12–14% chromium. When subjected to precision vacuum heat treatment and oil quenching:
- **Rockwell Hardness**: Reaches 52±2 HRC, allowing razor-sharp hone on Metzenbaum and Mayo blades.
- **Tensile Resilience**: Absorbs rotational torque without permanent shaft bending.
- **Cryogenic Tempering**: Eliminates retained austenite, enhancing long-term edge retention.

### Chemical Passivation & The Invisible Shield
Every Hisense theater-ready instrument undergoes nitric acid passivation following electro-polishing. This bath dissolves free surface iron particles and enriches the exterior with a transparent, self-repairing **chromium oxide (Cr₂O₃) layer**. 

This barrier resists body fluids, halogen disinfectants, and repeated pressurized steam autoclaving, preventing pitting corrosion even in heavy hospital workflows.

### Summary Recommendations for CSSD Staff
1. Avoid chlorine-based bleach or household detergents.
2. Rinse blood deposits with neutral pH enzymatic detergents within 15 minutes of procedure completion.
3. Apply medical-grade silicone lubricant to box joints prior to steam chamber cycles.
    `.trim(),
  },
  {
    id: 'post-cssd-sterilization-standards',
    title: 'ISO 13485 & European Class-B Autoclave Protocols: Best Practices for CSSD',
    category: 'Infection Control',
    date: 'October 28, 2026',
    excerpt: 'Detailed hospital infection control guidelines on fractionated vacuum pulse phases, Bowie-Dick daily verification, and sterile pouch integrity preservation.',
    image: '/assets/images/services/service_sterilization.jpg',
    readTime: '6 min read',
    author: 'Rana Muhammad Siddique',
    authorRole: 'Head of Biomedical Quality & Operations',
    tags: ['CSSD Protocols', 'Class-B Autoclave', 'Infection Prevention', 'Hospital Supply'],
    featured: false,
    published: true,
    createdAt: '2026-10-28T10:00:00Z',
    content: `
### The Mandate of Central Sterile Services Departments (CSSD)
Sterilization is the backbone of surgical patient safety. A failure in sterile barrier processing can lead to catastrophic surgical site infections (SSIs). Under ISO 13485:2016 and DRAP healthcare establishment standards, sterile processing departments must strictly adhere to validated parameters.

### Why Fractionated Class-B Vacuum is Essential
Standard gravity displacement autoclaves trap ambient cold air in narrow cannula lumens, leading to cold spots where spores of *Geobacillus stearothermophilus* can survive. 

Hisense Class-B European autoclaves employ a three-phase fractional pre-vacuum pulse:
- **Phase 1: Deep Vacuum Extraction (-0.85 bar)** removes 99.8% of atmospheric air from hollow needles, suction tubes, and dental handpieces.
- **Phase 2: Saturated Steam Infiltration (134°C / 2.2 bar)** penetrates directly into microscopic serrations.
- **Phase 3: Thermal Vacuum Drying** eliminates condensation, ensuring sterile packs emerge bone dry to prevent bacterial wicking.

### Daily Testing Matrix
- **Morning**: Vacuum Leak Rate Test (must not exceed 1.3 mbar/min).
- **Batch 1**: Bowie-Dick Sheet Test to verify complete steam penetration in porous packs.
- **Every Implant Load**: Biological indicator vial with 48-hour incubator confirmation.
    `.trim(),
  },
  {
    id: 'post-cardiology-ptca-manifolds',
    title: 'High-Pressure Interventional Cardiology: PTCA Y-Connectors & 3-Port Manifolds',
    category: 'Cardiology & Vascular',
    date: 'October 22, 2026',
    excerpt: 'How 500 PSI rated arterial pressure extension tubing, introducer sheaths, and rotating hemostatic Y-valves ensure zero-leak hemodynamic performance in cath labs.',
    image: '/assets/images/departments/cardiology_ptca_manifold_1795293177822.jpg',
    readTime: '4 min read',
    author: 'Dr. Faisal Saeed',
    authorRole: 'Interventional Cardiology Advisor',
    tags: ['Cardiology', 'PTCA Manifold', 'Introducer Sheath', 'Cath Lab'],
    featured: false,
    published: true,
    createdAt: '2026-10-22T09:30:00Z',
    content: `
### Precision Control in Interventional Cardiology Suites
Cath lab procedures demand leak-free pressure integrity during coronary angiography and angioplasty. Micro-bubbles or pressure drop across manifold ports can compromise diagnostic wave fidelity.

### Engineering Standards of Hisense Cardiology Kits
- **500 PSI Pressure Tolerance**: Thick-walled braided arterial extension lines prevent compliance distortion during contrast injection.
- **Crystal-Clear Manifold Blocks**: Allows immediate visual inspection for micro-air bubbles prior to arterial flushing.
- **Rotatable Luer Lock Hubs**: Supports smooth catheter manipulation without tubing torque.
    `.trim(),
  },
  {
    id: 'post-anesthesia-video-laryngoscopy',
    title: 'Difficult Airway Management: LED Fiber-Optic & Video Laryngoscopy Suites',
    category: 'Anesthesiology & Airway',
    date: 'October 15, 2026',
    excerpt: 'Comparing direct Macintosh fiber-optic illumination with portable CMOS video laryngoscope blades and portable infrared vein finders for ICU emergency intubation.',
    image: '/assets/images/departments/anesthesia_ambu_laryngoscope_1795293178185.jpg',
    readTime: '4 min read',
    author: 'Hisense Airway Division',
    authorRole: 'Anesthesiology Systems Group',
    tags: ['Anesthesiology', 'Video Laryngoscope', 'Airway Management', 'Ambu Bag'],
    featured: false,
    published: true,
    createdAt: '2026-10-15T11:00:00Z',
    content: `
### Securing the Difficult Airway First-Pass
Emergency and ICU intubation teams rely on rapid glottic visualization and autoclavable silicone manual resuscitators to prevent hypoxic episodes.

### Key Equipment Advantages
- **Cool LED Fiber-Optic Illumination**: Eliminates thermal bulb failure and delivers shadow-free laryngeal illumination.
- **Anti-Fog Video Optics**: High-resolution CMOS screen displays vocal cords clearly even in high-secretion emergencies.
- **Medical Grade Silicone Resuscitators**: 100% latex-free construction supporting 134°C autoclave cycles.
    `.trim(),
  },
  {
    id: 'post-neuro-cranial-stabilization',
    title: 'Cranial Stabilization & Micro-Neurosurgery: 3-Pin Mayfield Clamps & Leyla Retractors',
    category: 'Neurology & Orthopaedic',
    date: 'October 08, 2026',
    excerpt: 'Clinical overview of rigid skull fixation geometry, radiolucent spinal frames, and self-retaining brain spatula systems for tremor-free neurosurgical access.',
    image: '/assets/images/departments/neurology_retractor_system_1795292529296.jpg',
    readTime: '4 min read',
    author: 'Hisense Neurosurgical Board',
    authorRole: 'Cranial & Spine Instrumentation Advisors',
    tags: ['Neurology', 'Mayfield Clamp', 'Leyla Retractor', 'Spine Frame'],
    featured: false,
    published: true,
    createdAt: '2026-10-08T14:00:00Z',
    content: `
### Rigid Fixation for Microsurgical Precision
During aneurysm clipping and skull-base resection, sub-millimeter stability of the operative field is mandatory.

### Hisense Neuro Stabilization Suite
- **3-Pin Cranial Clamp**: Calibrated torque screw (up to 80 lbs) with interchangeable adult and pediatric skull pins.
- **Leyla Brain Retractor Bar**: Articulated flexible arm locks rigidly at any surgical trajectory without crowding the microscope corridor.
- **Wilson & Charnley Frames**: Radiolucent construction compatible with intraoperative C-arm fluoroscopy.
    `.trim(),
  },
  {
    id: 'post-lahore-cleanroom-expansion',
    title: 'Hisense International Commissions State-of-the-Art Cleanroom Facility in Lahore',
    category: 'Company News & Compliance',
    date: 'September 30, 2026',
    excerpt: 'Expanded medical packaging and inspection capacity under laminar airflow at 48-Main Multan Road Lahore, supporting national teaching hospital emergency reserves.',
    image: '/assets/images/about/hisense_medtech_cleanroom_hero_1792383674945.jpg',
    readTime: '3 min read',
    author: 'Hafiz Asif Ali',
    authorRole: 'Chief Executive Officer',
    tags: ['Cleanroom', 'Lahore Hub', 'Government Procurement', 'Hospital Supply'],
    featured: false,
    published: true,
    createdAt: '2026-09-30T16:00:00Z',
    content: `
### Expanding Local Infrastructure for Healthcare Resilience
In response to growing demand from provincial health secretariats and tertiary teaching hospitals across Pakistan, Hisense International has formally inaugurated its expanded particulate-controlled packaging cleanroom facility at our central Multan Road complex in Lahore.

### Highlights of the Expanded Facility:
- **HEPA-Filtered Positive Pressure Airflow**: ISO Class 100/10,000 particulate filtration maintaining sterile clean conditions.
- **Automated Sterile Blister Sealing**: High-throughput medical barrier packaging for disposable reproductive devices and sterile theater consumables.
- **Standing National Reserve Inventory**: Guaranteed 24–48 hour rapid dispatch capability to healthcare centers nationwide.
    `.trim(),
  },
];

const STORAGE_KEY = 'hisense_blogs_v3';
const ADMIN_AUTH_KEY = 'hisense_admin_authenticated';
export const DEFAULT_ADMIN_PIN = 'hisense2026';

// Read all blogs from localStorage, merged with initial seeded blogs
export function getStoredBlogs(): BlogPost[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // First time: seed localStorage with default blogs
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_BLOG_POSTS));
      return INITIAL_BLOG_POSTS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return INITIAL_BLOG_POSTS;
  } catch (e) {
    console.error('Failed to read stored blogs:', e);
    return INITIAL_BLOG_POSTS;
  }
}

// Save blogs to localStorage and dispatch custom update event
export function saveStoredBlogs(blogs: BlogPost[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
    window.dispatchEvent(new CustomEvent('hisense_blogs_updated', { detail: blogs }));
  } catch (e) {
    console.error('Failed to save blogs:', e);
  }
}

// Reset blogs to initial state if needed
export function resetBlogsToDefault(): BlogPost[] {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_BLOG_POSTS));
  window.dispatchEvent(new CustomEvent('hisense_blogs_updated', { detail: INITIAL_BLOG_POSTS }));
  return INITIAL_BLOG_POSTS;
}

// Admin Session helpers
export function isUserAdminAuthenticated(): boolean {
  try {
    return sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true' || localStorage.getItem(ADMIN_AUTH_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setAdminAuthenticated(authenticated: boolean, persistLocal = true): void {
  try {
    if (authenticated) {
      sessionStorage.setItem(ADMIN_AUTH_KEY, 'true');
      if (persistLocal) {
        localStorage.setItem(ADMIN_AUTH_KEY, 'true');
      }
    } else {
      sessionStorage.removeItem(ADMIN_AUTH_KEY);
      localStorage.removeItem(ADMIN_AUTH_KEY);
    }
    window.dispatchEvent(new CustomEvent('hisense_admin_status_changed', { detail: authenticated }));
  } catch (e) {
    console.error('Failed to update admin auth status:', e);
  }
}
