import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, MessageSquare, Calendar } from 'lucide-react';
import { contactInfo } from '../data/navigation';

export default function CTASection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="py-16 bg-gradient-to-br from-primary-1000 to-primary-800">
      <div className="container-custom section-padding">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Header */}
          <motion.p
            variants={itemVariants}
            className="text-primary-200 font-semibold text-sm uppercase tracking-wider"
          >
            Ready to Move?
          </motion.p>
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-5xl font-poppins font-bold text-white mt-2"
          >
            Planning to Move? Get Your Free Quote Today
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-primary-200 mt-4 text-lg"
          >
            Contact us now for a hassle-free relocation experience. Our team is ready 
            to assist you with all your moving needs.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-8"
          >
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <a
                href={`tel:${contactInfo.phone}`}
                className="btn-secondary inline-flex items-center justify-center space-x-2"
              >
                <Phone className="w-5 h-5" />
                <span>Call Now: {contactInfo.phone}</span>
              </a>
            </motion.div>
            
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <a
                href={`https://wa.me/${contactInfo.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 
                       transition-all duration-300 ease-out transform hover:scale-105 
                       shadow-lg hover:shadow-xl inline-flex items-center justify-center space-x-2"
              >
                <MessageSquare className="w-5 h-5" />
                <span>WhatsApp Quote</span>
              </a>
            </motion.div>
            
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/quote"
                className="bg-white text-primary-1000 px-6 py-3 rounded-lg hover:bg-slate-100 
                       transition-all duration-300 ease-out transform hover:scale-105 
                       shadow-lg hover:shadow-xl inline-flex items-center justify-center space-x-2"
              >
                <Calendar className="w-5 h-5" />
                <span>Request Quote</span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-6 mt-8 pt-8 border-t border-white/20"
          >
            <div className="flex items-center space-x-2 text-white">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">✓</span>
              </div>
              <span>15+ Years Experience</span>
            </div>
            <div className="flex items-center space-x-2 text-white">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">✓</span>
              </div>
              <span>10,000+ Happy Customers</span>
            </div>
            <div className="flex items-center space-x-2 text-white">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">✓</span>
              </div>
              <span>500+ Cities Covered</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
