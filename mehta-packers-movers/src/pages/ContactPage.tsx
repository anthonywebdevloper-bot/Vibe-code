import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  Send,
  CheckCircle,
  XCircle,
  User,
  MessageSquare
} from 'lucide-react';
import { contactInfo } from '../data/navigation';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ success: boolean; message: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setSubmitStatus({
        success: true,
        message: 'Thank you for your message! We will get back to you within 24 hours.',
      });
      reset();
    } catch (error) {
      setSubmitStatus({
        success: false,
        message: 'Something went wrong. Please try again later.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
              Contact Us
            </motion.p>
            <motion.h1
              variants={itemVariants}
              className="text-3xl md:text-5xl font-poppins font-bold text-white mt-2"
            >
              Get in Touch
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-primary-200 mt-4 text-lg max-w-3xl mx-auto"
            >
              We're here to help! Contact us for any questions, quotes, or to book your move. 
              Our team is ready to assist you.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white">
        <div className="container-custom section-padding">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
          >
            {/* Phone */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02, translateY: -5 }}
              className="text-center p-6 bg-slate-50 rounded-xl"
            >
              <div className="w-16 h-16 bg-primary-1000 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-poppins font-semibold text-slate-800 mb-2">
                Phone
              </h3>
              <p className="text-slate-600 mb-3">{contactInfo.phone}</p>
              <a
                href={`tel:${contactInfo.phone}`}
                className="text-primary-1000 font-medium text-sm hover:underline"
              >
                Call Now
              </a>
            </motion.div>

            {/* Email */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02, translateY: -5 }}
              className="text-center p-6 bg-slate-50 rounded-xl"
            >
              <div className="w-16 h-16 bg-orange-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-poppins font-semibold text-slate-800 mb-2">
                Email
              </h3>
              <p className="text-slate-600 mb-3">{contactInfo.email}</p>
              <a
                href={`mailto:${contactInfo.email}`}
                className="text-primary-1000 font-medium text-sm hover:underline"
              >
                Send Email
              </a>
            </motion.div>

            {/* Address */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02, translateY: -5 }}
              className="text-center p-6 bg-slate-50 rounded-xl"
            >
              <div className="w-16 h-16 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-poppins font-semibold text-slate-800 mb-2">
                Address
              </h3>
              <p className="text-slate-600 mb-3">{contactInfo.address}</p>
              <a
                href="https://www.google.com/maps"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-1000 font-medium text-sm hover:underline"
              >
                View on Map
              </a>
            </motion.div>
          </motion.div>

          {/* Working Hours */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center space-x-2 bg-slate-100 px-6 py-3 rounded-xl"
            >
              <Clock className="w-5 h-5 text-primary-1000" />
              <span className="font-medium text-slate-800">{contactInfo.workingHours}</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 bg-slate-50">
        <div className="container-custom section-padding">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <motion.div
              variants={itemVariants}
              className="text-center mb-8"
            >
              <p className="text-primary-1000 font-semibold text-sm uppercase tracking-wider">
                Contact Form
              </p>
              <h2 className="text-3xl font-poppins font-bold text-slate-800 mt-2">
                Send Us a Message
              </h2>
              <p className="text-slate-600 mt-4">
                Fill out the form below and our team will get back to you as soon as possible.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-white rounded-2xl shadow-2xl p-8"
            >
              {submitStatus ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`text-center p-8 rounded-xl ${
                    submitStatus.success ? 'bg-green-50' : 'bg-red-50'
                  }`}
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                    submitStatus.success ? 'bg-green-100' : 'bg-red-100'
                  }" >
                    {submitStatus.success ? (
                      <CheckCircle className="w-8 h-8 text-green-500" />
                    ) : (
                      <XCircle className="w-8 h-8 text-red-500" />
                    )}
                  </div>
                  <h3 className={`text-xl font-poppins font-semibold mb-2 ${
                    submitStatus.success ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {submitStatus.success ? 'Success!' : 'Error'}
                  </h3>
                  <p className="text-slate-600">{submitStatus.message}</p>
                  <motion.button
                    onClick={() => setSubmitStatus(null)}
                    className="mt-6 btn-primary inline-flex items-center space-x-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>Send Another Message</span>
                  </motion.button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <motion.div variants={itemVariants} className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <User className="w-5 h-5 text-slate-400" />
                      </div>
                      <input
                        type="text"
                        {...register('name', { required: 'Name is required' })}
                        placeholder="Your Name *"
                        className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-1000 focus:border-primary-1000 transition-all duration-300"
                      />
                      {errors.name && (
                        <p className="mt-1 text-red-500 text-sm">{errors.name.message}</p>
                      )}
                    </motion.div>

                    {/* Email */}
                    <motion.div variants={itemVariants} className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Mail className="w-5 h-5 text-slate-400" />
                      </div>
                      <input
                        type="email"
                        {...register('email', {
                          required: 'Email is required',
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Please enter a valid email address',
                          },
                        })}
                        placeholder="Your Email *"
                        className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-1000 focus:border-primary-1000 transition-all duration-300"
                      />
                      {errors.email && (
                        <p className="mt-1 text-red-500 text-sm">{errors.email.message}</p>
                      )}
                    </motion.div>

                    {/* Phone */}
                    <motion.div variants={itemVariants} className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Phone className="w-5 h-5 text-slate-400" />
                      </div>
                      <input
                        type="tel"
                        {...register('phone', {
                          required: 'Phone number is required',
                          pattern: {
                            value: /^[0-9]{10}$/,
                            message: 'Please enter a valid 10-digit phone number',
                          },
                        })}
                        placeholder="Your Phone *"
                        className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-1000 focus:border-primary-1000 transition-all duration-300"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-red-500 text-sm">{errors.phone.message}</p>
                      )}
                    </motion.div>

                    {/* Subject */}
                    <motion.div variants={itemVariants} className="relative">
                      <select
                        {...register('subject', { required: 'Subject is required' })}
                        className="w-full pl-4 pr-10 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-1000 focus:border-primary-1000 transition-all duration-300 appearance-none bg-white"
                      >
                        <option value="">Select Subject *</option>
                        <option value="quote">Get a Quote</option>
                        <option value="booking">Book a Move</option>
                        <option value="tracking">Tracking Inquiry</option>
                        <option value="general">General Inquiry</option>
                        <option value="feedback">Feedback</option>
                      </select>
                      {errors.subject && (
                        <p className="mt-1 text-red-500 text-sm">{errors.subject.message}</p>
                      )}
                    </motion.div>
                  </div>

                  {/* Message */}
                  <motion.div variants={itemVariants} className="relative">
                    <div className="absolute top-4 left-4 pointer-events-none">
                      <MessageSquare className="w-5 h-5 text-slate-400" />
                    </div>
                    <textarea
                      {...register('message', { required: 'Message is required' })}
                      placeholder="Your Message *"
                      rows={5}
                      className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-1000 focus:border-primary-1000 transition-all duration-300 resize-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-red-500 text-sm">{errors.message.message}</p>
                    )}
                  </motion.div>

                  {/* Submit Button */}
                  <motion.div variants={itemVariants} className="text-center">
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary inline-flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>Send Message</span>
                        </>
                      )}
                    </motion.button>
                  </motion.div>

                  <motion.p
                    variants={itemVariants}
                    className="text-center text-slate-500 text-sm"
                  >
                    Your information is secure and will not be shared with third parties.
                  </motion.p>
                </form>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-white">
        <div className="container-custom section-padding">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <motion.h2
              variants={itemVariants}
              className="text-2xl font-poppins font-bold text-slate-800 mb-4 text-center"
            >
              Our Location
            </motion.h2>
            <motion.div
              variants={itemVariants}
              className="bg-slate-100 rounded-2xl overflow-hidden shadow-xl"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878459418!3d40.74844097932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1635947582507!5m2!1sen!2sus"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mehta Packers & Movers Location"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Social Media */}
      <section className="py-16 bg-slate-50">
        <div className="container-custom section-padding">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.h2
              variants={itemVariants}
              className="text-2xl font-poppins font-bold text-slate-800 mb-4"
            >
              Connect With Us
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-slate-600 mb-8"
            >
              Follow us on social media for the latest updates, tips, and special offers.
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="flex justify-center space-x-4"
            >
              {[
                { name: 'Facebook', url: 'https://facebook.com/mehtapackersmovers', icon: 'Facebook' },
                { name: 'Twitter', url: 'https://twitter.com/mehtapackers', icon: 'Twitter' },
                { name: 'Instagram', url: 'https://instagram.com/mehtapackersmovers', icon: 'Instagram' },
                { name: 'LinkedIn', url: 'https://linkedin.com/company/mehta-packers-movers', icon: 'LinkedIn' },
                { name: 'YouTube', url: 'https://youtube.com/mehtapackersmovers', icon: 'Youtube' },
              ].map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg hover:bg-primary-1000 hover:text-white transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <span className="text-xl">{social.icon}</span>
                </motion.a>
              ))}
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
              Contact us today for a free quote and let us make your move stress-free.
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <a
                  href={`tel:${contactInfo.phone}`}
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
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/quote"
                  className="bg-white text-primary-1000 px-6 py-3 rounded-lg hover:bg-slate-100 transition-all duration-300 ease-out transform hover:scale-105 shadow-lg hover:shadow-xl inline-block"
                >
                  Get Quote
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
