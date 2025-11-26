'use client';

import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import QuickContact from '@/components/QuickContact';
import InquiryForm from '@/components/InquiryForm';
import GSTSection from '@/components/GSTSection';
import LocationsAccordion from '@/components/LocationsAccordion';
import ProductsSection from '@/components/ProductsSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <QuickContact />
      <ProductsSection />
      <GSTSection />
      <LocationsAccordion />
      <InquiryForm />
      <Footer />
    </main>
  );
}
