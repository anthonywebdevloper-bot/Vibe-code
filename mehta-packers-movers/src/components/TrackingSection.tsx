import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Truck, Package, MapPin, CheckCircle, Clock } from 'lucide-react';

interface TrackingStatus {
  id: number;
  status: string;
  description: string;
  date: string;
  time: string;
  icon: JSX.Element;
}

const trackingStatuses: TrackingStatus[] = [
  {
    id: 1,
    status: 'Booking Confirmed',
    description: 'Your booking has been confirmed and is being processed.',
    date: 'Today',
    time: '10:00 AM',
    icon: <CheckCircle className="w-6 h-6 text-green-500" />,
  },
  {
    id: 2,
    status: 'Packed',
    description: 'All your items have been carefully packed and are ready for loading.',
    date: 'Today',
    time: '12:00 PM',
    icon: <Package className="w-6 h-6 text-blue-500" />,
  },
  {
    id: 3,
    status: 'In Transit',
    description: 'Your shipment is on its way to the destination.',
    date: 'Today',
    time: '2:00 PM',
    icon: <Truck className="w-6 h-6 text-orange-500" />,
  },
  {
    id: 4,
    status: 'Out for Delivery',
    description: 'Your shipment has arrived in the destination city and is out for delivery.',
    date: 'Tomorrow',
    time: '9:00 AM',
    icon: <MapPin className="w-6 h-6 text-purple-500" />,
  },
  {
    id: 5,
    status: 'Delivered',
    description: 'Your shipment has been successfully delivered.',
    date: 'Tomorrow',
    time: '11:00 AM',
    icon: <CheckCircle className="w-6 h-6 text-green-500" />,
  },
];

export default function TrackingSection() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [isTracking, setIsTracking] = useState(false);
  const [trackingData, setTrackingData] = useState<TrackingStatus[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleTrack = () => {
    if (!trackingNumber.trim()) {
      setError('Please enter a tracking number');
      return;
    }

    setIsTracking(true);
    setError(null);

    // Simulate API call
    setTimeout(() => {
      // For demo purposes, accept any tracking number
      setTrackingData(trackingStatuses);
      setIsTracking(false);
    }, 1500);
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
            Track Your Shipment
          </motion.p>
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl font-poppins font-bold text-slate-800 mt-2"
          >
            Real-Time <span className="text-gradient">Shipment Tracking</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-slate-600 mt-4 max-w-2xl mx-auto"
          >
            Track your shipment status in real-time with our advanced GPS tracking system.
          </motion.p>
        </motion.div>

        {/* Tracking Form */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-2xl mx-auto mb-12"
        >
          <div className="bg-slate-50 rounded-2xl p-8 shadow-xl">
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.div
                variants={itemVariants}
                className="flex-1 relative"
              >
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="w-5 h-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  value={trackingNumber}
                  onChange={(e) => {
                    setTrackingNumber(e.target.value);
                    setError(null);
                  }}
                  placeholder="Enter your tracking number"
                  className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-1000 focus:border-primary-1000 transition-all duration-300"
                />
              </motion.div>
              <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <button
                  onClick={handleTrack}
                  disabled={isTracking}
                  className="btn-primary w-full sm:w-auto whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isTracking ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Tracking...</span>
                    </>
                  ) : (
                    <>
                      <Search className="w-5 h-5" />
                      <span>Track Shipment</span>
                    </>
                  )}
                </button>
              </motion.div>
            </div>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 text-red-500 text-sm"
              >
                {error}
              </motion.p>
            )}
          </div>
        </motion.div>

        {/* Tracking Status */}
        {trackingData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-gradient-to-r from-primary-1000 to-primary-700 rounded-2xl p-6 mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Truck className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-poppins font-bold text-white">
                    Tracking Number: {trackingNumber || 'MPM12345678'}
                  </h3>
                  <p className="text-primary-200 text-sm">
                    Last updated: {trackingStatuses[trackingStatuses.length - 1].date} at {trackingStatuses[trackingStatuses.length - 1].time}
                  </p>
                </div>
              </div>
            </div>

            {/* Status Timeline */}
            <div className="space-y-4">
              {trackingData.map((status, index) => (
                <motion.div
                  key={status.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative p-6 rounded-xl ${
                    status.status === 'Delivered'
                      ? 'bg-green-50 border border-green-200'
                      : 'bg-slate-50 border border-slate-200'
                  }`}
                >
                  {/* Connector Line */}
                  {index < trackingData.length - 1 && (
                    <div className="absolute left-8 top-full w-1 h-4 bg-slate-200" />
                  )}

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-primary-50">
                      {status.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-lg font-poppins font-semibold text-slate-800">
                          {status.status}
                        </h4>
                        <div className="text-right">
                          <p className="text-sm text-slate-500">{status.date}</p>
                          <p className="text-sm text-slate-400">{status.time}</p>
                        </div>
                      </div>
                      <p className="text-slate-600">{status.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Current Status Highlight */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: trackingData.length * 0.1 }}
              className="mt-8 p-6 bg-gradient-to-r from-primary-100 to-primary-200 rounded-xl"
            >
              <div className="flex items-center space-x-3">
                <Clock className="w-6 h-6 text-primary-1000" />
                <div>
                  <p className="font-semibold text-slate-800">
                    Estimated Delivery: {trackingData[trackingData.length - 1].date} at {trackingData[trackingData.length - 1].time}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Info Section */}
        {!trackingData && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            <motion.div
              variants={itemVariants}
              className="text-center p-6 bg-slate-50 rounded-xl"
            >
              <div className="w-12 h-12 bg-primary-1000 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Truck className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold text-slate-800 mb-2">GPS Tracking</h4>
              <p className="text-slate-600 text-sm">
                Track your shipment in real-time with our advanced GPS system.
              </p>
            </motion.div>
            
            <motion.div
              variants={itemVariants}
              className="text-center p-6 bg-slate-50 rounded-xl"
            >
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold text-slate-800 mb-2">Status Updates</h4>
              <p className="text-slate-600 text-sm">
                Get instant notifications about your shipment status.
              </p>
            </motion.div>
            
            <motion.div
              variants={itemVariants}
              className="text-center p-6 bg-slate-50 rounded-xl"
            >
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold text-slate-800 mb-2">On-Time Delivery</h4>
              <p className="text-slate-600 text-sm">
                We guarantee timely delivery of your belongings.
              </p>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
