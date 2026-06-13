import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, Calendar, Users, Star, ArrowRight, ShieldCheck, Award, Sparkles, Check, Heart } from 'lucide-react';
import { POPULAR_DESTINATIONS, MOCK_HOTELS } from '../data';
import { SearchParams, Hotel } from '../types';

interface HomeViewProps {
  onSearch: (params: SearchParams) => void;
  onSelectHotel: (hotelId: string) => void;
  onNavigateToPopular: (destinationName: string) => void;
  savedHotelIds: string[];
  onToggleSaveHotel: (hotelId: string) => void;
}

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80", // Maui Beachfront
  "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1920&q=80", // Tokyo Skyline
  "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1920&q=80", // Paris At dawn
  "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1920&q=80"  // Bali Serene
];

export default function HomeView({ 
  onSearch, 
  onSelectHotel, 
  onNavigateToPopular,
  savedHotelIds,
  onToggleSaveHotel
}: HomeViewProps) {
  const [destination, setDestination] = useState('');
  const [checkIn, setCheckIn] = useState('2026-06-20');
  const [checkOut, setCheckOut] = useState('2026-06-27');
  const [guests, setGuests] = useState(2);
  const [showDestDropdown, setShowDestDropdown] = useState(false);
  const [heroImageIdx, setHeroImageIdx] = useState(0);

  // Background image slider rotation
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroImageIdx((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const featuredHotels = MOCK_HOTELS.filter(h => h.featured);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      destination,
      checkIn,
      checkOut,
      guests
    });
  };

  const destinationsList = Array.from(new Set(MOCK_HOTELS.map(h => h.city)));

  return (
    <div className="space-y-20">
      {/* Immersive Hero Section */}
      <section className="relative h-[620px] rounded-3xl overflow-hidden mt-6 shadow-2xl shadow-teal-950/10" id="home-hero">
        <div className="absolute inset-0 bg-gray-900">
          {HERO_IMAGES.map((imgUrl, index) => (
            <img 
              key={imgUrl}
              src={imgUrl} 
              alt="Luxury resort beachfront scenery" 
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1500ms] ease-out select-none ${
                index === heroImageIdx ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950/80 via-gray-900/50 to-transparent"></div>
        </div>

        <div className="relative max-w-5xl mx-auto h-full flex flex-col justify-center px-6 sm:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl text-white space-y-6"
          >
            <div className="inline-flex items-center space-x-2 bg-teal-500/20 backdrop-blur-md px-4 py-2 rounded-full border border-teal-400/30">
              <Sparkles className="w-4 h-4 text-teal-300 animate-pulse" />
              <span className="text-xs font-semibold tracking-wider uppercase text-teal-200 font-mono">Bespoke Collection 2026</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.1] text-white">
              Discover Sanctums of <span className="italic text-teal-300">Refined Elegance</span>
            </h1>
            <p className="text-md sm:text-lg text-gray-200 max-w-lg font-light leading-relaxed">
              We curate hotels that are destinations in themselves. Escape, recover, and live beautifully in our highly selective, global design hotels.
            </p>
          </motion.div>

          {/* Elegant Search Panel Overlaid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-10 bg-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-2xl border border-gray-100 max-w-4xl w-full text-gray-800"
          >
            <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              {/* Destination Column */}
              <div className="relative md:col-span-4 border-b md:border-b-0 md:border-r border-gray-100 pb-3 md:pb-0 md:pr-4">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 font-mono">Where are you going?</label>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-teal-500 flex-shrink-0" />
                  <input 
                    type="text" 
                    placeholder="Search destinations..."
                    value={destination}
                    onChange={(e) => {
                      setDestination(e.target.value);
                      setShowDestDropdown(true);
                    }}
                    onFocus={() => setShowDestDropdown(true)}
                    className="w-full text-sm font-medium text-gray-900 border-0 outline-none focus:outline-none focus:ring-0 bg-transparent"
                    id="dest-search-input"
                  />
                </div>

                {/* Dropdown Suggestions */}
                {showDestDropdown && (
                  <div className="absolute left-0 right-0 top-full mt-3 bg-white border border-gray-100 shadow-xl rounded-xl z-50 overflow-hidden divide-y divide-gray-50">
                    <div className="p-2.5 bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono">Suggested Destinations</div>
                    {destinationsList
                      .filter(city => city.toLowerCase().includes(destination.toLowerCase()))
                      .map((city) => (
                        <button
                          key={city}
                          type="button"
                          onClick={() => {
                            setDestination(city);
                            setShowDestDropdown(false);
                          }}
                          className="w-full text-left px-4 py-2.5 hover:bg-teal-50 text-xs font-semibold text-gray-700 hover:text-teal-900 transition-colors flex items-center space-x-2"
                        >
                          <MapPin className="w-3.5 h-3.5 text-teal-500" />
                          <span>{city}</span>
                        </button>
                      ))}
                    {destination && (
                      <button
                        type="button"
                        onClick={() => setShowDestDropdown(false)}
                        className="w-full text-center py-2 bg-gray-50 text-[10px] text-gray-400 hover:text-teal-600 block transition-colors"
                      >
                        Keep typed: "{destination}"
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Check-In Column */}
              <div className="md:col-span-3 border-b md:border-b-0 md:border-r border-gray-100 pb-3 md:pb-0 md:px-4">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 font-mono">Check In</label>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-teal-500 flex-shrink-0" />
                  <input 
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full text-sm font-medium text-gray-900 border-0 outline-none focus:outline-none focus:ring-0 bg-transparent"
                    id="check-in-input"
                  />
                </div>
              </div>

              {/* Check-Out Column */}
              <div className="md:col-span-3 border-b md:border-b-0 pb-3 md:pb-0 md:px-4">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 font-mono">Check Out</label>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-teal-500 flex-shrink-0" />
                  <input 
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full text-sm font-medium text-gray-900 border-0 outline-none focus:outline-none focus:ring-0 bg-transparent"
                    id="check-out-input"
                  />
                </div>
              </div>

              {/* Guests Column & Button */}
              <div className="md:col-span-2 flex flex-row md:flex-col justify-between md:justify-center items-center md:items-end mt-2 md:mt-0">
                <div className="md:hidden">
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 font-mono">Guests</label>
                  <div className="flex items-center space-x-1.5">
                    <Users className="w-4 h-4 text-teal-500" />
                    <input 
                      type="number"
                      min={1}
                      max={8}
                      value={guests}
                      onChange={(e) => setGuests(parseInt(e.target.value) || 2)}
                      className="w-12 text-sm font-medium text-gray-900 border-0 outline-none bg-transparent"
                    />
                  </div>
                </div>

                <div className="hidden md:block w-full mb-2">
                  <div className="flex justify-between items-center bg-gray-50 px-2.5 py-1.5 rounded-lg border border-gray-100">
                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Guests</span>
                    <input 
                      type="number"
                      min={1}
                      max={8}
                      value={guests}
                      onChange={(e) => setGuests(parseInt(e.target.value) || 2)}
                      className="w-8 text-right text-xs font-bold text-teal-700 outline-none bg-transparent"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm transition-all shadow-md shadow-teal-600/35 hover:-translate-y-0.5 flex items-center justify-center space-x-2 group cursor-pointer"
                  id="hero-search-btn"
                >
                  <Search className="w-4 h-4" />
                  <span>Search</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Popular Destinations Slider */}
      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-gray-900">
              Popular Retreat Locations
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Select an island or coastal sanctuary directly curated by our specialists
            </p>
          </div>
          <button 
            onClick={() => onNavigateToPopular('')}
            className="hidden sm:flex items-center text-teal-600 hover:text-teal-700 text-sm font-semibold space-x-1 group cursor-pointer"
          >
            <span>View All Properties</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {POPULAR_DESTINATIONS.map((dest, idx) => (
            <motion.button
              key={dest.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              onClick={() => onNavigateToPopular(dest.name)}
              className="group text-left focus:outline-none overflow-hidden rounded-2xl relative h-40 shadow-sm hover:shadow-lg transition-all cursor-pointer"
            >
              <img 
                src={dest.image} 
                alt={dest.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-gray-900/10 to-transparent"></div>
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="text-xs bg-teal-500/30 backdrop-blur-md px-2 py-0.5 rounded-full border border-teal-400/20 text-teal-100 font-mono inline-block mb-1">
                  {dest.count} properties
                </span>
                <p className="font-display font-bold text-sm tracking-wide sm:text-base">{dest.name}</p>
                <p className="text-[10px] text-gray-200 leading-none">{dest.country}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Featured Properties */}
      <section className="space-y-8">
        <div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-gray-900">
            Our Handpicked Signature Hotels
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Exceptional design, peerless surroundings, and absolute hospitality standards
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredHotels.map((hotel, idx) => (
            <motion.div
              key={hotel.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all"
            >
              {/* Image Carousel Mock */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={hotel.images[0]} 
                  alt={hotel.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Float Elements */}
                <div className="absolute top-4 left-4 bg-teal-600 text-white text-xs font-bold font-mono px-3 py-1.5 rounded-lg flex items-center space-x-1 shadow-md">
                  <Award className="w-3.5 h-3.5" />
                  <span>Curated Masterpiece</span>
                </div>

                {/* Wishlist Toggle Heart Icon */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleSaveHotel(hotel.id);
                  }}
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-white/90 backdrop-blur-md text-gray-700 hover:text-red-500 border border-gray-100/50 hover:bg-white shadow-md transition-all active:scale-90 cursor-pointer group/heart"
                  aria-label="Save to Wishlist"
                >
                  <Heart className={`w-4 h-4 transition-transform group-hover/heart:scale-110 ${savedHotelIds.includes(hotel.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                </button>

                <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md text-gray-900 px-3 py-1.5 rounded-xl border border-gray-100 flex items-center space-x-1 shadow-md">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-xs font-bold">{hotel.rating}</span>
                  <span className="text-[10px] text-gray-400 font-mono">({hotel.reviewCount})</span>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 space-y-4">
                <div>
                  <div className="flex items-center space-x-1 text-gray-400 text-xs font-mono font-bold tracking-wider uppercase mb-1">
                    <MapPin className="w-3.5 h-3.5 text-teal-600" />
                    <span>{hotel.city}, {hotel.country}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-gray-900 line-clamp-1 group-hover:text-teal-700 transition-colors">
                    {hotel.name}
                  </h3>
                </div>

                <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                  {hotel.description}
                </p>

                {/* Amenities pills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {hotel.amenities.slice(0, 3).map(amenity => (
                    <span key={amenity} className="text-[10px] bg-gray-50 text-gray-500 font-semibold px-2 py-0.5 rounded-full border border-gray-100">
                      {amenity}
                    </span>
                  ))}
                  {hotel.amenities.length > 3 && (
                    <span className="text-[10px] bg-teal-50 text-teal-600 font-bold px-2 py-0.5 rounded-full">
                      +{hotel.amenities.length - 3} amenities
                    </span>
                  )}
                </div>

                <div className="h-px bg-gray-100 pt-1"></div>

                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-gray-400 text-[10px] uppercase font-mono tracking-wider block">Rates starting from</span>
                    <span className="text-xl font-bold font-mono text-gray-900">${hotel.basePrice}</span>
                    <span className="text-gray-500 text-xs">/night</span>
                  </div>
                  
                  <button
                    onClick={() => onSelectHotel(hotel.id)}
                    className="px-4 py-2.5 bg-gray-900 text-white text-xs font-semibold rounded-xl group-hover:bg-teal-600 group-hover:translate-x-0.5 hover:-translate-y-0.5 transition-all shadow-sm flex items-center space-x-1.5 cursor-pointer"
                  >
                    <span>View Rooms</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Craft Values / Why we are different */}
      <section className="bg-teal-950 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-xl" id="home-values">
        <div className="absolute top-0 right-0 w-80 h-80 bg-teal-800/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-800/10 rounded-full blur-3xl -ml-20 -mb-20"></div>

        <div className="relative max-w-4xl mx-auto text-center space-y-12">
          <div className="max-w-xl mx-auto space-y-3">
            <span className="text-xs text-teal-300 font-bold font-mono tracking-wider uppercase">StayFinder Hospitality Guarantee</span>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold">
              The Finest Luxury Hotel Booking Standard
            </h2>
            <div className="w-12 h-0.5 bg-teal-400 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="space-y-3">
              <div className="w-10 h-10 bg-teal-800/60 rounded-xl flex items-center justify-center text-teal-300 border border-teal-700/50">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-lg">Guaranteed Best Rates</h4>
              <p className="text-xs text-teal-100/75 leading-relaxed">
                Connect directly with the boutique hotel. Our contracts ensure rate parity, zero hidden administrative surcharges, and free site upgrades.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-10 h-10 bg-teal-800/60 rounded-xl flex items-center justify-center text-teal-300 border border-teal-700/50">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-lg">Independently Audited</h4>
              <p className="text-xs text-teal-100/75 leading-relaxed">
                We review each boutique stay across 100 high hospitality guidelines. If service levels slip, they are instantly removed from our portfolio.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-10 h-10 bg-teal-800/60 rounded-xl flex items-center justify-center text-teal-300 border border-teal-700/50">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-lg">Bespoke Perks & Gift Pack</h4>
              <p className="text-xs text-teal-100/75 leading-relaxed">
                Receive fresh regional champagne baskets, organic bath salts, guided historical neighborhood tours, and custom-rolled premium tea.
              </p>
            </div>
          </div>

          <div className="pt-4">
            <div className="inline-flex flex-wrap justify-center gap-6 text-xs text-teal-200">
              <span className="flex items-center"><Check className="w-4 h-4 mr-1 text-teal-400" /> Fully Bonded & Secured</span>
              <span className="flex items-center"><Check className="w-4 h-4 mr-1 text-teal-400" /> Free Cancellation on 90% Stays</span>
              <span className="flex items-center"><Check className="w-4 h-4 mr-1 text-teal-400" /> Dedicated 24/7 Concierge Hotline</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
