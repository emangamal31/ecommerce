import React from 'react';
import { 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaYoutube,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCreditCard,
  FaShieldAlt
} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-indigo-900 text-white py-8">
      {/* Main Footer Content - Simplified Newsletter & Contact */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row gap-8 mb-8">
          {/* Newsletter - Simplified to text only */}
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-indigo-200">Subscribe to Newsletter</h3>
            <p className="text-gray-300">Stay updated with the latest products and offers.</p>
          </div>

          {/* Contact - Static */}
          <div className="space-y-2 text-gray-300">
            <h3 className="text-xl font-bold text-indigo-200">Get in Touch</h3>
            <div className="space-y-2">
              <p className="flex items-center gap-3">
                <FaEnvelope className="text-indigo-400" /> support@fashionhub.com
              </p>
              <p className="flex items-center gap-3">
                <FaPhone className="text-indigo-400" /> +1 (555) 123-4567
              </p>
              <p className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-indigo-400" /> 123 Fashion St, Style City, SC 12345
              </p>
            </div>
          </div>
        </div>

        {/* Social Media Row - Icons only */}
        <div className="border-t border-indigo-800 pt-6 mb-6">
          <div className="flex justify-center md:justify-start gap-6">
            <FaFacebook className="text-gray-300 hover:text-indigo-300 text-2xl transition-colors duration-300 p-2 rounded-lg hover:bg-white/10" />
            <FaTwitter className="text-gray-300 hover:text-indigo-300 text-2xl transition-colors duration-300 p-2 rounded-lg hover:bg-white/10" />
            <FaInstagram className="text-gray-300 hover:text-indigo-300 text-2xl transition-colors duration-300 p-2 rounded-lg hover:bg-white/10" />
            <FaYoutube className="text-gray-300 hover:text-indigo-300 text-2xl transition-colors duration-300 p-2 rounded-lg hover:bg-white/10" />
          </div>
        </div>

        {/* Bottom Bar: Copyright & Policies */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-4 border-t border-indigo-800">
          <p className="text-gray-400 text-sm text-center md:text-left">
            &copy; 2025 FashionHub. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {/* Policies - Static Text */}
            <div className="hidden md:flex gap-4">
              <span className="text-gray-400 text-sm hover:text-indigo-300 cursor-pointer">Privacy Policy</span>
              <span className="text-gray-400 text-sm hover:text-indigo-300 cursor-pointer">Terms of Service</span>
            </div>
            {/* Secure Payment Indicators */}
            <div className="flex gap-3">
              <FaCreditCard className="text-gray-400 text-xl" title="Secure Credit Card Payments" />
              <FaShieldAlt className="text-gray-400 text-xl" title="100% Secure Shopping" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;