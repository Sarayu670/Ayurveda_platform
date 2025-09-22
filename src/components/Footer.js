import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Description */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-ayurveda-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold">A</span>
              </div>
              <span className="ml-2 text-lg font-bold text-ayurveda-secondary">
                AyurSutra
              </span>
            </div>
            <p className="text-gray-400 text-sm">
              Experience authentic Ayurvedic healing with verified practitioners and personalized treatments.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-2 text-sm text-gray-400">
              <p>📧 info@ayurveda.com</p>
              <p>📞 +1 (555) 123-4567</p>
              <p>📍 123 Wellness Street, Health City</p>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-ayurveda-secondary transition-colors">
                Facebook
              </a>
              <a href="#" className="text-gray-400 hover:text-ayurveda-secondary transition-colors">
                Twitter
              </a>
              <a href="#" className="text-gray-400 hover:text-ayurveda-secondary transition-colors">
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Ayurveda Wellness. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;