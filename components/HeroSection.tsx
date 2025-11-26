'use client';

import { motion } from 'framer-motion';
import { Settings, Truck, Wrench } from 'lucide-react';

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-black pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900"></div>

      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-10 right-10 text-[#F8A825] opacity-10"
        >
          <Settings size={200} />
        </motion.div>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-20 left-10 text-[#F8A825] opacity-10"
        >
          <Settings size={150} />
        </motion.div>
      </div>

      <div className="absolute top-0 right-0 w-1/2 h-full">
        <div className="absolute inset-0 bg-gradient-to-l from-[#F8A825] to-transparent opacity-20 transform skew-x-12"></div>
        <div className="absolute inset-0 bg-gradient-to-l from-orange-600 to-transparent opacity-10 transform -skew-x-6"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block bg-[#F8A825] text-black px-4 py-2 rounded-full text-sm font-bold mb-6"
            >
              Authorized CASE Dealer
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Your Trusted{' '}
              <span className="text-[#F8A825]">CASE</span>{' '}
              Construction Equipment Dealer
            </h1>

            <p className="text-lg md:text-xl text-gray-300 mb-8">
              Backhoes • Loaders • Excavators • Construction Equipment Sales & Service
            </p>

            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#F8A825] text-black px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-bold text-base sm:text-lg hover:bg-orange-500 transition-colors shadow-lg"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get Quote
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-transparent border-2 border-[#F8A825] text-[#F8A825] px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-bold text-base sm:text-lg hover:bg-[#F8A825] hover:text-black transition-colors"
                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Products
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6"
          >
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-lg border-2 border-[#F8A825] shadow-xl"
            >
              <Truck className="text-[#F8A825] mb-4" size={48} />
              <h3 className="text-white font-bold text-xl mb-2">Wide Range</h3>
              <p className="text-gray-400">Complete lineup of CASE construction equipment</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-lg border-2 border-[#F8A825] shadow-xl mt-12"
            >
              <Wrench className="text-[#F8A825] mb-4" size={48} />
              <h3 className="text-white font-bold text-xl mb-2">Expert Service</h3>
              <p className="text-gray-400">Professional maintenance and repair solutions</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-lg border-2 border-[#F8A825] shadow-xl"
            >
              <Settings className="text-[#F8A825] mb-4" size={48} />
              <h3 className="text-white font-bold text-xl mb-2">Genuine Parts</h3>
              <p className="text-gray-400">Original CASE parts and accessories</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-lg border-2 border-[#F8A825] shadow-xl mt-12"
            >
              <div className="text-[#F8A825] mb-4 text-3xl font-bold">24/7</div>
              <h3 className="text-white font-bold text-xl mb-2">Support</h3>
              <p className="text-gray-400">Round-the-clock customer assistance</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}
