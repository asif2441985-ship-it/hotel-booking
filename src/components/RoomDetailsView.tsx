import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Star, MapPin, Users, Maximize, Bed, CheckCircle, Flame, Waves, Tv, Copy, Sparkles, Plus, Check } from 'lucide-react';
import { Hotel, Room, Review } from '../types';

interface RoomDetailsViewProps {
  hotel: Hotel;
  onBack: () => void;
  onBookRoom: (room: Room) => void;
}

export default function RoomDetailsView({ hotel, onBack, onBookRoom }: RoomDetailsViewProps) {
  const [activeImage, setActiveImage] = useState(hotel.images[0]);
  const [reviewsList, setReviewsList] = useState<Review[]>(hotel.reviews);
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newName, setNewName] = useState('');
  const [showAddReview, setShowAddReview] = useState(false);

  // Handle Review submission
  const handleAddReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newComment.trim()) return;

    const review: Review = {
      id: Math.random().toString(36).substr(2, 9),
      guestName: newName,
      rating: newRating,
      date: new Date().toISOString().split('T')[0],
      comment: newComment,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80'
    };

    setReviewsList([review, ...reviewsList]);
    setNewName('');
    setNewComment('');
    setNewRating(5);
    setShowAddReview(false);
  };

  return (
    <div className="space-y-10">
      {/* Navigation & Breadcrumb */}
      <div>
        <button
          onClick={onBack}
          className="inline-flex items-center space-x-2 text-sm text-gray-500 hover:text-teal-600 font-semibold transition-colors cursor-pointer"
          id="back-to-results-btn"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Hotel Explore</span>
        </button>
      </div>

      {/* Main Hotel Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Pictures Gallery Column */}
        <div className="lg:col-span-7 space-y-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-[420px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm"
          >
            <img 
              src={activeImage} 
              alt={hotel.name} 
              className="w-full h-full object-cover transition-all"
            />
          </motion.div>

          <div className="flex gap-3 overflow-x-auto pb-2">
            {hotel.images.map((imgUrl, index) => (
              <button
                key={index}
                onClick={() => setActiveImage(imgUrl)}
                className={`w-28 h-20 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                  activeImage === imgUrl ? 'border-teal-600 scale-95 shadow' : 'border-transparent opacity-85 hover:opacity-100'
                }`}
              >
                <img src={imgUrl} alt="Thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Hotel Details Summary Column */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="inline-flex items-center space-x-1 bg-teal-50 px-3 py-1.5 rounded-full border border-teal-100 text-teal-800 text-[10px] font-bold tracking-wider uppercase font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Highly Recommended Sanctuary</span>
            </div>

            <div className="space-y-1.5">
              <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-gray-1000">
                {hotel.name}
              </h1>
              <div className="flex items-center space-x-1 text-teal-600 text-xs font-mono font-bold uppercase tracking-wider">
                <MapPin className="w-4 h-4" />
                <span>{hotel.city}, {hotel.country}</span>
              </div>
              <p className="text-xs text-gray-400 font-mono italic">{hotel.address}</p>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1 bg-white px-3 py-1.5 rounded-xl border border-gray-100 shadow-sm">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="text-sm font-bold font-mono text-gray-900">{hotel.rating}</span>
              </div>
              <span className="text-xs text-gray-400 font-mono">
                From {reviewsList.length} global traveler reviews
              </span>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed font-light">
              {hotel.description}
            </p>
          </div>

          {/* Premium Amenities list */}
          <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100 space-y-3">
            <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">Hotel General Amenities</h4>
            <div className="grid grid-cols-2 gap-2.5">
              {hotel.amenities.map(amenity => (
                <div key={amenity} className="flex items-center space-x-2 text-xs text-gray-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0"></span>
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Accommodation / Rooms */}
      <section className="space-y-6 pt-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            Select Your Chamber Typology
          </h2>
          <p className="text-sm text-gray-500">
            Each room includes high luxury linen sheets, organic cosmetics, the custom tea kit, and free priority check-in
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {hotel.rooms.map((room) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="relative h-60 overflow-hidden">
                <img 
                  src={room.images[0] || hotel.images[1]} 
                  alt={room.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl text-xs font-mono font-bold text-teal-800 shadow-sm border border-gray-100">
                  ${room.pricePerNight} / NIGHT
                </div>
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <h3 className="font-display font-bold text-lg text-gray-900 line-clamp-1">{room.name}</h3>
                    <span className="text-[10px] uppercase font-bold tracking-wider font-mono bg-teal-50 text-teal-700 px-2.5 py-0.5 rounded border border-teal-100">
                      {room.type}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed font-light line-clamp-2">
                    {room.description}
                  </p>
                </div>

                {/* Specific features icons */}
                <div className="grid grid-cols-3 gap-3 bg-gray-50/50 p-3 rounded-xl border border-gray-100/50 text-[11px] text-gray-500 font-medium">
                  <div className="flex items-center space-x-1.5">
                    <Maximize className="w-3.5 h-3.5 text-teal-500" />
                    <span>{room.size} sq ft</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Bed className="w-3.5 h-3.5 text-teal-500" />
                    <span>{room.bedType}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Users className="w-3.5 h-3.5 text-teal-500" />
                    <span>Sleeps {room.capacity}</span>
                  </div>
                </div>

                {/* Room Amenities checklists */}
                <div className="flex flex-wrap gap-1.5">
                  {room.amenities.map(a => (
                    <span key={a} className="text-[9px] font-semibold text-gray-500 bg-gray-50 border border-gray-100/70 px-2 py-0.5 rounded">
                      {a}
                    </span>
                  ))}
                </div>

                <div className="pt-2 border-t border-gray-50 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-400 font-mono text-left block">Est. Nightly Rate</span>
                    <span className="text-base font-bold font-mono text-gray-900">${room.pricePerNight} USD</span>
                  </div>

                  <button
                    onClick={() => onBookRoom(room)}
                    className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold shadow-md shadow-teal-600/15 cursor-pointer hover:-translate-y-0.5 transition-all text-center"
                    id={`book-room-btn-${room.id}`}
                  >
                    Reserve Chamber
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Guest Reviews Section */}
      <section className="border-t border-gray-100 pt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-gray-900">Guest Experience Statements</h2>
          <p className="text-xs text-gray-500 leading-relaxed font-light">
            Read direct experiences from travelers who stayed at this hotel. Our comments are collected after verified checking out.
          </p>
          
          <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 space-y-4">
            <div className="flex justify-between items-center text-xs font-semibold font-mono">
              <span className="text-gray-400">AVERAGE TRAVELER SCORE</span>
              <span className="text-teal-700 bg-teal-55 bg-teal-50 py-0.5 px-2 rounded">{hotel.rating} / 5</span>
            </div>
            
            <button
              onClick={() => setShowAddReview(!showAddReview)}
              className="w-full py-2.5 bg-white text-gray-800 hover:bg-teal-50 hover:text-teal-700 rounded-xl text-xs font-bold border border-gray-200 transition-all shadow-sm flex items-center justify-center space-x-1 px-4 cursor-pointer"
            >
              <Plus className="w-4 h-4 mr-1 text-teal-600" />
              <span>Leave Verified Review</span>
            </button>
          </div>
        </div>

        {/* Reviews List & Write Reviews */}
        <div className="lg:col-span-2 space-y-6">
          {showAddReview && (
            <motion.form
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              onSubmit={handleAddReviewSubmit}
              className="bg-teal-50/50 p-5 rounded-2xl border border-teal-100 space-y-4 ml-0"
            >
              <h4 className="font-display font-bold text-sm text-teal-950">Add Your Mock Verified Review</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 font-mono uppercase mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g. John Doe"
                    className="w-full bg-white border border-gray-200 text-xs rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 font-mono uppercase mb-1">Experience Rating</label>
                  <select
                    value={newRating}
                    onChange={(e) => setNewRating(parseInt(e.target.value))}
                    className="w-full bg-white border border-gray-200 text-xs rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-teal-500 text-gray-700 font-semibold"
                  >
                    <option value="5">5 Stars (Excellent)</option>
                    <option value="4">4 Stars (Great)</option>
                    <option value="3">3 Stars (Average)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 font-mono uppercase mb-1">Review Description</label>
                <textarea
                  required
                  rows={2}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Share details of your beautiful stay..."
                  className="w-full bg-white border border-gray-200 text-xs rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-teal-500 text-gray-700"
                ></textarea>
              </div>
              <div className="flex justify-end space-x-2 text-xs">
                <button
                  type="button"
                  onClick={() => setShowAddReview(false)}
                  className="px-3.5 py-2 text-gray-500 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-teal-600 text-white rounded-lg font-bold hover:bg-teal-700 shadow"
                >
                  Post Review
                </button>
              </div>
            </motion.form>
          )}

          <div className="space-y-6">
            {reviewsList.map((rev) => (
              <div key={rev.id} className="p-5 border-b border-gray-100 last:border-b-0 flex items-start space-x-4 bg-white rounded-xl shadow-sm">
                <img src={rev.avatar} alt="Avatar" className="w-10 h-10 rounded-full object-cover shadow-sm bg-gray-100" />
                <div className="flex-grow space-y-2">
                  <div className="flex justify-between items-center flex-wrap">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-bold text-sm text-gray-900">{rev.guestName}</h4>
                      <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-bold font-mono">Verified Guest</span>
                    </div>
                    <span className="text-[10px] font-mono text-gray-400">{rev.date}</span>
                  </div>

                  <div className="flex items-center space-x-0.5">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className={`w-3.5 h-3.5 ${idx < Math.round(rev.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} />
                    ))}
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed font-light italic">
                    "{rev.comment}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
