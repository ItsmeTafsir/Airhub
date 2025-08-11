import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="bg-emerald-50 text-gray-800 border-t border-emerald-100">
      {/* Top Section */}
      <div className="container mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Logo & About */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Logo w={140} h={50} />
          </div>
          <p className="text-sm leading-relaxed">
            Airhub — Your trusted partner in finding the best stays and services.
            We connect travelers with quality vacation rentals, hotels, and experiences.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-emerald-700">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>About Us</li>
            <li>Services</li>
            <li>Contact</li>
            <li>FAQ</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-emerald-700">Resources</h4>
          <ul className="space-y-2 text-sm">
            <li>Blog</li>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
            <li>Support</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-emerald-700">Contact Us</h4>
          <p className="text-sm">📍 123 Green Street, Dhaka, Bangladesh</p>
          <p className="text-sm">📞 +880 1234 567890</p>
          <p className="text-sm">📧 support@airhub.com</p>

          {/* Social Icons */}
          <div className="flex gap-3 mt-4">
            <div className="p-2 bg-emerald-100 rounded-full text-emerald-700">
              <FaFacebookF />
            </div>
            <div className="p-2 bg-emerald-100 rounded-full text-emerald-700">
              <FaTwitter />
            </div>
            <div className="p-2 bg-emerald-100 rounded-full text-emerald-700">
              <FaInstagram />
            </div>
            <div className="p-2 bg-emerald-100 rounded-full text-emerald-700">
              <FaLinkedinIn />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-emerald-100 py-4">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-600">
          <p>© {new Date().getFullYear()} Airhub. All rights reserved.</p>
          <p>Designed with ❤️ in Bangladesh</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
