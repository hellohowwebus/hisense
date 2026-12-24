import React from 'react';
import { Product } from '../types';
import { CLINICAL_DEPARTMENTS } from '../data/storefrontData';
import { AlibabaTopSections } from '../components/storefront/AlibabaTopSections';
import {
  DepartmentShelfSection,
  BestSellersShelf,
} from '../components/storefront/DepartmentShelfSection';
import { CorporateImpactSections } from '../components/storefront/CorporateImpactSections';
import { ContraceptivesSection } from '../components/storefront/ContraceptivesSection';
import { ThreeDShowcaseSection } from '../components/storefront/ThreeDShowcaseSection';
import { FloatingInquiryBar } from '../components/storefront/FloatingInquiryBar';

interface HomePageProps {
  onOpen3d?: (modelKey: 'catheter' | 'pipette' | 'surgical' | 'autoclave' | 'copper-t') => void;
  onOpenVideoModal?: (title: string, category: string) => void;
  onOpenRfq: () => void;
  onAddToRfq?: (product: Product, quantity?: number) => void;
  onOpenProductDetail: (product: Product) => void;
  onOpenProductPage?: (product: Product) => void;
  onNavigateAbout: () => void;
  onNavigateContact: () => void;
  onNavigateServices?: () => void;
  onNavigateBlog?: () => void;
  onNavigateProducts?: (category?: string) => void;
  active3dModel?: 'catheter' | 'pipette' | 'surgical' | 'autoclave' | 'copper-t';
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenRfq,
  onAddToRfq,
  onOpenProductDetail,
  onOpenProductPage,
  onNavigateAbout,
  onNavigateContact,
  onNavigateProducts,
}) => {
  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenProduct = (product: Product) => {
    if (onOpenProductPage) {
      onOpenProductPage(product);
    } else {
      onOpenProductDetail(product);
    }
  };

  return (
    <main id="home" className="flex-1 scroll-smooth bg-white">
      {/* 1. Top Precision Metrics + Global Medical Network (23 Flags) + 9-Department Grid */}
      <AlibabaTopSections
        onSelectDepartmentBanner={(anchorId) => scrollToElement(anchorId)}
      />

      {/* 1.25 3D Product Showcase (3 uploaded MP4 videos directly above Contraceptives Pakistan) */}
      <ThreeDShowcaseSection />

      {/* 1.5 Contraceptives Pakistan Showcase & 18-Product Range */}
      <ContraceptivesSection
        onAddToRfq={onAddToRfq}
        onOpenRfq={onOpenRfq}
      />

      {/* 2. All 9 Clinical Department Banners & Product Grids (Gynaecology -> Others) */}
      <div id="products" className="py-2 bg-white">
        {CLINICAL_DEPARTMENTS.map((dept) => (
          <DepartmentShelfSection
            key={dept.id}
            department={dept}
            onOpenProductPage={handleOpenProduct}
            onOpenDepartmentCatalog={(filterId) =>
              onNavigateProducts && onNavigateProducts(filterId)
            }
          />
        ))}
      </div>

      {/* 3. Best Sellers Alibaba Grid */}
      <BestSellersShelf onOpenProductPage={handleOpenProduct} />

      {/* 4. Established 2010, Precision Mobility Solutions, Global Impact, Sales Network, Showcase, Pillars, Exhibitions, Certifications, Dark CTA */}
      <CorporateImpactSections
        onNavigateAbout={onNavigateAbout}
        onNavigateProducts={(catId) => onNavigateProducts && onNavigateProducts(catId)}
        onNavigateContact={onNavigateContact}
        onOpenRfq={onOpenRfq}
      />

      {/* 5. Floating Contact Supplier / Chat Now / Messages Bar */}
      <FloatingInquiryBar
        onOpenRfq={onOpenRfq}
        onNavigateContact={onNavigateContact}
      />
    </main>
  );
};
