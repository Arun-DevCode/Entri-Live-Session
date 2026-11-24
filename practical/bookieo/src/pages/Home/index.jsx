import React from "react";
import Navbar from "@/components/layouts/Navbar";
import HeroSection from "@components/layouts/HeroSection";
import Footer from "../../components/layouts/Footer";
import FeaturesBar from "../../components/layouts/FeaturesBar";
import BestSellingProducts from "../../components/layouts/BestSellingProducts";
import PromoBanner from "../../components/layouts/PromoBanner";
import TestimonialsSection from "../../components/layouts/TestimonialsSection";
import CategoriesSection from "../../components/layouts/CategoriesSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-stone-900 font-sans antialiased">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesBar />
        <CategoriesSection />
        <BestSellingProducts />
        <PromoBanner />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
}
