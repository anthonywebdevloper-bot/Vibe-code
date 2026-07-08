import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock
} from 'lucide-react';
import { footerLinks, socialLinks, contactInfo } from '../data/navigation';
import { services } from '../data/services';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer */}
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary-1000 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">MPM</span>
              </div>
              <div>
                <h3 className="text-xl font-poppins font-bold">Mehta Packers & Movers</h3>
                <p className="text-sm text-slate-400">Safe Moving, Trusted Service Across India</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm">
              India's most trusted and professional packers and movers company providing
              reliable relocation services across the country.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-primary-1000 transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <span className="text-sm font-bold">{social.name.charAt(0)}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className="text-lg font-poppins font-semibold border-b border-slate-700 pb-2">
              Our Services
            </h4>
            <ul className="space-y-2">
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-slate-400 hover:text-primary-1000 hover:pl-1 transition-all duration-300 flex items-center space-x-2"
                  >
                    <span className="w-2 h-2 bg-primary-1000 rounded-full" />
                    <span>{service.name}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services"
                  className="text-primary-1000 font-semibold hover:pl-1 transition-all duration-300 flex items-center space-x-2"
                >
                  <span className="w-2 h-2 bg-primary-1000 rounded-full" />
                  <span>View All Services</span>
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className="text-lg font-poppins font-semibold border-b border-slate-700 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {footerLinks.quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-slate-400 hover:text-primary-1000 hover:pl-1 transition-all duration-300 flex items-center space-x-2"
                  >
                    <span className="w-2 h-2 bg-primary-1000 rounded-full" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className="text-lg font-poppins font-semibold border-b border-slate-700 pb-2">
              Contact Information
            </h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary-1000" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Address</p>
                  <p className="text-white text-sm">{contactInfo.address}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary-1000" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Phone</p>
                  <p className="text-white text-sm">{contactInfo.phone}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary-1000" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Email</p>
                  <p className="text-white text-sm">{contactInfo.email}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-primary-1000" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Working Hours</p>
                  <p className="text-white text-sm">{contactInfo.workingHours}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="container-custom px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-slate-400 text-sm text-center md:text-left"
            >
              © {currentYear} Mehta Packers & Movers. All Rights Reserved. | GST: {contactInfo.gst}
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="flex items-center space-x-4"
            >
              <a
                href="https://www.google.com/maps"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-primary-1000 text-sm transition-colors duration-300"
              >
                View on Google Maps
              </a>
              <a
                href="/privacy-policy"
                className="text-slate-400 hover:text-primary-1000 text-sm transition-colors duration-300"
              >
                Privacy Policy
              </a>
              <a
                href="/terms-conditions"
                className="text-slate-400 hover:text-primary-1000 text-sm transition-colors duration-300"
              >
                Terms & Conditions
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
}
