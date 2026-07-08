import QuoteForm from '../components/QuoteForm';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Calculator, 
  Clock, 
  ShieldCheck,
  Truck,
  Package,
  Home
} from 'lucide-react';

export default function QuotePage() {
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
              Get a Quote
            </motion.p>
            <motion.h1
              variants={itemVariants}
              className="text-3xl md:text-5xl font-poppins font-bold text-white mt-2"
            >
              Free Moving Quote
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-primary-200 mt-4 text-lg max-w-3xl mx-auto"
            >
              Get a personalized quote for your move in minutes. Fill out our simple form and 
              our team will contact you with a competitive price.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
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
              Why Get a Quote
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="text-3xl font-poppins font-bold text-slate-800 mt-2"
            >
              Benefits of Our Free Quote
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
                title: 'Accurate Pricing',
                description: 'Get a precise quote based on your specific requirements and needs.',
                icon: <Calculator className="w-8 h-8 text-primary-1000" />,
              },
              {
                id: 2,
                title: 'No Obligation',
                description: 'Our quotes are free and come with no obligation to book our services.',
                icon: <ShieldCheck className="w-8 h-8 text-green-500" />,
              },
              {
                id: 3,
                title: 'Quick Response',
                description: 'Receive your quote within 24 hours of submitting your request.',
                icon: <Clock className="w-8 h-8 text-orange-500" />,
              },
              {
                id: 4,
                title: 'Customized Solutions',
                description: 'We tailor our services to meet your unique moving requirements.',
                icon: <Package className="w-8 h-8 text-blue-500" />,
              },
              {
                id: 5,
                title: 'Transparent Pricing',
                description: 'No hidden charges or surprises. What we quote is what you pay.',
                icon: <Home className="w-8 h-8 text-purple-500" />,
              },
              {
                id: 6,
                title: 'Professional Service',
                description: 'Our experienced team provides reliable and professional moving services.',
                icon: <Truck className="w-8 h-8 text-red-500" />,
              },
            ].map((benefit) => (
              <motion.div
                key={benefit.id}
                variants={itemVariants}
                whileHover={{ scale: 1.03, translateY: -5 }}
                className="card text-center"
              >
                <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-poppins font-semibold text-slate-800 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-slate-600 text-sm">{benefit.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Quote Form */}
      <QuoteForm />

      {/* How It Works */}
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
              Process
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="text-3xl font-poppins font-bold text-slate-800 mt-2"
            >
              How It Works
            </motion.h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                id: 1,
                step: '01',
                title: 'Fill Out Form',
                description: 'Complete our simple online form with your moving details.',
              },
              {
                id: 2,
                step: '02',
                title: 'Receive Quote',
                description: 'Get a personalized quote via email or phone within 24 hours.',
              },
              {
                id: 3,
                step: '03',
                title: 'Book Your Move',
                description: 'Confirm your booking and schedule your move at your convenience.',
              },
            ].map((step) => (
              <motion.div
                key={step.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary-1000 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">{step.step}</span>
                </div>
                <h3 className="text-xl font-poppins font-semibold text-slate-800 mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-600">{step.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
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
              Testimonials
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="text-3xl font-poppins font-bold text-slate-800 mt-2"
            >
              What Our Customers Say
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
                name: 'Rajesh Kumar',
                city: 'Mumbai',
                review: 'Got a quote within hours and the pricing was very competitive. The team was professional and the move went smoothly.',
                rating: 5,
              },
              {
                id: 2,
                name: 'Priya Sharma',
                city: 'Delhi',
                review: 'The quote process was simple and transparent. No hidden charges, and the service was excellent.',
                rating: 5,
              },
              {
                id: 3,
                name: 'Amit Patel',
                city: 'Bengaluru',
                review: 'Very happy with the quote I received. It was accurate and the team delivered exactly what was promised.',
                rating: 5,
              },
            ].map((testimonial) => (
              <motion.div
                key={testimonial.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02, translateY: -5 }}
                className="card"
              >
                <div className="flex text-orange-500 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className={`text-xl ${
                        star <= testimonial.rating ? 'fill-orange-500' : ''
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-slate-600 text-sm italic mb-4">
                  "{testimonial.review}"
                </p>
                <div className="border-t border-slate-200 pt-3">
                  <p className="font-semibold text-slate-800">{testimonial.name}</p>
                  <p className="text-slate-500 text-sm">{testimonial.city}</p>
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
              Ready to Get Your Quote?
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-primary-200 mt-4 text-lg"
            >
              Fill out the form above or contact us directly for a personalized quote.
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <a
                  href="tel:+919876543210"
                  className="btn-secondary inline-block"
                >
                  Call Now
                </a>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-all duration-300 ease-out transform hover:scale-105 shadow-lg hover:shadow-xl inline-block"
                >
                  WhatsApp
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
