"use client";

import React, { useState } from "react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { CategoriesSection } from "./CategoriesSection";
import { FeaturedProductsSection } from "./FeaturedProductsSection";
import { GallerySection } from "./GallerySection";
import { AboutAndWhySection } from "./AboutAndWhySection";
import { SupplyEnquirySection } from "./SupplyEnquirySection";
import { CtaSection } from "./CtaSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";

export function HomeShowcase() {
  const [selectedTopic, setSelectedTopic] = useState("General Product Enquiry");
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);

  const handleSelectTopic = (topic: string) => {
    setSelectedTopic(topic);
    setEnquirySubmitted(false);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        onEnquireClick={() => handleSelectTopic("General Product Enquiry")}
      />

      <main className="flex-1">
        <HeroSection
          onEnquireClick={() => handleSelectTopic("General Product Enquiry")}
        />
        <CategoriesSection onSelectCategoryEnquiry={handleSelectTopic} />
        <FeaturedProductsSection onEnquireProduct={handleSelectTopic} />
        <AboutAndWhySection />
        <GallerySection />
        <SupplyEnquirySection onEnquireClick={handleSelectTopic} />
        <CtaSection onEnquireClick={handleSelectTopic} />
        <ContactSection
          selectedTopic={selectedTopic}
          onTopicChange={setSelectedTopic}
          submitted={enquirySubmitted}
          onSubmittedChange={setEnquirySubmitted}
        />
      </main>

      <Footer />
    </div>
  );
}
