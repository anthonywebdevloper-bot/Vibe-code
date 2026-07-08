import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { IndianRupee, CheckCircle, XCircle, Info, Calculator } from 'lucide-react';

export default function PricingPage() {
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

  const pricingPlans = [
    {
      id: 1,
      name: 'Local Shifting',
      description: 'Perfect for moves within the same city',
      price: '₹5,000',
      priceNote: 'starting from',
      features: [
        '1-2 BHK Home',
        'Within 20 km distance',
        'Basic packing included',
        '1 truck + 2 labor',
        'Same day service',
        'Insurance available',
      ],
      excluded: ['Long distance', 'Storage', 'Special items'],
      popular: false,
    },
    {
      id: 2,
      name: 'Standard Pack',
      description: 'Most popular choice for intercity moves',
      price: '₹15,000',
      priceNote: 'starting from',
      features: [
        '2-3 BHK Home',
        'Up to 500 km distance',
        'Professional packing',
        '1 truck + 4 labor',
        '2-3 days delivery',
        'Full insurance coverage',
        'GPS tracking',
        'Unpacking assistance',
      ],
      excluded: ['Storage', 'Special handling'],
      popular: true,
    },
    {
      id: 3,
      name: 'Premium Pack',
      description: 'Complete solution for large homes and offices',
      price: '₹30,000',
      priceNote: 'starting from',
      features: [
        '3-4 BHK Home / Office',
        'Up to 1000 km distance',
        'Premium packing materials',
        '2 trucks + 6 labor',
        '3-5 days delivery',
        'Full insurance coverage',
        'GPS tracking',
        'Unpacking & arrangement',
        'Storage included (7 days)',
        'Dedicated move coordinator',
      ],
      excluded: [],
      popular: false,
    },
    {
      id: 4,
      name: 'Custom Plan',
      description: 'Tailored to your specific requirements',
      price: 'Get Quote',
      priceNote: 'personalized pricing',
      features: [
        'Any size home or office',
        'Any distance',
        'Custom packing solutions',
        'Flexible scheduling',
        'Special item handling',
        'Storage options available',
        'Dedicated support',
        'Priority service',
      ],
      excluded: [],
      popular: false,
    },
  ];

  const additionalServices = [
    {
      name: 'Packing Only',
      price: '₹2,000 - ₹8,000',
      description: 'Professional packing services for your belongings',
    },
    {
      name: 'Loading & Unloading',
      price: '₹1,500 - ₹5,000',
      description: 'Labor services for loading and unloading',
    },
    {
      name: 'Car Transportation',
      price: '₹8,000 - ₹20,000',
      description: 'Safe transportation for your vehicle',
    },
    {
      name: 'Bike Transportation',
      price: '₹3,000 - ₹8,000',
      description: 'Secure bike transportation services',
    },
    {
      name: 'Storage (per month)',
      price: '₹2,000 - ₹10,000',
      description: 'Secure storage facilities for your belongings',
    },
    {
      name: 'Insurance',
      price: '1-3% of value',
      description: 'Comprehensive insurance coverage',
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
              Pricing
            </motion.p>
            <motion.h1
              variants={itemVariants}
              className="text-3xl md:text-5xl font-poppins font-bold text-white mt-2"
            >
              Transparent & Affordable Pricing
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-primary-200 mt-4 text-lg max-w-3xl mx-auto"
            >
              We believe in transparent pricing with no hidden charges. Get a free quote tailored to your needs.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Plans */}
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
              Our Plans
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="text-3xl md:text-4xl font-poppins font-bold text-slate-800 mt-2"
            >
              Choose Your Perfect Plan
            </motion.h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {pricingPlans.map((plan) => (
              <motion.div
                key={plan.id}
                variants={itemVariants}
                whileHover={{ scale: 1.03, translateY: -5 }}
                className={`card relative ${
                  plan.popular ? 'border-2 border-primary-1000 shadow-2xl' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary-1000 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-xl font-poppins font-bold text-slate-800 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-slate-500 text-sm mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center space-x-2">
                    <span className="text-4xl font-bold text-primary-1000">
                      {plan.price}
                    </span>
                    <span className="text-slate-500 text-sm">{plan.priceNote}</span>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-4 mb-6">
                  <h4 className="font-semibold text-slate-800 mb-3 flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                    Includes
                  </h4>
                  <ul className="space-y-2">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-slate-600 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {plan.excluded.length > 0 && (
                  <div className="border-t border-slate-200 pt-4 mb-6">
                    <h4 className="font-semibold text-slate-800 mb-3 flex items-center">
                      <XCircle className="w-5 h-5 text-red-500 mr-2" />
                      Excludes
                    </h4>
                    <ul className="space-y-2">
                      {plan.excluded.map((item, index) => (
                        <li key={index} className="flex items-center text-slate-600 text-sm">
                          <XCircle className="w-4 h-4 text-red-500 mr-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  {plan.id === 4 ? (
                    <Link
                      to="/quote"
                      className="block w-full text-center bg-primary-1000 text-white py-3 rounded-lg font-semibold hover:bg-primary-800 transition-colors duration-300"
                    >
                      Get Custom Quote
                    </Link>
                  ) : (
                    <Link
                      to="/quote"
                      className="block w-full text-center bg-primary-1000 text-white py-3 rounded-lg font-semibold hover:bg-primary-800 transition-colors duration-300"
                    >
                      Get Quote
                    </Link>
                  )}
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <p className="text-slate-600 mb-4">
              Not sure which plan is right for you?
            </p>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link to="/quote" className="btn-primary inline-block">
                Get Personalized Quote
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Additional Services */}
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
              Add-Ons
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="text-3xl font-poppins font-bold text-slate-800 mt-2"
            >
              Additional Services
            </motion.h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {additionalServices.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02, translateY: -5 }}
                className="card"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-poppins font-semibold text-slate-800">
                      {service.name}
                    </h3>
                    <p className="text-slate-500 text-sm mt-1">{service.description}</p>
                  </div>
                  <span className="text-2xl font-bold text-primary-1000">
                    {service.price}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Price Calculator */}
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
                  src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop"
                  alt="Price Calculator"
                  className="w-full h-96 object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-2xl font-poppins font-bold text-white">
                    Calculate Your Move
                  </h3>
                  <p className="text-white/90">
                    Get an instant estimate for your move.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="space-y-6"
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                  <Calculator className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-poppins font-bold text-slate-800">
                    Price Calculator
                  </h2>
                  <p className="text-slate-600">
                    Estimate the cost of your move in minutes.
                  </p>
                </div>
              </div>

              <p className="text-slate-600 leading-relaxed">
                Our pricing calculator helps you get a rough estimate of your moving costs. 
                Please note that this is an approximation and the actual price may vary based 
                on various factors. For an accurate quote, we recommend scheduling a free on-site survey.
              </p>

              <div className="space-y-4 pt-4">
                {[
                  'Enter your pickup and destination locations',
                  'Select the size of your home or office',
                  'Choose the services you need',
                  'Get an instant estimate',
                ].map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-3"
                  >
                    <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-sm">{index + 1}</span>
                    </div>
                    <p className="text-slate-600">{step}</p>
                  </motion.div>
                ))}
              </div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link to="/quote" className="btn-primary inline-block">
                  Use Price Calculator
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Pricing FAQ */}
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
              FAQ
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="text-3xl font-poppins font-bold text-slate-800 mt-2"
            >
              Pricing Questions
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
                question: 'How is the pricing calculated?',
                answer: 'Our pricing is based on various factors including distance, volume of goods, type of items, packing requirements, and additional services needed.',
              },
              {
                question: 'Are there any hidden charges?',
                answer: 'No, we believe in transparent pricing. The quote we provide includes all charges. There are no hidden fees.',
              },
              {
                question: 'Do you offer discounts?',
                answer: 'Yes, we offer discounts for bulk moves, corporate clients, and during off-peak seasons. Contact us for details.',
              },
              {
                question: 'What payment methods do you accept?',
                answer: 'We accept cash, bank transfers, UPI payments, and credit/debit cards. Payment terms are flexible based on the service.',
              },
              {
                question: 'Is insurance included in the price?',
                answer: 'Basic insurance is included in most of our plans. You can opt for additional coverage at an extra cost.',
              },
              {
                question: 'Can I get a discount for advance booking?',
                answer: 'Yes, booking in advance can help you secure better rates. Contact us for advance booking discounts.',
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <h3 className="font-poppins font-semibold text-slate-800 mb-2 flex items-start">
                  <Info className="w-5 h-5 text-primary-1000 mr-2 flex-shrink-0 mt-0.5" />
                  {faq.question}
                </h3>
                <p className="text-slate-600 text-sm pl-7">{faq.answer}</p>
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
              Ready to Get Your Quote?
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-primary-200 mt-4 text-lg"
            >
              Contact us today for a personalized quote based on your specific requirements.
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
