import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import ProcessSection from '../components/ProcessSection';
import QuoteForm from '../components/QuoteForm';
import TestimonialsSection from '../components/TestimonialsSection';
import CoverageSection from '../components/CoverageSection';
import GallerySection from '../components/GallerySection';
import FAQSection from '../components/FAQSection';
import BlogSection from '../components/BlogSection';
import CTASection from '../components/CTASection';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Hero />
      </motion.div>

      {/* About Section */}
      <AboutSection />

      {/* Services Section */}
      <ServicesSection />

      {/* Process Section */}
      <ProcessSection />

      {/* Quote Form */}
      <QuoteForm />

      {/* Why Customers Trust Us */}
      <TestimonialsSection />

      {/* Coverage Section */}
      <CoverageSection />

      {/* Gallery Section */}
      <GallerySection />

      {/* FAQ Section */}
      <FAQSection />

      {/* Blog Section */}
      <BlogSection />

      {/* Final CTA */}
      <CTASection />
    </div>
  );
}
