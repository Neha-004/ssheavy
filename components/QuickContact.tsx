'use client';

import { motion } from 'framer-motion';
import { Mail, ShoppingCart, Wrench, Package } from 'lucide-react';

const contacts = [
  {
    title: 'Sales',
    email: 'sales@ssheavyequipment.com',
    icon: ShoppingCart,
    description: 'New equipment inquiries',
  },
  {
    title: 'Service',
    email: 'service@ssheavyequipment.com',
    icon: Wrench,
    description: 'Maintenance & repairs',
  },
  {
    title: 'Parts',
    email: 'parts@ssheavyequipment.com',
    icon: Package,
    description: 'Spare parts orders',
  },
];

export default function QuickContact() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Quick <span className="text-[#F8A825]">Contact</span>
          </h2>
          <p className="text-xl text-gray-600">Reach out to our specialized departments</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {contacts.map((contact, index) => (
            <motion.div
              key={contact.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-lg p-8 border-2 border-[#F8A825] shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="bg-[#F8A825] w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <contact.icon className="text-black" size={32} />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-2">{contact.title}</h3>
              <p className="text-gray-600 mb-4">{contact.description}</p>

              <a
                href={`mailto:${contact.email}`}
                className="flex items-center text-[#F8A825] hover:text-orange-600 font-medium transition-colors group"
              >
                <Mail size={20} className="mr-2 group-hover:scale-110 transition-transform" />
                <span className="break-all">{contact.email}</span>
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-block bg-black text-white px-8 py-4 rounded-lg">
            <p className="text-lg font-medium">
              Customer Hotline:{' '}
              <a href="tel:18004199770" className="text-[#F8A825] hover:text-orange-500 font-bold">
                1800 4199 770
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
