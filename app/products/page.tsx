import type { Metadata } from 'next';
import Navbar from '@/src/components/Navbar';
import FooterSection from '@/src/components/FooterSection';
import ProductsHero from '@/src/components/Products/ProductsHero';
import ProductCatalog from '@/src/components/Products/ProductCatalog';
import ProductsBenefits from '@/src/components/Products/ProductsBenefits';

export const metadata: Metadata = {
  title: 'Products | Elobright',
  description:
    'Explore Elobright ebooks and English learning games to practice vocabulary, grammar, listening, and test strategies.',
};

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <ProductsHero />
      <ProductCatalog />
      <ProductsBenefits />
      <FooterSection />
    </>
  );
}
