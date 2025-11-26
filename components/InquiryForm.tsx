'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Upload, Settings } from 'lucide-react';

const equipmentOptions = [
  'Backhoe Loader',
  'Excavator',
  'Wheel Loader',
  'Compactor',
  'Motor Grader',
  'Dozer',
  'Skid Steer',
  'Other',
];

const inquiryTypes = ['Sales', 'Service', 'Parts'];

export default function InquiryForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    equipment: '',
    inquiryType: '',
    city: '',
    description: '',
  });
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      console.log('Form submitted:', formData, file);
      alert('Inquiry submitted successfully! We will contact you soon.');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        equipment: '',
        inquiryType: '',
        city: '',
        description: '',
      });
      setFile(null);
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-20 overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-[#F8A825] transform skew-x-12 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-1/3 h-full bg-orange-600 transform -skew-x-12 -translate-x-1/2"></div>
        </div>
      </div>

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="absolute top-20 right-20 text-[#F8A825] opacity-5"
      >
        <Settings size={300} />
      </motion.div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Customer <span className="text-[#F8A825]">Inquiry Form</span>
          </h2>
          <p className="text-xl text-gray-300">Get in touch with us for any queries or requirements</p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="bg-white rounded-lg shadow-2xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F8A825] focus:border-transparent transition-all"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F8A825] focus:border-transparent transition-all"
                placeholder="your.email@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F8A825] focus:border-transparent transition-all"
                placeholder="+91 XXXXX XXXXX"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Equipment Interested In *
              </label>
              <select
                name="equipment"
                value={formData.equipment}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F8A825] focus:border-transparent transition-all"
                required
              >
                <option value="">Select equipment</option>
                {equipmentOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Inquiry Type *
              </label>
              <select
                name="inquiryType"
                value={formData.inquiryType}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F8A825] focus:border-transparent transition-all"
                required
              >
                <option value="">Select inquiry type</option>
                {inquiryTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                City / Location *
              </label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F8A825] focus:border-transparent transition-all"
                placeholder="Enter your city"
                required
              />
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Description / Requirements
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F8A825] focus:border-transparent transition-all resize-none"
              placeholder="Tell us more about your requirements..."
            />
          </div>

          <div className="mt-6">
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Attach File (Optional)
            </label>
            <div className="relative">
              <input
                type="file"
                onChange={handleFileChange}
                accept=".pdf,.jpg,.jpeg,.png"
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="flex items-center justify-center w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-[#F8A825] transition-all"
              >
                <Upload className="text-gray-400 mr-2" size={20} />
                <span className="text-gray-600">
                  {file ? file.name : 'Upload PDF or Image'}
                </span>
              </label>
            </div>
          </div>

          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 w-full bg-gradient-to-r from-[#F8A825] to-orange-500 text-black font-bold py-4 rounded-lg hover:from-orange-500 hover:to-[#F8A825] transition-all shadow-lg flex items-center justify-center group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="mr-2"
                >
                  <Settings size={20} />
                </motion.div>
                Submitting...
              </>
            ) : (
              <>
                <Send className="mr-2 group-hover:translate-x-1 transition-transform" size={20} />
                Submit Inquiry
              </>
            )}
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
