import React from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram, MessageCircle } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
              Cee's Bakery
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Creating beautiful, delicious custom cakes and pastries for all your special occasions. 
              Made with love in Cape Town, South Africa.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-pink-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300 text-sm">
                  31828 Racaza Iwandle<br />
                  Strand, Cape Town<br />
                  South Africa
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-pink-400 flex-shrink-0" />
                <a href="tel:+27616913511" className="text-gray-300 text-sm hover:text-pink-400 transition-colors">
                  +27 61 691 3511
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-pink-400 flex-shrink-0" />
                <a href="mailto:mtombosythia@gmail.com" className="text-gray-300 text-sm hover:text-pink-400 transition-colors">
                  mtombosythia@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <div className="space-y-2">
              <a href="/" className="block text-gray-300 text-sm hover:text-pink-400 transition-colors" aria-label="Home">Home</a>
              <a href="/gallery" className="block text-gray-300 text-sm hover:text-pink-400 transition-colors" aria-label="Gallery">Gallery</a>
              <a href="/cart" className="block text-gray-300 text-sm hover:text-pink-400 transition-colors" aria-label="Cart">Cart</a>
              <a href="/admin" className="block text-gray-300 text-sm hover:text-pink-400 transition-colors" aria-label="Admin">Admin</a>
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Follow Us</h4>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/profile.php?id=100093200295630"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-3 rounded-lg hover:bg-pink-600 transition-colors duration-200 group"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5 text-gray-300 group-hover:text-white" />
              </a>
              <a
                href="https://wa.me/27616913511"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-3 rounded-lg hover:bg-green-600 transition-colors duration-200 group"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5 text-gray-300 group-hover:text-white" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-3 rounded-lg hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 transition-all duration-200 group"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5 text-gray-300 group-hover:text-white" />
              </a>
            </div>
            <div className="mt-4">
              <a
                href="https://www.tiktok.com/@cee.bae35"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 text-sm hover:text-pink-400 transition-colors"
                aria-label="TikTok"
              >
                TikTok: @cee.bae35
              </a>
            </div>
          </div>
        </div>

        {/* Google Maps */}
        <div className="mt-12 border-t border-gray-800 pt-8">
          <h4 className="text-lg font-semibold text-white mb-4">Find Us</h4>
          <div className="relative w-full h-64 sm:h-80 lg:h-96 bg-gray-800 rounded-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3310.488517029153!2d18.77796937667475!3d-34.096093673128985!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1dcc4125a4d6e3f3%3A0x77eec88a44ddf2fc!2s31828%20Racaza%20St%2C%20Iwandle%2C%20Cape%20Town%2C%207145%2C%20South%20Africa!5e0!3m2!1sen!2sza!4v1718701523597!5m2!1sen!2sza"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Cee's Bakery Location"
            ></iframe>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 Cee's Bakery. All rights reserved. Made with ❤️ in Cape Town.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
