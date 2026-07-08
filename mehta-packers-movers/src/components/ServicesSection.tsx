import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { services } from '../data/services';
import { 
  Home, 
  Building2, 
  MapPin, 
  Globe2, 
  Car, 
  Bike, 
  Package, 
  Truck, 
  Warehouse 
} from 'lucide-react';

const serviceIcons: Record<string, JSX.Element> = {
  'Home': <Home className="w-8 h-8" />,
  'Building2': <Building2 className="w-8 h-8" />,
  'MapPin': <MapPin className="w-8 h-8" />,
  'Globe2': <Globe2 className="w-8 h-8" />,
  'Car': <Car className="w-8 h-8" />,
  'Bike': <Bike className="w-8 h-8" />,
  'Package': <Package className="w-8 h-8" />,
  'Truck': <Truck className="w-8 h-8" />,
  'Warehouse': <Warehouse className="w-8 h-8" />,
};

export default function ServicesSection() {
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
    <section className="py-16 bg-slate-50">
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
            Our Services
          </motion.p>
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl font-poppins font-bold text-slate-800 mt-2"
          >
            Comprehensive <span className="text-gradient">Relocation Services</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-slate-600 mt-4 max-w-2xl mx-auto"
          >
            We offer a wide range of professional moving services to meet all your relocation needs.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              whileHover={{ scale: 1.03, translateY: -5 }}
              className="card group cursor-pointer"
            >
              <Link to={`/services/${service.slug}`} className="block">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl text-primary-1000">
                      {serviceIcons[service.icon]}
                    </span>
                  </div>
                  <span className="text-xs bg-primary-1000 text-white px-2 py-1 rounded-full font-medium">
                    Service #{service.id}
                  </span>
                </div>
                <h3 className="text-xl font-poppins font-semibold text-slate-800 mb-2 group-hover:text-primary-1000 transition-colors duration-300">
                  {service.name}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <div className="flex items-center text-primary-1000 font-medium text-sm">
                  <span>Learn More</span>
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

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link to="/services" className="btn-primary inline-block">
              View All Services
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
