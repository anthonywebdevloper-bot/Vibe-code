import { motion } from 'framer-motion';
import TrackingSection from '../components/TrackingSection';
import { Link } from 'react-router-dom';
import { Truck, Package, MapPin, Clock, ShieldCheck, Headphones } from 'lucide-react';

export default function TrackingPage() {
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
            className="text-center"
          >
            <motion.p
              variants={itemVariants}
              className="text-primary-200 font-semibold text-sm uppercase tracking-wider"
            >
              Track Your Shipment
            </motion.p>
            <motion.h1
              variants={itemVariants}
              className="text-3xl md:text-5xl font-poppins font-bold text-white mt-2"
            >
              Real-Time Shipment Tracking
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-primary-200 mt-4 text-lg max-w-3xl mx-auto"
            >
              Track your shipment status in real-time with our advanced GPS tracking system. 
              Stay updated every step of the way.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Tracking Section */}
      <TrackingSection />

      {/* How Tracking Works */}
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
              How It Works
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="text-3xl md:text-4xl font-poppins font-bold text-slate-800 mt-2"
            >
              How Our Tracking System Works
            </motion.h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                id: 1,
                title: 'GPS Enabled Vehicles',
                description: 'All our vehicles are equipped with advanced GPS tracking devices that provide real-time location updates.',
                icon: <Truck className="w-8 h-8 text-primary-1000" />,
              },
              {
                id: 2,
                title: 'Unique Tracking Number',
                description: 'Each shipment is assigned a unique tracking number that you can use to monitor your move.',
                icon: <Package className="w-8 h-8 text-orange-500" />,
              },
              {
                id: 3,
                title: 'Real-Time Updates',
                description: 'Get instant updates on your shipment status as it progresses through each stage of the move.',
                icon: <Clock className="w-8 h-8 text-green-500" />,
              },
              {
                id: 4,
                title: 'Secure & Insured',
                description: 'All shipments are fully insured and tracked for maximum security and peace of mind.',
                icon: <ShieldCheck className="w-8 h-8 text-blue-500" />,
              },
              {
                id: 5,
                title: '24/7 Support',
                description: 'Our customer support team is available round the clock to answer any questions about your shipment.',
                icon: <Headphones className="w-8 h-8 text-purple-500" />,
              },
              {
                id: 6,
                title: 'Accurate Estimates',
                description: 'Our tracking system helps us provide accurate delivery time estimates based on real-time data.',
                icon: <MapPin className="w-8 h-8 text-orange-500" />,
              },
            ].map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                whileHover={{ scale: 1.03, translateY: -5 }}
                className="card text-center"
              >
                <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-poppins font-semibold text-slate-800 mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Tracking Benefits */}
      <section className="py-16 bg-slate-50">
        <div className="container-custom section-padding">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <motion.div
              variants={itemVariants}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&h=400&fit=crop"
                  alt="Tracking Benefits"
                  className="w-full h-96 object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-2xl font-poppins font-bold text-white">
                    Peace of Mind
                  </h3>
                  <p className="text-white/90">
                    Track your belongings every step of the way.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-poppins font-bold text-slate-800">
                Benefits of Our Tracking System
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Our advanced tracking system provides you with complete visibility and control over your shipment. 
                You can monitor your belongings in real-time, receive status updates, and have peace of mind knowing 
                exactly where your items are at all times.
              </p>

              <div className="space-y-4 pt-4">
                {[
                  {
                    title: 'Transparency',
                    description: 'Know exactly where your shipment is at any given time.',
                  },
                  {
                    title: 'Security',
                    description: 'GPS tracking ensures your belongings are always secure.',
                  },
                  {
                    title: 'Convenience',
                    description: 'Access tracking information from anywhere, anytime.',
                  },
                  {
                    title: 'Reliability',
                    description: 'Our tracking system is 99.9% reliable and accurate.',
                  },
                  {
                    title: 'Support',
                    description: 'Our team is always available to help with any tracking questions.',
                  },
                ].map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-3"
                  >
                    <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-sm">✓</span>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">{benefit.title}</p>
                      <p className="text-slate-600 text-sm">{benefit.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Tracking Tips */}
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
              Tips
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="text-3xl font-poppins font-bold text-slate-800 mt-2"
            >
              Tracking Tips
            </motion.h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                id: 1,
                title: 'Save Your Tracking Number',
                description: 'Keep your tracking number safe. You will need it to check your shipment status.',
                icon: '📝',
              },
              {
                id: 2,
                title: 'Check Regularly',
                description: 'Check your shipment status regularly for updates and any changes.',
                icon: '🔄',
              },
              {
                id: 3,
                title: 'Contact Support',
                description: 'If you have any questions or concerns, our support team is here to help.',
                icon: '📞',
              },
              {
                id: 4,
                title: 'Verify Delivery',
                description: 'When your shipment arrives, verify all items and sign the delivery receipt.',
                icon: '✅',
              },
              {
                id: 5,
                title: 'Keep Documents Handy',
                description: 'Keep all your moving documents handy for reference.',
                icon: '📄',
              },
              {
                id: 6,
                title: 'Provide Feedback',
                description: 'After delivery, provide feedback to help us improve our services.',
                icon: '💬',
              },
            ].map((tip) => (
              <motion.div
                key={tip.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02, translateY: -5 }}
                className="card"
              >
                <div className="text-center">
                  <div className="text-4xl mb-4">{tip.icon}</div>
                  <h3 className="text-lg font-poppins font-semibold text-slate-800 mb-2">
                    {tip.title}
                  </h3>
                  <p className="text-slate-600 text-sm">{tip.description}</p>
                </div>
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
              Track Your Shipment Today
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-primary-200 mt-4 text-lg"
            >
              Enter your tracking number above to get started. If you don't have a tracking number, 
              contact us to book your move.
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link to="/quote" className="btn-secondary inline-block">
                  Book Your Move
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link to="/contact" className="bg-white text-primary-1000 px-6 py-3 rounded-lg hover:bg-slate-100 transition-all duration-300 ease-out transform hover:scale-105 shadow-lg hover:shadow-xl inline-block">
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
