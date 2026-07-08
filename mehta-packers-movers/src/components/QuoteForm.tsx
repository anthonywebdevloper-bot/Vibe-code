import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  MessageSquare,
  Send,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { contactInfo } from '../data/navigation';

interface QuoteFormData {
  fullName: string;
  mobile: string;
  email: string;
  pickupCity: string;
  destinationCity: string;
  houseSize: string;
  movingDate: string;
  message: string;
}

const houseSizeOptions = [
  { value: '1bhk', label: '1 BHK' },
  { value: '2bhk', label: '2 BHK' },
  { value: '3bhk', label: '3 BHK' },
  { value: '4bhk', label: '4 BHK+' },
  { value: 'villa', label: 'Villa' },
  { value: 'office', label: 'Office' },
];

export default function QuoteForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ success: boolean; message: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<QuoteFormData>();

  const onSubmit = async (data: QuoteFormData) => {
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setSubmitStatus({
        success: true,
        message: 'Thank you for your request! Our team will contact you within 24 hours.',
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
    <section className="py-16 bg-gradient-to-br from-primary-1000 to-primary-800">
      <div className="container-custom section-padding">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <motion.div
            variants={itemVariants}
            className="text-center mb-8"
          >
            <p className="text-primary-200 font-semibold text-sm uppercase tracking-wider">
              Get a Free Quote
            </p>
            <h2 className="text-3xl md:text-4xl font-poppins font-bold text-white mt-2">
              Request Your Free Moving Quote
            </h2>
            <p className="text-primary-200 mt-4">
              Fill out the form below and our team will contact you with a customized quote 
              within 24 hours.
            </p>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
          >
            <a
              href={`tel:${contactInfo.phone}`}
              className="flex items-center justify-center space-x-2 bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-xl hover:bg-white/20 transition-all duration-300"
            >
              <Phone className="w-5 h-5" />
              <span>{contactInfo.phone}</span>
            </a>
            <a
              href={`https://wa.me/${contactInfo.whatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 bg-green-500 text-white px-6 py-3 rounded-xl hover:bg-green-600 transition-all duration-300"
            >
              <MessageSquare className="w-5 h-5" />
              <span>WhatsApp Quote</span>
            </a>
          </motion.div>

          {/* Form */}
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
                  <span>Request Another Quote</span>
                </motion.button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Form Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <motion.div variants={itemVariants} className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User className="w-5 h-5 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      {...register('fullName', { required: 'Full name is required' })}
                      placeholder="Full Name *"
                      className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-1000 focus:border-primary-1000 transition-all duration-300"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-red-500 text-sm">{errors.fullName.message}</p>
                    )}
                  </motion.div>

                  {/* Mobile Number */}
                  <motion.div variants={itemVariants} className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Phone className="w-5 h-5 text-slate-400" />
                    </div>
                    <input
                      type="tel"
                      {...register('mobile', {
                        required: 'Mobile number is required',
                        pattern: {
                          value: /^[0-9]{10}$/,
                          message: 'Please enter a valid 10-digit mobile number',
                        },
                      })}
                      placeholder="Mobile Number *"
                      className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-1000 focus:border-primary-1000 transition-all duration-300"
                    />
                    {errors.mobile && (
                      <p className="mt-1 text-red-500 text-sm">{errors.mobile.message}</p>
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
                      placeholder="Email *"
                      className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-1000 focus:border-primary-1000 transition-all duration-300"
                    />
                    {errors.email && (
                      <p className="mt-1 text-red-500 text-sm">{errors.email.message}</p>
                    )}
                  </motion.div>

                  {/* Moving Date */}
                  <motion.div variants={itemVariants} className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Calendar className="w-5 h-5 text-slate-400" />
                    </div>
                    <input
                      type="date"
                      {...register('movingDate', { required: 'Moving date is required' })}
                      className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-1000 focus:border-primary-1000 transition-all duration-300"
                    />
                    {errors.movingDate && (
                      <p className="mt-1 text-red-500 text-sm">{errors.movingDate.message}</p>
                    )}
                  </motion.div>

                  {/* Pickup City */}
                  <motion.div variants={itemVariants} className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <MapPin className="w-5 h-5 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      {...register('pickupCity', { required: 'Pickup city is required' })}
                      placeholder="Pickup City *"
                      className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-1000 focus:border-primary-1000 transition-all duration-300"
                    />
                    {errors.pickupCity && (
                      <p className="mt-1 text-red-500 text-sm">{errors.pickupCity.message}</p>
                    )}
                  </motion.div>

                  {/* Destination City */}
                  <motion.div variants={itemVariants} className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <MapPin className="w-5 h-5 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      {...register('destinationCity', { required: 'Destination city is required' })}
                      placeholder="Destination City *"
                      className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-1000 focus:border-primary-1000 transition-all duration-300"
                    />
                    {errors.destinationCity && (
                      <p className="mt-1 text-red-500 text-sm">{errors.destinationCity.message}</p>
                    )}
                  </motion.div>

                  {/* House Size */}
                  <motion.div variants={itemVariants} className="relative">
                    <select
                      {...register('houseSize', { required: 'House size is required' })}
                      className="w-full pl-4 pr-10 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-1000 focus:border-primary-1000 transition-all duration-300 appearance-none bg-white"
                    >
                      <option value="">Select House Size *</option>
                      {houseSizeOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {errors.houseSize && (
                      <p className="mt-1 text-red-500 text-sm">{errors.houseSize.message}</p>
                    )}
                  </motion.div>
                </div>

                {/* Message */}
                <motion.div variants={itemVariants} className="relative">
                  <div className="absolute top-4 left-4 pointer-events-none">
                    <MessageSquare className="w-5 h-5 text-slate-400" />
                  </div>
                  <textarea
                    {...register('message')}
                    placeholder="Additional Message (Optional)"
                    rows={4}
                    className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-1000 focus:border-primary-1000 transition-all duration-300 resize-none"
                  />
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
                        <span>Sending Request...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Request Free Quote</span>
                      </>
                    )}
                  </motion.button>
                </motion.div>

                {/* Privacy Notice */}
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
  );
}
