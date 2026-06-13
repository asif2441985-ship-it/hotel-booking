import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, SlidersHorizontal, Star, Award, Sliders, ArrowUpDown, RefreshCw, X, ChevronRight, Check, Heart } from 'lucide-react';
import { MOCK_HOTELS } from '../data';
import { Hotel, SearchParams } from '../types';

interface HotelListViewProps {
  initialSearch: SearchParams;
  onSelectHotel: (hotelId: string) => void;
  savedHotelIds: string[];
  onToggleSaveHotel: (hotelId: string) => void;
}

export default function HotelListView({ 
  initialSearch, 
  onSelectHotel,
  savedHotelIds,
  onToggleSaveHotel
}: HotelListViewProps) {
  // Filters State
  const [destination, setDestination] = useState(initialSearch.destination || '');
  const [maxPrice, setMaxPrice] = useState(1500);
  const [minRating, setMinRating] = useState<number | null>(null);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'rating' | 'priceAsc' | 'priceDesc' | 'reviews'>('rating');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Derive unique amenities from all mockup hotels
  const allAmenities = useMemo(() => {
    const list = new Set<string>();
    MOCK_HOTELS.forEach((h) => {
      h.amenities.forEach((a) => list.add(a));
    });
    return Array.from(list);
  }, []);

  // Filter & Sort Logic
  const filteredHotels = useMemo(() => {
    let list = [...MOCK_HOTELS];

    // Destination filter
    if (destination.trim()) {
      const query = destination.toLowerCase().trim();
      list = list.filter(
        (h) =>
          h.city.toLowerCase().includes(query) ||
          h.country.toLowerCase().includes(query) ||
          h.name.toLowerCase().includes(query)
      );
    }

    // Price filter
    list = list.filter((h) => h.basePrice <= maxPrice);

    // Rating filter
    if (minRating !== null) {
      list = list.filter((h) => h.rating >= minRating);
    }

    // Amenities filter
    if (selectedAmenities.length > 0) {
      list = list.filter((h) =>
        selectedAmenities.every((amenity) => h.amenities.includes(amenity))
      );
    }

    // Sorting
    list.sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'priceAsc') return a.basePrice - b.basePrice;
      if (sortBy === 'priceDesc') return b.basePrice - a.basePrice;
      if (sortBy === 'reviews') return b.reviewCount - a.reviewCount;
      return 0;
    });

    return list;
  }, [destination, maxPrice, minRating, selectedAmenities, sortBy]);

  const handleAmenityToggle = (amenity: string) => {
    if (selectedAmenities.includes(amenity)) {
      setSelectedAmenities(selectedAmenities.filter((a) => a !== amenity));
    } else {
      setSelectedAmenities([...selectedAmenities, amenity]);
    }
  };

  const resetAllFilters = () => {
    setDestination('');
    setMaxPrice(1500);
    setMinRating(null);
    setSelectedAmenities([]);
    setSortBy('rating');
  };

  return (
    <div className="space-y-6">
      {/* Search Header Banner */}
      <div className="bg-gradient-to-r from-teal-800 to-emerald-900 rounded-3xl p-6 sm:p-10 text-white shadow-lg shadow-teal-900/10">
        <div className="max-w-4xl space-y-4">
          <span className="text-xs bg-teal-500/35 border border-teal-400/20 rounded-full px-3 py-1 font-mono uppercase tracking-wider text-teal-200">
            Explorer Collection
          </span>
          <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight">
            Find Your Ideal Architectural Sanctuary
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-2">
            <div className="md:col-span-8 bg-white/10 backdrop-blur-md rounded-xl border border-white/15 px-4 py-2 flex items-center space-x-2.5">
              <Search className="w-5 h-5 text-teal-300" />
              <input
                type="text"
                placeholder="Search by hotel name, city (e.g. Maui, Tokyo, Paris)..."
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full text-white bg-transparent outline-none border-none placeholder-teal-100 text-sm focus:ring-0"
              />
              {destination && (
                <button onClick={() => setDestination('')} className="p-1 hover:bg-white/10 rounded">
                  <X className="w-4 h-4 text-white" />
                </button>
              )}
            </div>

            <div className="md:col-span-4 flex items-center justify-between bg-white text-gray-800 rounded-xl px-4 py-2 text-xs font-semibold">
              <span className="p-0.5 text-gray-400 font-mono">STAYS IDENTIFIED:</span>
              <span className="bg-teal-100 text-teal-800 px-2.5 py-0.5 rounded-full font-mono font-bold">
                {filteredHotels.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Desktop Sidebar Filters */}
        <div className="hidden lg:block space-y-6 bg-white p-6 rounded-2xl border border-gray-100 self-start shadow-sm sticky top-24">
          <div className="flex justify-between items-center pb-4 border-b border-gray-100">
            <div className="flex items-center space-x-2 font-bold text-gray-900">
              <SlidersHorizontal className="w-4 h-4 text-teal-600" />
              <span>Filter Options</span>
            </div>
            <button
              onClick={resetAllFilters}
              className="text-xs text-teal-600 hover:text-teal-700 font-semibold flex items-center space-x-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* Pricing slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">Max Night Budget</label>
              <span className="text-sm font-bold text-gray-900 font-mono">${maxPrice}</span>
            </div>
            <input
              type="range"
              min="200"
              max="1500"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              className="w-full accent-teal-600 cursor-pointer h-1 bg-gray-100 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-gray-400 font-mono">
              <span>$200</span>
              <span>$1500+</span>
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Quality Stars */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block font-mono">Minimum Score</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setMinRating(null)}
                className={`py-1.5 rounded-lg text-xs font-medium border transition-all ${
                  minRating === null
                    ? 'bg-teal-50 border-teal-200 text-teal-700 font-bold'
                    : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'
                }`}
              >
                All States
              </button>
              <button
                onClick={() => setMinRating(4.8)}
                className={`py-1.5 rounded-lg text-xs font-medium border transition-all flex items-center justify-center space-x-0.5 ${
                  minRating === 4.8
                    ? 'bg-teal-50 border-teal-200 text-teal-700 font-bold'
                    : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'
                }`}
              >
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>4.8+</span>
              </button>
              <button
                onClick={() => setMinRating(4.9)}
                className={`py-1.5 rounded-lg text-xs font-medium border transition-all flex items-center justify-center space-x-0.5 ${
                  minRating === 4.9
                    ? 'bg-teal-50 border-teal-200 text-teal-700 font-bold'
                    : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'
                }`}
              >
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>4.9+</span>
              </button>
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Amenities checkboxes */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block font-mono">Bespoke Amenities</label>
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {allAmenities.map((amenity) => {
                const checked = selectedAmenities.includes(amenity);
                return (
                  <label key={amenity} className="flex items-center space-x-2 text-xs text-gray-600 hover:text-gray-900 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleAmenityToggle(amenity)}
                      className="rounded border-gray-300 text-teal-600 focus:ring-teal-500 w-3.5 h-3.5"
                    />
                    <span className={checked ? 'text-teal-700 font-medium' : ''}>{amenity}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* List Content Area */}
        <div className="lg:col-span-3 space-y-6">
          {/* Controls Bar */}
          <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex-wrap gap-4">
            <button
              onClick={() => setShowMobileFilters(true)}
              className="lg:hidden flex items-center space-x-2 px-3 py-2 bg-gray-50 text-gray-700 rounded-xl hover:bg-teal-50 border border-gray-100 text-xs font-bold cursor-pointer"
            >
              <Sliders className="w-4 h-4 text-teal-600" />
              <span>Filters ({selectedAmenities.length + (minRating ? 1 : 0)})</span>
            </button>

            <div className="flex items-center space-x-2 text-xs text-gray-400 font-semibold font-mono">
              <span>SHOWING:</span>
              <span className="text-gray-900">{filteredHotels.length} of {MOCK_HOTELS.length} properties</span>
            </div>

            <div className="flex items-center space-x-2">
              <ArrowUpDown className="w-4 h-4 text-teal-600" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="text-xs font-semibold bg-gray-50 border border-gray-100 rounded-xl px-2.5 py-1.5 outline-none focus:ring-1 focus:ring-teal-500 text-gray-800"
              >
                <option value="rating">Sort by: Curated Stars</option>
                <option value="priceAsc">Sort by: Price (Low to High)</option>
                <option value="priceDesc">Sort by: Price (High to Low)</option>
                <option value="reviews">Sort by: Review Volume</option>
              </select>
            </div>
          </div>

          {/* Grid / List Cards */}
          {filteredHotels.length === 0 ? (
            <div className="text-center bg-gray-50 py-16 px-6 rounded-2xl border border-gray-100 space-y-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-gray-400">
                <Sliders className="w-6 h-6" />
              </div>
              <h3 className="font-display font-medium text-lg text-gray-900">No matching hotels found</h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">
                No hotels match your direct requirements. Try loosening your price filters, selecting fewer premium amenities, or searching for a different destination.
              </p>
              <button
                onClick={resetAllFilters}
                className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold shadow-sm cursor-pointer"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredHotels.map((hotel, index) => (
                <motion.div
                  key={hotel.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.4) }}
                  className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition-all grid grid-cols-1 md:grid-cols-12 gap-0 md:h-[260px] group"
                >
                  {/* Hotel Picture Column */}
                  <div className="md:col-span-4 relative overflow-hidden h-52 md:h-full">
                    <img
                      src={hotel.images[0]}
                      alt={hotel.name}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    />
                    {hotel.featured && (
                      <div className="absolute top-3 left-3 bg-teal-600 text-white text-[9px] font-bold uppercase tracking-wider font-mono px-2 py-1 rounded shadow-md z-15">
                        Signature Collection
                      </div>
                    )}

                    {/* Wishlist Toggle Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSaveHotel(hotel.id);
                      }}
                      className="absolute top-3 right-3 p-2.5 rounded-full bg-white/95 backdrop-blur-md text-gray-700 hover:text-red-500 border border-gray-100/50 hover:bg-white shadow-md transition-all active:scale-90 cursor-pointer z-20 group/heart"
                      aria-label="Save to Wishlist"
                    >
                      <Heart className={`w-3.5 h-3.5 transition-transform group-hover/heart:scale-110 ${savedHotelIds.includes(hotel.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                    </button>
                  </div>

                  {/* Hotel Details Column */}
                  <div className="md:col-span-5 p-6 flex flex-col justify-between space-y-3.5">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-1.5 text-gray-400 text-[10px] font-mono tracking-wider uppercase font-bold">
                        <MapPin className="w-3 h-3 text-teal-600" />
                        <span>{hotel.city}, {hotel.country}</span>
                      </div>
                      <h3 className="font-display font-bold text-lg sm:text-xl text-gray-900 leading-tight group-hover:text-teal-700 transition-colors">
                        {hotel.name}
                      </h3>
                      <p className="text-gray-500 text-xs font-mono">{hotel.address}</p>
                    </div>

                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 md:line-clamp-3">
                      {hotel.description}
                    </p>

                    {/* Key features */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {hotel.amenities.slice(0, 4).map((a) => (
                        <span key={a} className="text-[9px] font-bold tracking-tight text-gray-500 bg-gray-50 px-2.5 py-0.5 rounded border border-gray-100 flex items-center space-x-1">
                          <span className="w-1 h-1 rounded-full bg-teal-500"></span>
                          <span>{a}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Hotel Booking / Pricing Column */}
                  <div className="md:col-span-3 border-t md:border-t-0 md:border-l border-gray-100 p-6 flex flex-col justify-between bg-gray-50/50 md:text-right">
                    <div className="flex md:flex-col justify-between md:justify-start items-center md:items-end space-y-1">
                      {/* Rating details */}
                      <div className="flex items-center space-x-1.5 bg-white px-2.5 py-1 rounded shadow-sm border border-gray-100">
                        <span className="text-[10px] text-gray-400 font-semibold uppercase font-mono">RATING</span>
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span className="text-xs font-bold font-mono text-gray-900">{hotel.rating}</span>
                      </div>
                      
                      <span className="text-[10px] text-gray-400 font-mono pt-1">
                        From {hotel.reviewCount} customer reviews
                      </span>
                    </div>

                    <div className="pt-4 md:pt-0">
                      <span className="text-gray-400 text-[10px] uppercase font-mono tracking-wider block">Prices from</span>
                      <div className="flex items-baseline md:justify-end space-x-0.5">
                        <span className="text-2xl font-bold font-mono text-gray-900">${hotel.basePrice}</span>
                        <span className="text-gray-500 text-xs">/night</span>
                      </div>
                      <span className="text-[9px] text-emerald-600 font-bold block mb-3">Taxes & Resort Fees Included</span>

                      <button
                        onClick={() => onSelectHotel(hotel.id)}
                        className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold shadow-sm hover:-translate-y-0.5 transition-all outline-none cursor-pointer flex items-center justify-center space-x-1.5 group"
                      >
                        <span>Examine Rooms</span>
                        <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Drawer Slide-in Mock Filters */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 overflow-hidden lg:hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={() => setShowMobileFilters(false)}></div>
          <div className="absolute inset-y-0 left-0 max-w-full flex">
            <div className="w-screen max-w-md bg-white p-6 space-y-6 overflow-y-auto shadow-2xl relative">
              <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                <div className="flex items-center space-x-2 font-bold text-gray-900">
                  <SlidersHorizontal className="w-4 h-4 text-teal-600" />
                  <span>Filter Options</span>
                </div>
                <button onClick={() => setShowMobileFilters(false)} className="p-1 rounded-lg hover:bg-gray-100">
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              {/* Pricing slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">Max Night Budget</label>
                  <span className="text-sm font-bold text-gray-900 font-mono">${maxPrice}</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="1500"
                  step="50"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                  className="w-full accent-teal-600 cursor-pointer h-1 bg-gray-100 rounded-lg"
                />
              </div>

              <hr className="border-gray-100" />

              {/* Quality Stars */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block font-mono">Minimum Score</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setMinRating(null)}
                    className={`py-2 rounded-lg text-xs font-semibold border transition-all ${
                      minRating === null
                        ? 'bg-teal-50 border-teal-200 text-teal-700'
                        : 'bg-white border-gray-200 text-gray-500'
                    }`}
                  >
                    All Stays
                  </button>
                  <button
                    onClick={() => setMinRating(4.8)}
                    className={`py-2 rounded-lg text-xs font-semibold border transition-all flex items-center justify-center space-x-0.5 ${
                      minRating === 4.8
                        ? 'bg-teal-50 border-teal-200 text-teal-700'
                        : 'bg-white border-gray-200 text-gray-500'
                    }`}
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>4.8+</span>
                  </button>
                  <button
                    onClick={() => setMinRating(4.9)}
                    className={`py-2 rounded-lg text-xs font-semibold border transition-all flex items-center justify-center space-x-0.5 ${
                      minRating === 4.9
                        ? 'bg-teal-50 border-teal-200 text-teal-700'
                        : 'bg-white border-gray-200 text-gray-500'
                    }`}
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>4.9+</span>
                  </button>
                </div>
              </div>

              <hr className="border-gray-100" />

              {/* Amenities checkboxes */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block font-mono">Amenities</label>
                <div className="space-y-2.5">
                  {allAmenities.map((amenity) => {
                    const checked = selectedAmenities.includes(amenity);
                    return (
                      <label key={amenity} className="flex items-center space-x-2.5 text-xs text-gray-600 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleAmenityToggle(amenity)}
                          className="rounded border-gray-300 text-teal-600 focus:ring-teal-500 w-4 h-4"
                        />
                        <span className={checked ? 'text-teal-700 font-bold' : ''}>{amenity}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold text-center"
                >
                  Apply Filter Setup ({filteredHotels.length} Stays)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
