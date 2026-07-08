import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { contactInfo } from '../data/navigation';

export default function WhatsAppFloat() {
  return (
    <motion.a
      href={`https://wa.me/${contactInfo.whatsapp.replace(/[^0-9]/g, '')}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.5, ease: 'backOut' }}
      whileHover={{ scale: 1.1, rotate: -5 }}
      whileTap={{ scale: 0.9 }}
    >
      <div className="relative">
        {/* WhatsApp Icon */}
        <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-2xl">
          <MessageCircle className="w-7 h-7 text-white" />
        </div>
        
        {/* Notification Badge */}
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
          <span className="text-white text-xs font-bold">1</span>
        </div>
        
        {/* Tooltip */}
        <div className="absolute bottom-16 right-0 bg-slate-800 text-white text-xs px-3 py-1 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          WhatsApp Us
        </div>
      </div>
    </motion.a>
  );
}
