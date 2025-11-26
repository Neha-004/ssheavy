'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import LoginModal from './LoginModal';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [loginType, setLoginType] = useState<'employee' | 'admin' | 'dealer' | null>(null);
  const [showLoginDropdown, setShowLoginDropdown] = useState(false);
  const [showEmployeeLoginForm, setShowEmployeeLoginForm] = useState(false);
  const [employeeEmail, setEmployeeEmail] = useState('');
  const [employeePassword, setEmployeePassword] = useState('');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-black shadow-lg">
        <div className="relative ">
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8A825] via-orange-500 to-[#F8A825] opacity-20"></div>
          <div className="absolute top-0 right-0 w-1/3 h-full bg-[#F8A825] transform skew-x-12 translate-x-1/2 opacity-30"></div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              <div className="flex items-center space-x-3">
                <img src="SS-01 copy.jpg" alt="SS Heavy Equipments Logo" className="h-10 w-10 sm:h-12 sm:w-12 rounded" />
                <div className="text-white">
                  <div className="font-bold text-lg leading-tight">SS Heavy Equipments</div>
                  <div className="text-xs text-gray-300">Authorized CASE Dealer</div>
                </div>
              </div>

              <nav className="hidden md:flex items-center space-x-8">
                <button onClick={() => scrollToSection('home')} className="text-white hover:text-[#F8A825] transition-colors font-medium">
                  Home
                </button>
                <button onClick={() => scrollToSection('products')} className="text-white hover:text-[#F8A825] transition-colors font-medium">
                  Products
                </button>
                <button onClick={() => scrollToSection('about')} className="text-white hover:text-[#F8A825] transition-colors font-medium">
                  About
                </button>
                <button onClick={() => scrollToSection('contact')} className="text-white hover:text-[#F8A825] transition-colors font-medium">
                  Contact
                </button>
                <div className="relative">
                  <button
                    onClick={() => setShowLoginDropdown(!showLoginDropdown)}
                    className="bg-[#F8A825] text-black px-6 py-2 rounded font-medium hover:bg-orange-500 transition-colors"
                  >
                    Login
                  </button>
                  {showLoginDropdown && (
                    <div className={`absolute right-0 top-full ${showEmployeeLoginForm ? 'w-80 p-4' : 'w-48 py-2'} bg-white rounded-lg shadow-xl z-[60] transition-all duration-200`}>
                      {showEmployeeLoginForm ? (
                        <div>
                          <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-bold text-gray-900">Employee Login</h2>
                            <button
                              onClick={() => {
                                setShowEmployeeLoginForm(false);
                                setShowLoginDropdown(false);
                              }}
                              className="text-gray-500 hover:text-gray-700"
                            >
                              <X size={20} />
                            </button>
                          </div>
                          <form onSubmit={(e) => {
                            e.preventDefault();
                            console.log('Employee Login:', { email: employeeEmail, password: employeePassword });
                            setShowEmployeeLoginForm(false);
                            setShowLoginDropdown(false);
                            setEmployeeEmail('');
                            setEmployeePassword('');
                          }} className="space-y-3">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                              <input
                                type="email"
                                value={employeeEmail}
                                onChange={(e) => setEmployeeEmail(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-[#F8A825]"
                                required
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                              <input
                                type="password"
                                value={employeePassword}
                                onChange={(e) => setEmployeePassword(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-[#F8A825]"
                                required
                              />
                            </div>
                            <button
                              type="submit"
                              className="w-full bg-[#F8A825] text-black font-bold py-2 rounded hover:bg-orange-500"
                            >
                              Sign In
                            </button>
                          </form>
                        </div>
                      ) : (
                        <>
                          <button
                            onClick={() => setShowEmployeeLoginForm(true)}
                            className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100 transition-colors"
                          >
                            Employee Login
                          </button>
                          <button
                            onClick={() => {
                              setLoginType('admin');
                              setShowLoginDropdown(false);
                            }}
                            className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100 transition-colors"
                          >
                            Admin Login
                          </button>
                          <button
                            onClick={() => {
                              setLoginType('dealer');
                              setShowLoginDropdown(false);
                            }}
                            className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100 transition-colors"
                          >
                            Dealer Login
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </nav>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden text-white p-2"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-gray-900 border-t border-gray-800">
            <div className="px-4 py-4 space-y-3">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left text-white hover:text-[#F8A825] py-2">
                Home
              </button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left text-white hover:text-[#F8A825] py-2">
                About
              </button>
              <button onClick={() => scrollToSection('products')} className="block w-full text-left text-white hover:text-[#F8A825] py-2">
                Products
              </button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left text-white hover:text-[#F8A825] py-2">
                Contact
              </button>
              <div className="pt-2 space-y-2">
                <button
                  onClick={() => {
                    setLoginType('employee');
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
                >
                  Employee Login
                </button>
                <button
                  onClick={() => {
                    setLoginType('admin');
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
                >
                  Admin Login
                </button>
                <button
                  onClick={() => {
                    setLoginType('dealer');
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
                >
                  Dealer Login
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      <LoginModal
        isOpen={loginType !== null}
        onClose={() => setLoginType(null)}
        loginType={loginType || 'employee'}
      />
    </>
  );
}
