import { motion } from 'framer-motion';
import { CheckCircle, ShieldCheck, Clock, Tag, Users, PackageCheck } from 'lucide-react';
import { trustFeatures } from '../data/stats';
import { containerVariants, itemVariants, easeOut } from '../config/animations';

export default function AboutSection() {
  const features = [
    {
      id: 1,
      title: '15+ Years Experience',
      description: 'With over 15 years in the industry, we have the expertise to handle all types of moves.',
      icon: <ShieldCheck className="w-6 h-6 text-primary-1000" />,
    },
    {
      id: 2,
      title: 'Professional Team',
      description: 'Our trained and experienced staff ensure your belongings are handled with care.',
      icon: <Users className="w-6 h-6 text-primary-1000" />,
    },
    {
      id: 3,
      title: 'Safe Packing',
      description: 'We use high-quality packing materials to protect your items during transit.',
      icon: <PackageCheck className="w-6 h-6 text-primary-1000" />,
    },
    {
      id: 4,
      title: 'On-Time Delivery',
      description: 'We guarantee timely delivery of your belongings to your new location.',
      icon: <Clock className="w-6 h-6 text-primary-1000" />,
    },
    {
      id: 5,
      title: 'Affordable Pricing',
      description: 'Competitive pricing with no hidden charges for all our services.',
      icon: <Tag className="w-6 h-6 text-primary-1000" />,
    },
    {
      id: 6,
      title: '24/7 Support',
      description: 'Our customer support team is available round the clock to assist you.',
      icon: <CheckCircle className="w-6 h-6 text-primary-1000" />,
    },
  ];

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
            Why Choose Us
          </motion.p>
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl font-poppins font-bold text-slate-800 mt-2"
          >
            Why Choose <span className="text-gradient">Mehta Packers & Movers?</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-slate-600 mt-4 max-w-3xl mx-auto"
          >
            Mehta Packers & Movers is your trusted partner for all relocation needs. 
            With years of experience and a commitment to excellence, we provide 
            professional moving services that you can rely on.
          </motion.p>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: easeOut }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop"
                alt="Professional movers team"
                className="w-full h-96 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              
              {/* Experience Badge */}
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                <p className="text-3xl font-bold text-primary-1000">15+</p>
                <p className="text-sm text-slate-600">Years of Experience</p>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.p
              variants={itemVariants}
              className="text-slate-600 leading-relaxed"
            >
              At Mehta Packers & Movers, we understand that moving can be a stressful experience. 
              That is why we are dedicated to making your relocation as smooth and hassle-free as possible. 
              Our team of professionals is trained to handle your belongings with the utmost care.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-slate-600 leading-relaxed"
            >
              We offer comprehensive moving solutions including packing, loading, transportation, 
              unloading, and unpacking. Whether you are moving locally or across the country, we have got you covered.
            </motion.p>

            {/* Features Grid */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4"
            >
              {features.map((feature) => (
                <motion.div
                  key={feature.id}
                  whileHover={{ scale: 1.02, translateY: -2 }}
                  className="flex items-start space-x-3 p-4 bg-slate-50 rounded-xl"
                >
                  <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">{feature.title}</p>
                    <p className="text-sm text-slate-500">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div variants={itemVariants}>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <a href="/about" className="btn-primary inline-block">
                  Learn More About Us
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Trust Features */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16 pt-12 border-t border-slate-200"
        >
          <motion.h3
            variants={itemVariants}
            className="text-2xl font-poppins font-bold text-center text-slate-800 mb-8"
          >
            Why Customers Trust Us
          </motion.h3>
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4"
          >
            {trustFeatures.map((feature) => (
              <motion.div
                key={feature.id}
                whileHover={{ scale: 1.05, translateY: -5 }}
                className="text-center p-4 bg-slate-50 rounded-xl"
              >
                <div className="w-12 h-12 bg-primary-1000 rounded-xl flex items-center justify-center mx-auto mb-3">
                  {feature.icon}
                </div>
                <p className="text-sm font-medium text-slate-700">{feature.title}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
