import React from 'react';
import { Compass, Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: 'home' | 'list') => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-12 mt-20 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Row */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded-xl bg-teal-500 flex items-center justify-center text-white">
                <Compass className="w-5 h-5" />
              </div>
              <span className="font-display text-2xl font-bold text-white tracking-tight">
                Stay<span className="text-teal-400">Finder</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Hand-picking the finest luxury resorts, historic boutique properties, and architectural sanctuaries globally. We curate stays to enrich your journey.
            </p>
            <div className="flex space-x-3 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-teal-500 hover:text-white transition-all text-gray-400">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-teal-500 hover:text-white transition-all text-gray-400">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-teal-500 hover:text-white transition-all text-gray-400">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider font-mono">Navigate</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate('home')} className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer text-left">
                  Home Sanctuary
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('list')} className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer text-left">
                  Boutique Collection
                </button>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors block">
                  Top Destinations
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors block">
                  Wellness Retreals
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider font-mono">Stay Typologies</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Coastal Suites</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Urban Architectural Sanctums</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Historical Imperial Chateaux</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Eco-Bungalow Wilderness</a></li>
            </ul>
          </div>

          {/* Support Information */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider font-mono">At your Service</h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              Our travel experience team is available 24 hours a day, 7 days a week.
            </p>
            <div className="space-y-3.5 pt-1">
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <Phone className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <span>+1 (800) 555-STAY</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <Mail className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <span>concierge@stayfinder.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center bg-gray-950/20 px-4 py-2 rounded-xl">
          <p className="text-xs text-gray-500">
            &copy; 2026 StayFinder Luxury Hospitality Group. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <a href="#" className="text-xs text-gray-500 hover:text-gray-400">Terms of Use</a>
            <a href="#" className="text-xs text-gray-500 hover:text-gray-400">Privacy Charter</a>
            <a href="#" className="text-xs text-gray-500 hover:text-gray-400">Cookie Preferences</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
