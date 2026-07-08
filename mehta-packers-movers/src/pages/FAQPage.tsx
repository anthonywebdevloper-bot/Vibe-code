import { motion } from 'framer-motion';
import FAQSection from '../components/FAQSection';
import { Link } from 'react-router-dom';
import { HelpCircle, Phone, MessageSquare, Clock } from 'lucide-react';

export default function FAQPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const faqCategories = [
    {
      name: 'General Questions',
      icon: <HelpCircle className="w-6 h-6" />,
      count: 8,
    },
    {
      name: 'Pricing & Payments',
      icon: <IndianRupee className="w-6 h-6" />,
      count: 6,
    },
    {
      name: 'Services',
      icon: <Package className="w-6 h-6" />,
      count: 10,
    },
    {
      name: 'Booking & Scheduling',
      icon: <Calendar className="w-6 h-6" />,
      count: 5,
    },
    {
      name: 'Tracking & Delivery',
      icon: <Truck className="w-6 h-6" />,
      count: 7,
    },
    {
      name: 'Safety & Insurance',
      icon: <ShieldCheck className="w-6 h-6" />,
      count: 4,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-primary-1000 to-primary-800">
        <div className="container-custom section-padding">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            <motion.p
              variants={itemVariants}
              className="text-primary-200 font-semibold text-sm uppercase tracking-wider"
            >
              FAQ
            </motion.p>
            <motion.h1
              variants={itemVariants}
              className="text-3xl md:text-5xl font-poppins font-bold text-white mt-2"
            >
              Frequently Asked Questions
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-primary-200 mt-4 text-lg max-w-3xl mx-auto"
            >
              Find answers to common questions about our services, pricing, booking, and more. 
              Can't find what you're looking for? Contact us!
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-16 bg-white">
        <div className="container-custom section-padding">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.p
              variants={itemVariants}
              className="text-primary-1000 font-semibold text-sm uppercase tracking-wider"
            >
              Categories
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="text-3xl font-poppins font-bold text-slate-800 mt-2"
            >
              Browse by Category
            </motion.h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          >
            {faqCategories.map((category, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.03, translateY: -5 }}
                className="card text-center cursor-pointer group"
              >
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-1000 transition-colors duration-300">
                  <span className="text-white text-2xl">{category.icon}</span>
                </div>
                <h3 className="text-lg font-poppins font-semibold text-slate-800 mb-2">
                  {category.name}
                </h3>
                <p className="text-slate-500 text-sm">{category.count} questions</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* Popular Questions */}
      <section className="py-16 bg-slate-50">
        <div className="container-custom section-padding">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.p
              variants={itemVariants}
              className="text-primary-1000 font-semibold text-sm uppercase tracking-wider"
            >
              Popular
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="text-3xl font-poppins font-bold text-slate-800 mt-2"
            >
              Most Asked Questions
            </motion.h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
          >
            {[
              {
                question: 'How much does it cost to move a 2 BHK home locally?',
                answer: 'The cost for moving a 2 BHK home locally typically ranges from ₹8,000 to ₹15,000, depending on the distance, floor level, and additional services required.',
              },
              {
                question: 'How far in advance should I book my move?',
                answer: 'We recommend booking your move at least 1-2 weeks in advance, especially during peak seasons. However, we can accommodate last-minute moves based on availability.',
              },
              {
                question: 'Do you provide packing materials?',
                answer: 'Yes, we provide high-quality packing materials including boxes, bubble wrap, packing paper, and protective covers at no additional cost for most of our packages.',
              },
              {
                question: 'What items should I not pack?',
                answer: 'We do not transport hazardous materials, perishable goods, plants, pets, or illegal items. Please inform us about any special items during the survey.',
              },
              {
                question: 'How do I prepare for my move?',
                answer: 'Start by decluttering and organizing your belongings. Create an inventory list, gather important documents, and notify utility companies about your move.',
              },
              {
                question: 'What if my belongings get damaged during the move?',
                answer: 'All our moves are covered by insurance. In the rare event of damage, we will compensate you based on the declared value of the damaged items.',
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <h3 className="font-poppins font-semibold text-slate-800 mb-2 flex items-start">
                  <HelpCircle className="w-5 h-5 text-primary-1000 mr-2 flex-shrink-0 mt-0.5" />
                  {faq.question}
                </h3>
                <p className="text-slate-600 text-sm pl-7">{faq.answer}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact for More Help */}
      <section className="py-16 bg-white">
        <div className="container-custom section-padding">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <motion.div
              variants={itemVariants}
              className="bg-slate-50 rounded-2xl p-8 text-center"
            >
              <div className="w-16 h-16 bg-primary-1000 rounded-full flex items-center justify-center mx-auto mb-6">
                <HelpCircle className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-poppins font-bold text-slate-800 mb-4">
                Still Have Questions?
              </h2>
              <p className="text-slate-600 mb-6">
                Our team is here to help! Contact us through any of the following methods and we'll 
                get back to you as soon as possible.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="tel:+919876543210"
                  className="flex items-center justify-center space-x-2 bg-primary-1000 text-white px-6 py-3 rounded-lg hover:bg-primary-800 transition-colors duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Phone className="w-5 h-5" />
                  <span>Call Us</span>
                </motion.a>
                <motion.a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>WhatsApp</span>
                </motion.a>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/contact"
                    className="flex items-center justify-center space-x-2 bg-white text-primary-1000 px-6 py-3 rounded-lg border border-primary-1000 hover:bg-primary-50 transition-colors duration-300"
                  >
                    <span>Contact Form</span>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Response Time */}
      <section className="py-16 bg-slate-50">
        <div className="container-custom section-padding">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            <motion.div
              variants={itemVariants}
              className="text-center p-6 bg-white rounded-xl shadow-lg"
            >
              <div className="w-12 h-12 bg-primary-1000 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">Phone Support</h3>
              <p className="text-slate-600 text-sm">
                Instant response during business hours
              </p>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="text-center p-6 bg-white rounded-xl shadow-lg"
            >
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">WhatsApp</h3>
              <p className="text-slate-600 text-sm">
                Response within 1 hour
              </p>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="text-center p-6 bg-white rounded-xl shadow-lg"
            >
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">Email</h3>
              <p className="text-slate-600 text-sm">
                Response within 24 hours
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary-1000 to-primary-800">
        <div className="container-custom section-padding">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.h2
              variants={itemVariants}
              className="text-3xl md:text-4xl font-poppins font-bold text-white"
            >
              Need More Information?
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-primary-200 mt-4 text-lg"
            >
              Our team is ready to answer all your questions and help you plan your move.
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="mt-8"
            >
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link to="/contact" className="btn-secondary inline-block">
                  Contact Us
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
