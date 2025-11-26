'use client';

import { motion } from 'framer-motion';
import { FileText, MapPin, Building2, Download } from 'lucide-react';

export default function GSTSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Company <span className="text-[#F8A825]">Information</span>
          </h2>
          <p className="text-xl text-gray-600">Authorized and registered dealership</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-50 to-white rounded-lg p-8 border-2 border-gray-200 shadow-lg"
          >
            <div className="flex items-start mb-6">
              <div className="bg-[#F8A825] p-3 rounded-lg mr-4">
                <Building2 className="text-black" size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Legal Information</h3>
                <p className="text-gray-600">Registered business details</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start">
                <FileText className="text-[#F8A825] mt-1 mr-3 flex-shrink-0" size={20} />
                <div>
                  <p className="text-sm font-medium text-gray-500">GSTIN</p>
                  <p className="text-lg font-bold text-gray-900">27AATCS7973E1ZL</p>
                </div>
              </div>

              <div className="flex items-start">
                <Building2 className="text-[#F8A825] mt-1 mr-3 flex-shrink-0" size={20} />
                <div>
                  <p className="text-sm font-medium text-gray-500">Legal Name</p>
                  <p className="text-lg font-bold text-gray-900">S S HEAVY EQUIPMENTS PRIVATE LIMITED</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-50 to-white rounded-lg p-8 border-2 border-gray-200 shadow-lg"
          >
            <div className="flex items-start mb-6">
              <div className="bg-[#F8A825] p-3 rounded-lg mr-4">
                <MapPin className="text-black" size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Head Office</h3>
                <p className="text-gray-600">Principal place of business</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-gray-700 leading-relaxed">
                Survey No 116/6/1, Barate Farm,<br />
                Pune–Mumbai Bypass Road,<br />
                Near R Square Building,<br />
                Warje, Pune – 411058,<br />
                Maharashtra, India
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center bg-[#F8A825] text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-orange-500 transition-colors shadow-lg"
          >
            <Download className="mr-2" size={24} />
            Download GST Certificate
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
