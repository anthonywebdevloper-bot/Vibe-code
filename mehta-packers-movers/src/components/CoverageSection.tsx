import { motion } from 'framer-motion';
import { MapPin, Navigation, Globe } from 'lucide-react';
import { coverageAreas, majorCities } from '../data/coverage';

export default function CoverageSection() {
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

  // India map SVG (simplified)
  const IndiaMap = () => (
    <svg
      viewBox="0 0 1000 1000"
      className="w-full h-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Simplified India outline */}
      <path
        d="M200 200 L250 180 L300 190 L350 200 L400 180 L450 190 L500 200 L550 180 L600 190 L650 200 L700 180 L750 190 L800 200 L800 400 L750 420 L700 410 L650 420 L600 410 L550 420 L500 410 L450 420 L400 410 L350 420 L300 410 L250 420 L200 400 Z"
        fill="#f8fafc"
        stroke="#0057FF"
        strokeWidth="2"
      />
      
      {/* City markers */}
      {majorCities.map((city, index) => (
        <motion.g
          key={city.id}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.2, duration: 0.5, ease: 'backOut' }}
          whileHover={{ scale: 1.2 }}
        >
          <circle
            cx={city.lng * 10 + 200}
            cy={city.lat * 5 + 100}
            r="8"
            fill="#0057FF"
            stroke="white"
            strokeWidth="2"
          />
          <text
            x={city.lng * 10 + 200}
            y={city.lat * 5 + 85}
            textAnchor="middle"
            className="text-xs font-medium fill-slate-700"
          >
            {city.name}
          </text>
        </motion.g>
      ))}
    </svg>
  );

  return (
    <section className="py-16 bg-white">
      <div className="container-custom section-padding">
        {/* Section Header */}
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
            Service Areas
          </motion.p>
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl font-poppins font-bold text-slate-800 mt-2"
          >
            Nationwide <span className="text-gradient">Coverage</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-slate-600 mt-4 max-w-2xl mx-auto"
          >
            We provide our services across 500+ cities in India. Wherever you need to move, we're there.
          </motion.p>
        </motion.div>

        {/* Map and Cities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl p-8 shadow-2xl">
              <div className="absolute top-4 left-4 bg-white rounded-lg px-3 py-2 shadow-lg">
                <div className="flex items-center space-x-2">
                  <Globe className="w-5 h-5 text-primary-1000" />
                  <span className="font-semibold text-primary-1000">India Map</span>
                </div>
              </div>
              <div className="h-96 overflow-hidden rounded-xl">
                <IndiaMap />
              </div>
            </div>
          </motion.div>

          {/* Cities List */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-r from-primary-1000 to-primary-700 rounded-xl p-6 text-white"
            >
              <div className="flex items-center space-x-3">
                <Navigation className="w-8 h-8" />
                <div>
                  <h3 className="text-xl font-poppins font-bold">GPS Tracking Available</h3>
                  <p className="text-primary-200 text-sm">
                    Track your shipment in real-time across all our service areas.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="space-y-4"
            >
              <h4 className="text-lg font-poppins font-semibold text-slate-800">
                Major Cities We Serve
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {coverageAreas.slice(0, 8).map((area, index) => (
                  <motion.div
                    key={area.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="flex items-center space-x-2 text-slate-600 hover:text-primary-1000 transition-colors duration-300"
                  >
                    <MapPin className="w-4 h-4 text-primary-1000" />
                    <span>{area.city}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-slate-50 rounded-xl p-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">500+</span>
                </div>
                <div>
                  <p className="font-semibold text-slate-800">Cities Covered</p>
                  <p className="text-sm text-slate-500">Across all major states in India</p>
                </div>
              </div>
              <p className="text-slate-600 text-sm">
                From metropolitan cities to smaller towns, we have the infrastructure and 
                expertise to handle moves anywhere in India.
              </p>
            </motion.div>

            <motion.div variants={itemVariants}>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <a href="/coverage" className="btn-primary inline-block">
                  View All Service Areas
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
