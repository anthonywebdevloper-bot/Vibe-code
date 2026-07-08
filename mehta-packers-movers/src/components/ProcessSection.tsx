import { motion } from 'framer-motion';
import { processSteps } from '../data/process';
import { 
  Calendar, 
  Eye, 
  Package, 
  Truck, 
  Navigation, 
  CheckCircle,
  Box
} from 'lucide-react';

const processIcons: Record<string, JSX.Element> = {
  'Calendar': <Calendar className="w-8 h-8" />,
  'Eye': <Eye className="w-8 h-8" />,
  'Package': <Package className="w-8 h-8" />,
  'Truck': <Truck className="w-8 h-8" />,
  'Navigation': <Navigation className="w-8 h-8" />,
  'CheckCircle': <CheckCircle className="w-8 h-8" />,
  'Box': <Box className="w-8 h-8" />,
};

export default function ProcessSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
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
            Our Process
          </motion.p>
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl font-poppins font-bold text-slate-800 mt-2"
          >
            Simple & <span className="text-gradient">Hassle-Free Moving Process</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-slate-600 mt-4 max-w-2xl mx-auto"
          >
            We've streamlined our moving process to ensure a smooth and stress-free experience for you.
          </motion.p>
        </motion.div>

        {/* Process Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative"
        >
          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-1000 to-primary-700 hidden lg:block" />

          {/* Process Steps */}
          <div className="space-y-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.id}
                variants={itemVariants}
                className="relative"
              >
                {/* Step Card */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  {/* Left Side (Even steps) */}
                  {index % 2 === 0 ? (
                    <>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="lg:pr-12"
                      >
                        <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100">
                          <div className="flex items-start space-x-4">
                            <div className="w-14 h-14 bg-primary-1000 rounded-xl flex items-center justify-center flex-shrink-0">
                              <span className="text-white">
                                {processIcons[step.icon]}
                              </span>
                            </div>
                            <div>
                              <div className="flex items-center space-x-2 mb-2">
                                <span className="text-2xl font-bold text-primary-1000">
                                  {step.id}
                                </span>
                                <h3 className="text-xl font-poppins font-semibold text-slate-800">
                                  {step.title}
                                </h3>
                              </div>
                              <p className="text-slate-600">{step.description}</p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                      <div className="hidden lg:block" />
                    </>
                  ) : (
                    /* Right Side (Odd steps) */
                    <>
                      <div className="hidden lg:block" />
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="lg:pl-12"
                      >
                        <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100">
                          <div className="flex items-start space-x-4">
                            <div className="w-14 h-14 bg-primary-1000 rounded-xl flex items-center justify-center flex-shrink-0">
                              <span className="text-white">
                                {processIcons[step.icon]}
                              </span>
                            </div>
                            <div>
                              <div className="flex items-center space-x-2 mb-2">
                                <span className="text-2xl font-bold text-primary-1000">
                                  {step.id}
                                </span>
                                <h3 className="text-xl font-poppins font-semibold text-slate-800">
                                  {step.title}
                                </h3>
                              </div>
                              <p className="text-slate-600">{step.description}</p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </>
                  )}
                </div>

                {/* Connector (for mobile) */}
                {index < processSteps.length - 1 && (
                  <div className="flex justify-center lg:hidden">
                    <div className="w-1 h-8 bg-gradient-to-b from-primary-1000 to-primary-700" />
                    <div className="w-4 h-4 bg-primary-1000 rounded-full -mt-2" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Mobile Timeline */}
        <div className="lg:hidden mt-12">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {processSteps.map((step, index) => (
              <motion.div
                key={step.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-xl shadow-lg p-4 border border-slate-100"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-primary-1000 rounded-xl flex items-center justify-center">
                      <span className="text-white">{processIcons[step.icon]}</span>
                    </div>
                    <span className="text-2xl font-bold text-primary-1000 mt-2">
                      {step.id}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-poppins font-semibold text-slate-800">
                      {step.title}
                    </h3>
                    <p className="text-slate-600 text-sm">{step.description}</p>
                  </div>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="flex justify-center mt-4">
                    <div className="w-1 h-4 bg-gradient-to-b from-primary-1000 to-primary-700" />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
