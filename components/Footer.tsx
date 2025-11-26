'use client';

import { motion } from 'framer-motion';
import { Facebook, Instagram, Mail, Phone, MapPin, FileText } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-black text-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F8A825] via-orange-600 to-[#F8A825]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <img src="SS-01 copy.jpg" alt="SS Heavy Equipments Logo" className="h-10 w-10 sm:h-12 sm:w-12 rounded" />
              <div>
                <div className="font-bold text-lg">SS Heavy Equipments</div>
                <div className="text-xs text-gray-400">Authorized CASE Dealer</div>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Your trusted partner for CASE construction equipment sales, service, and genuine parts across Maharashtra.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-[#F8A825] font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#home" className="text-gray-400 hover:text-[#F8A825] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-[#F8A825] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#products" className="text-gray-400 hover:text-[#F8A825] transition-colors">
                  Products
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-[#F8A825] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-[#F8A825] font-bold text-lg mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Phone className="text-[#F8A825] mt-1 mr-3 flex-shrink-0" size={18} />
                <div>
                  <div className="text-sm text-gray-500">Customer Hotline</div>
                  <a href="tel:18004199770" className="text-white hover:text-[#F8A825] transition-colors">
                    1800 4199 770
                  </a>
                </div>
              </li>
              <li className="flex items-start">
                <Mail className="text-[#F8A825] mt-1 mr-3 flex-shrink-0" size={18} />
                <div>
                  <div className="text-sm text-gray-500">Email</div>
                  <a href="mailto:sales@ssheavyequipment.com" className="text-white hover:text-[#F8A825] transition-colors">
                    sales@ssheavyequipment.com
                  </a>
                </div>
              </li>
              <li className="flex items-start">
                <MapPin className="text-[#F8A825] mt-1 mr-3 flex-shrink-0" size={18} />
                <div>
                  <div className="text-sm text-gray-500">Location</div>
                  <p className="text-white text-sm">Warje, Pune – 411058</p>
                </div>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-[#F8A825] font-bold text-lg mb-6">Follow Us</h3>
            <div className="flex space-x-4 mb-6">
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -5 }}
                className="bg-gray-800 p-3 rounded-lg hover:bg-[#F8A825] hover:text-black transition-colors"
              >
                <Facebook size={24} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -5 }}
                className="bg-gray-800 p-3 rounded-lg hover:bg-[#F8A825] hover:text-black transition-colors"
              >
                <Instagram size={24} />
              </motion.a>
            </div>
            <a
              href="#"
              className="inline-flex items-center text-gray-400 hover:text-[#F8A825] transition-colors"
            >
              <FileText className="mr-2" size={18} />
              <span className="text-sm">GST Certificate</span>
            </a>
          </motion.div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2025 SS Heavy Equipments Pvt. Ltd. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm">
              GSTIN: <span className="text-[#F8A825]">27AATCS7973E1ZL</span>
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-1/3 h-32 bg-[#F8A825] opacity-5 transform -skew-x-12 -translate-x-1/2"></div>
    </footer>
  );
}
