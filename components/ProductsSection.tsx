'use client';

import { motion } from 'framer-motion';
import { Truck, Construction, Settings } from 'lucide-react';

const products = [
  {
    name: 'Backhoe Loaders',
    description: 'Versatile machines for digging, loading, and material handling',
    icon: Construction,
  },
  {
    name: 'Excavators',
    description: 'Powerful excavation equipment for heavy-duty applications',
    icon: Settings,
  },
  {
    name: 'Wheel Loaders',
    description: 'Efficient loading solutions for construction sites',
    icon: Truck,
  },
  {
    name: 'Compactors',
    description: 'Soil and asphalt compaction machinery',
    icon: Construction,
  },
  {
    name: 'Motor Graders',
    description: 'Precision grading equipment for road construction',
    icon: Settings,
  },
  {
    name: 'Dozers',
    description: 'Heavy-duty bulldozers for earthmoving operations',
    icon: Truck,
  },
];

export default function ProductsSection() {
  return (
    <section id="products" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            CASE Construction <span className="text-[#F8A825]">Equipment</span>
          </h2>
          <p className="text-xl text-gray-300">Industry-leading machinery for every construction need</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#F8A825] to-orange-600 rounded-lg transform rotate-3 group-hover:rotate-6 transition-transform"></div>
              <div className="relative bg-gray-800 rounded-lg p-8 shadow-xl">
                <div className="bg-[#F8A825] w-16 h-16 rounded-lg flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform">
                  <product.icon className="text-black" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{product.name}</h3>
                <p className="text-gray-300">{product.description}</p>
                <div className="mt-6 pt-6 border-t border-gray-700">
                  <button className="text-[#F8A825] font-medium hover:text-orange-500 transition-colors">
                    Learn More →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#F8A825] text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-orange-500 transition-colors shadow-lg"
          >
            View Full Catalog
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
