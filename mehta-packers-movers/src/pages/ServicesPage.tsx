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

interface ServiceDetail {
  features: string[];
  description: string;
  image: string;
}

const serviceDetails: Record<string, ServiceDetail> = {
  'home-relocation': {
    features: [
      'Professional packing of all household items',
      'Safe and secure transportation',
      'Insurance coverage for all belongings',
      'Loading and unloading services',
      'Unpacking and arrangement assistance',
      '24/7 customer support',
    ],
    description: 'Our home relocation service ensures a smooth and stress-free move for you and your family. We handle everything from packing to unpacking, so you can focus on settling into your new home.',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop',
  },
  'office-relocation': {
    features: [
      'Minimal downtime for your business',
      'Specialized equipment for office furniture',
      'IT equipment and server relocation',
      'Confidential document handling',
      'Weekend and after-hours moves available',
      'Complete setup at new location',
    ],
    description: 'We understand that time is money for your business. Our office relocation service is designed to minimize disruption and ensure your business is up and running in the new location as quickly as possible.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop',
  },
  'local-shifting': {
    features: [
      'Fast and efficient local moves',
      'Hourly rate options available',
      'Same-day service possible',
      'Small and large moves handled',
      'No hidden charges',
      'Professional packing available',
    ],
    description: 'Moving within the same city? Our local shifting service is perfect for you. We provide fast, affordable, and reliable moving services for local relocations.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
  },
  'intercity-shifting': {
    features: [
      'Nationwide coverage',
      'GPS tracking for all vehicles',
      'Door-to-door service',
      'Insurance coverage included',
      'Regular status updates',
      'Dedicated move coordinator',
    ],
    description: 'Moving to a different city? Our intercity shifting service ensures your belongings reach your new home safely and on time, no matter the distance.',
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop',
  },
  'car-transportation': {
    features: [
      'Open and closed carrier options',
      'Door-to-door delivery',
      'Full insurance coverage',
      'Single and multiple vehicle transport',
      'Real-time tracking',
      'Professional drivers',
    ],
    description: 'Your car is valuable, and we treat it with the utmost care. Our car transportation service ensures your vehicle arrives at its destination in pristine condition.',
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop',
  },
  'bike-transportation': {
    features: [
      'Specialized bike carriers',
      'Protective packing',
      'Door-to-door service',
      'Insurance coverage',
      'Single and bulk transport',
      'Real-time tracking',
    ],
    description: 'Whether it is a scooter or a high-end motorcycle, we provide safe and reliable bike transportation services across India.',
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&h=400&fit=crop',
  },
  'packing-services': {
    features: [
      'High-quality packing materials',
      'Trained packing professionals',
      'Custom packing solutions',
      'Fragile item specialization',
      'Room-by-room packing',
      'Unpacking services available',
    ],
    description: 'Proper packing is the key to a successful move. Our professional packing service ensures all your belongings are protected during transit.',
    image: 'https://images.unsplash.com/photo-1576137442832-699106399a80?w=600&h=400&fit=crop',
  },
  'loading-unloading': {
    features: [
      'Experienced loading crew',
      'Proper equipment and tools',
      'Safe handling of all items',
      'Efficient loading techniques',
      'Space optimization',
      'Damage prevention',
    ],
    description: 'Our professional loading and unloading service ensures your belongings are handled with care and efficiency, preventing damage during the move.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
  },
  'storage-warehousing': {
    features: [
      'Secure storage facilities',
      '24/7 security and surveillance',
      'Climate-controlled options',
      'Short-term and long-term storage',
      'Inventory management',
      'Easy access to your items',
    ],
    description: 'Need temporary storage for your belongings? Our secure warehousing facilities provide safe and convenient storage solutions for any duration.',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop',
  },
};

export default function ServicesPage() {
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
              Our Services
            </motion.p>
            <motion.h1
              variants={itemVariants}
              className="text-3xl md:text-5xl font-poppins font-bold text-white mt-2"
            >
              Comprehensive Relocation Services
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-primary-200 mt-4 text-lg max-w-3xl mx-auto"
            >
              We offer a wide range of professional moving services to meet all your relocation needs.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="container-custom section-padding">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((service) => (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{ scale: 1.03, translateY: -5 }}
                className="card group"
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
        </div>
      </section>

      {/* Service Categories */}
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
              Categories
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="text-3xl md:text-4xl font-poppins font-bold text-slate-800 mt-2"
            >
              Our Service Categories
            </motion.h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {[
              {
                id: 1,
                title: 'Residential Moving',
                description: 'Complete home shifting solutions for families and individuals.',
                services: ['Home Relocation', 'Local Shifting', 'Intercity Shifting'],
                image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=250&fit=crop',
              },
              {
                id: 2,
                title: 'Commercial Moving',
                description: 'Professional office and business relocation services.',
                services: ['Office Relocation', 'Corporate Moving', 'Industrial Shifting'],
                image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=250&fit=crop',
              },
              {
                id: 3,
                title: 'Vehicle Transportation',
                description: 'Safe and reliable transportation for all types of vehicles.',
                services: ['Car Transportation', 'Bike Transportation'],
                image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=250&fit=crop',
              },
              {
                id: 4,
                title: 'Specialized Services',
                description: 'Additional services to meet your specific needs.',
                services: ['Packing Services', 'Loading & Unloading', 'Storage & Warehousing'],
                image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=250&fit=crop',
              },
            ].map((category) => (
              <motion.div
                key={category.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
                  <div>
                    <h3 className="text-xl font-poppins font-semibold text-slate-800 mb-2">
                      {category.title}
                    </h3>
                    <p className="text-slate-600 text-sm mb-4">{category.description}</p>
                    <ul className="space-y-2">
                      {category.services.map((service, index) => (
                        <li key={index} className="flex items-center space-x-2 text-slate-600">
                          <span className="w-2 h-2 bg-primary-1000 rounded-full" />
                          <span className="text-sm">{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="hidden md:block">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-32 object-cover rounded-xl"
                      loading="lazy"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-16 bg-white">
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
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop"
                  alt="Professional Services"
                  className="w-full h-96 object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-2xl font-poppins font-bold text-white">
                    Quality You Can Trust
                  </h3>
                  <p className="text-white/90">
                    Professional services with a personal touch.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-poppins font-bold text-slate-800">
                Why Choose Our Services
              </h2>
              <p className="text-slate-600 leading-relaxed">
                At Mehta Packers & Movers, we understand that every move is unique. That is why we offer customized solutions tailored to your specific needs. Whether you are moving across the street or across the country, we have the expertise and resources to make your move a success.
              </p>
              
              <div className="space-y-4 pt-4">
                {[
                  {
                    title: 'Experienced Professionals',
                    description: 'Our team has years of experience in the moving industry.',
                  },
                  {
                    title: 'Quality Equipment',
                    description: 'We use modern vehicles and equipment for safe transportation.',
                  },
                  {
                    title: 'Customer Focus',
                    description: 'Your satisfaction is our top priority.',
                  },
                  {
                    title: 'Competitive Pricing',
                    description: 'We offer the best value for your money.',
                  },
                ].map((item, index) => (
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
                      <p className="font-semibold text-slate-800">{item.title}</p>
                      <p className="text-slate-600 text-sm">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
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
              Ready to Move?
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-primary-200 mt-4 text-lg"
            >
              Contact us today for a free quote and let us handle your move with care.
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

export { serviceDetails };
