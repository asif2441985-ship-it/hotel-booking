import React, { useState } from 'react';
import { Compass, Sparkles, User, Heart, Trash2, ChevronRight, MapPin, Star } from 'lucide-react';
import { MOCK_HOTELS } from '../data';

interface NavbarProps {
  onNavigate: (page: 'home' | 'list') => void;
  currentPage: string;
  savedHotelIds: string[];
  onToggleSaveHotel: (hotelId: string) => void;
  onSelectHotel: (hotelId: string) => void;
}

export default function Navbar({ 
  onNavigate, 
  currentPage, 
  savedHotelIds, 
  onToggleSaveHotel, 
  onSelectHotel 
}: NavbarProps) {
  const [showSavedDropdown, setShowSavedDropdown] = useState(false);

  // Filter mock hotels for the ones currently saved in the wishlist
  const savedHotels = MOCK_HOTELS.filter((hotel) => savedHotelIds.includes(hotel.id));

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <button 
              onClick={() => onNavigate('home')} 
              className="flex items-center space-x-2 cursor-pointer focus:outline-none group"
              id="navbar-logo-btn"
            >
              <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-lg shadow-teal-600/25 transition-all group-hover:scale-105">
                <Compass className="w-5 h-5 animate-spin-slow" />
              </div>
              <div className="font-display text-2xl font-bold tracking-tight text-gray-900 group-hover:text-teal-700 transition-colors">
                Stay<span className="text-teal-600">Finder</span>
              </div>
            </button>
            
            <div className="hidden sm:ml-10 sm:flex sm:space-x-8">
              <button
                onClick={() => onNavigate('home')}
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors cursor-pointer ${
                  currentPage === 'home'
                    ? 'border-teal-600 text-teal-600 font-semibold'
                    : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                }`}
                id="nav-home-btn"
              >
                Home
              </button>
              <button
                onClick={() => onNavigate('list')}
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors cursor-pointer ${
                  currentPage === 'list'
                    ? 'border-teal-600 text-teal-600 font-semibold'
                    : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                }`}
                id="nav-hotels-btn"
              >
                Explore Hotels
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Interactive Saved Sanctums Popover Trigger */}
            <div className="relative">
              <button
                onClick={() => setShowSavedDropdown(!showSavedDropdown)}
                className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  showSavedDropdown 
                    ? 'bg-teal-55 bg-teal-50 border-teal-200 text-teal-700 shadow-inner' 
                    : 'bg-white border-gray-100 text-gray-600 hover:bg-gray-50 hover:text-teal-600'
                }`}
                id="wishlist-trigger-btn"
                title="Your Wishlist"
              >
                <Heart className={`w-4 h-4 ${savedHotelIds.length > 0 ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                <span className="hidden sm:inline">Saved Sanctums</span>
                {savedHotelIds.length > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white font-mono leading-none">
                    {savedHotelIds.length}
                  </span>
                )}
              </button>

              {/* Wishlist Dropdown Overlay */}
              {showSavedDropdown && (
                <div 
                  className="absolute right-0 mt-3 w-80 sm:w-96 bg-white border border-gray-150 shadow-2xl rounded-2xl z-50 overflow-hidden divide-y divide-gray-100 animate-in fade-in slide-in-from-top-3 duration-200"
                  id="wishlist-dropdown"
                >
                  <div className="p-4 bg-gradient-to-r from-teal-800 to-emerald-900 text-white flex justify-between items-center">
                    <div className="flex items-center space-x-1.5">
                      <Heart className="w-4 h-4 fill-white text-white animate-pulse" />
                      <span className="font-display font-bold text-sm tracking-wide">My Saved Sanctums</span>
                    </div>
                    <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-mono font-bold">
                      {savedHotels.length} Stays
                    </span>
                  </div>

                  {/* Saved Items lists */}
                  <div className="max-h-[340px] overflow-y-auto divide-y divide-gray-50 bg-white">
                    {savedHotels.length === 0 ? (
                      <div className="p-8 text-center space-y-2.5">
                        <Heart className="w-8 h-8 text-gray-200 mx-auto" />
                        <h4 className="font-display font-medium text-xs text-gray-900">Your wishlist is empty</h4>
                        <p className="text-[11px] text-gray-400 leading-relaxed max-w-xs mx-auto">
                          Click the heart button on any boutique hotel card to save it for your next refined journey.
                        </p>
                      </div>
                    ) : (
                      savedHotels.map((hotel) => (
                        <div key={hotel.id} className="p-3.5 flex items-center space-x-3 hover:bg-gray-50/50 transition-colors group">
                          <img 
                            src={hotel.images[0]} 
                            alt={hotel.name} 
                            className="w-16 h-16 rounded-xl object-cover flex-shrink-0 border border-gray-100 shadow-sm"
                          />
                          <div className="flex-grow min-w-0 space-y-0.5">
                            <div className="flex items-center justify-between">
                              <span className="text-[9px] font-mono font-bold text-teal-600 flex items-center space-x-0.5">
                                <MapPin className="w-2.5 h-2.5" />
                                <span className="truncate">{hotel.city}, {hotel.country}</span>
                              </span>
                              <div className="flex items-center space-x-0.5 text-[10px] bg-amber-50 px-1.5 py-0.2 rounded text-amber-800 font-bold border border-amber-100/50">
                                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                                <span className="font-mono">{hotel.rating}</span>
                              </div>
                            </div>
                            
                            <h4 className="font-bold text-xs text-gray-900 truncate tracking-tight">{hotel.name}</h4>
                            
                            <div className="flex items-baseline justify-between pt-1">
                              <div>
                                <span className="text-[10px] text-gray-400 font-mono">from </span>
                                <span className="text-xs font-bold font-mono text-gray-900">${hotel.basePrice}</span>
                                <span className="text-[9px] text-gray-500">/night</span>
                              </div>

                              <button
                                onClick={() => {
                                  onSelectHotel(hotel.id);
                                  setShowSavedDropdown(false);
                                }}
                                className="inline-flex items-center space-x-0.5 text-[10px] font-bold text-teal-600 hover:text-teal-700 group/btn cursor-pointer"
                              >
                                <span>Inspect</span>
                                <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                              </button>
                            </div>
                          </div>

                          <button
                            onClick={() => onToggleSaveHotel(hotel.id)}
                            className="p-1.5 rounded-lg hover:bg-red-50 text-gray-300 hover:text-red-500 transition-colors flex-shrink-0 cursor-pointer"
                            title="Remove from Saved Sanctums"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  {savedHotels.length > 0 && (
                    <div className="p-3 bg-gray-50 text-center">
                      <button
                        onClick={() => {
                          onNavigate('list');
                          setShowSavedDropdown(false);
                        }}
                        className="text-[11px] font-bold text-teal-700 hover:text-teal-900 cursor-pointer"
                      >
                        Compare All Saved Properties
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="hidden sm:flex items-center space-x-1 px-3 py-1.5 bg-yellow-50 text-yellow-800 rounded-full text-xs font-semibold border border-yellow-100 select-none">
              <Sparkles className="w-3.5 h-3.5 text-yellow-600 mr-1" />
              <span>Premium Collection</span>
            </div>
            
            <div className="h-8 w-px bg-gray-200"></div>

            <button 
              className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-gray-50 hover:bg-teal-50 border border-gray-100 transition-all text-sm font-medium text-gray-700 hover:text-teal-700 cursor-pointer"
              id="nav-auth-btn"
            >
              <User className="w-4 h-4 text-gray-400" />
              <span className="hidden sm:inline">Sign In</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
