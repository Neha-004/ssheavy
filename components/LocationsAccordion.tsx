'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ChevronDown } from 'lucide-react';

const locations = [
  {
    city: 'Satara',
    address: 'CASE Construction Equipment Branch - Satara',
  },
  {
    city: 'Kolhapur',
    address: 'CASE Construction Equipment Branch - Kolhapur',
  },
  {
    city: 'Sangli',
    address: 'CASE Construction Equipment Branch - Sangli',
  },
  {
    city: 'Pune',
    address: 'Survey No 116/6/1, Barate Farm, Pune–Mumbai Bypass Road, Near R Square Building, Warje, Pune – 411058',
  },
  {
    city: 'Solapur',
    address: 'CASE Construction Equipment Branch - Solapur',
  },
  {
    city: 'Latur',
    address: 'CASE Construction Equipment Branch - Latur',
  },
];

export default function LocationsAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our <span className="text-[#F8A825]">Locations</span>
          </h2>
          <p className="text-xl text-gray-600">Serving across Maharashtra</p>
        </motion.div>

        <div className="space-y-4">
          {locations.map((location, index) => (
            <motion.div
              key={location.city}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-gray-200 hover:border-[#F8A825] transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center">
                  <div className="bg-[#F8A825] p-2 rounded-lg mr-4">
                    <MapPin className="text-black" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{location.city}</h3>
                    <p className="text-sm text-gray-500">Branch Location</p>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="text-gray-400" size={24} />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-2 border-t border-gray-200">
                      <p className="text-gray-700 leading-relaxed">{location.address}</p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <a
                          href={`https://maps.google.com/?q=${encodeURIComponent(location.address)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-[#F8A825] hover:text-orange-600 font-medium transition-colors"
                        >
                          <MapPin size={16} className="mr-1" />
                          View on Map
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
