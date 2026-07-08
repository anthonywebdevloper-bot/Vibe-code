import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, Phone, MessageSquare } from 'lucide-react';
import { services } from '../data/services';
import { serviceDetails } from './ServicesPage';

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.slug === slug);
  const details = slug ? serviceDetails[slug as keyof typeof serviceDetails] : null;

  if (!service || !details) {
    return (
      <section className="py-16 bg-white">
        <div className="container-custom section-padding">
          <div className="text-center">
            <h2 className="text-3xl font-poppins font-bold text-slate-800 mb-4">
              Service Not Found
            </h2>
            <p className="text-slate-600 mb-6">
              The service you're looking for doesn't exist.
            </p>
            <Link to="/services" className="btn-primary inline-block">
              View All Services
            </Link>
          </div>
        </div>
      </section>
    );
  }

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

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-primary-1000 to-primary-800">
        <div className="container-custom section-padding">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto"
          >
            <motion.div variants={itemVariants} className="mb-6">
              <Link
                to="/services"
                className="inline-flex items-center space-x-2 text-primary-200 hover:text-white transition-colors duration-300"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Services</span>
              </Link>
            </motion.div>
            <motion.h1
              variants={itemVariants}
              className="text-3xl md:text-5xl font-poppins font-bold text-white"
            >
              {service.name}
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-primary-200 mt-4 text-lg"
            >
              {service.description}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-16 bg-white">
        <div className="container-custom section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-8"
            >
              <motion.div variants={itemVariants}>
                <img
                  src={details.image}
                  alt={service.name}
                  className="w-full h-80 object-cover rounded-2xl shadow-xl"
                  loading="lazy"
                />
              </motion.div>

              <motion.div variants={itemVariants}>
                <h2 className="text-2xl font-poppins font-bold text-slate-800 mb-4">
                  About This Service
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {details.description}
                </p>
              </motion.div>

              <motion.div variants={itemVariants}>
                <h3 className="text-xl font-poppins font-semibold text-slate-800 mb-4">
                  Key Features
                </h3>
                <div className="space-y-3">
                  {details.features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      viewport={{ once: true }}
                      className="flex items-start space-x-3"
                    >
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                      <p className="text-slate-600">{feature}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={itemVariants}>
                <h3 className="text-xl font-poppins font-semibold text-slate-800 mb-4">
                  Why Choose This Service?
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  Our {service.name} service is designed to provide you with a hassle-free experience. 
                  We handle all the details so you can focus on what matters most. With our team of professionals, 
                  state-of-the-art equipment, and commitment to quality, you can trust that your move will be 
                  completed safely and efficiently.
                </p>
              </motion.div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-1 space-y-6"
            >
              <motion.div
                variants={itemVariants}
                className="bg-slate-50 rounded-xl p-6 shadow-lg"
              >
                <h3 className="text-lg font-poppins font-semibold text-slate-800 mb-4">
                  Service Information
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600 text-sm">Service ID</span>
                    <span className="font-medium text-slate-800">MPM-{service.id}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600 text-sm">Category</span>
                    <span className="font-medium text-slate-800">
                      {service.id <= 4 ? 'Moving' : service.id <= 6 ? 'Transportation' : 'Specialized'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600 text-sm">Availability</span>
                    <span className="font-medium text-green-600">Nationwide</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="bg-gradient-to-br from-primary-1000 to-primary-700 rounded-xl p-6 text-white"
              >
                <h3 className="text-lg font-poppins font-bold mb-4">
                  Need This Service?
                </h3>
                <p className="text-primary-200 text-sm mb-6">
                  Contact us today for a free quote and consultation.
                </p>
                <div className="space-y-3">
                  <motion.a
                    href="tel:+919876543210"
                    className="flex items-center justify-center space-x-2 bg-white text-primary-1000 px-4 py-3 rounded-lg hover:bg-slate-100 transition-colors duration-300 w-full"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Phone className="w-5 h-5" />
                    <span>Call Now</span>
                  </motion.a>
                  <motion.a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 bg-green-500 text-white px-4 py-3 rounded-lg hover:bg-green-600 transition-colors duration-300 w-full"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <MessageSquare className="w-5 h-5" />
                    <span>WhatsApp</span>
                  </motion.a>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to="/quote"
                      className="flex items-center justify-center space-x-2 bg-white text-primary-1000 px-4 py-3 rounded-lg hover:bg-slate-100 transition-colors duration-300 w-full"
                    >
                      <span>Get Quote</span>
                    </Link>
                  </motion.div>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="bg-slate-50 rounded-xl p-6 shadow-lg"
              >
                <h3 className="text-lg font-poppins font-semibold text-slate-800 mb-4">
                  Other Services
                </h3>
                <div className="space-y-3">
                  {services
                    .filter((s) => s.id !== service.id)
                    .slice(0, 4)
                    .map((otherService) => (
                      <motion.div
                        key={otherService.id}
                        whileHover={{ scale: 1.02 }}
                        className="p-3 bg-white rounded-lg border border-slate-200"
                      >
                        <Link
                          to={`/services/${otherService.slug}`}
                          className="flex items-center justify-between"
                        >
                          <span className="text-sm text-slate-700">{otherService.name}</span>
                          <span className="text-primary-1000 text-sm">→</span>
                        </Link>
                      </motion.div>
                    ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Services */}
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
              Related Services
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="text-3xl font-poppins font-bold text-slate-800 mt-2"
            >
              You May Also Like
            </motion.h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services
              .filter((s) => s.id !== service.id)
              .slice(0, 3)
              .map((relatedService) => (
                <motion.div
                  key={relatedService.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.03, translateY: -5 }}
                  className="card"
                >
                  <Link to={`/services/${relatedService.slug}`} className="block">
                    <h3 className="text-xl font-poppins font-semibold text-slate-800 mb-2">
                      {relatedService.name}
                    </h3>
                    <p className="text-slate-600 text-sm mb-4">{relatedService.description}</p>
                    <div className="flex items-center text-primary-1000 font-medium text-sm">
                      <span>View Service</span>
                      <motion.span
                        className="ml-2"
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    </div>
                  </Link>
                </motion.div>
              ))}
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
              Ready for {service.name}?
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-primary-200 mt-4 text-lg"
            >
              Contact us today to schedule your move and experience our professional service.
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="mt-8"
            >
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link to="/quote" className="btn-secondary inline-block">
                  Get Free Quote
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
