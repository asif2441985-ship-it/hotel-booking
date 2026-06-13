import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import HotelListView from './components/HotelListView';
import RoomDetailsView from './components/RoomDetailsView';
import BookingFormView from './components/BookingFormView';
import ConfirmationView from './components/ConfirmationView';
import { MOCK_HOTELS } from './data';
import { SearchParams, Hotel, Room, Booking } from './types';

type PageState = 'home' | 'list' | 'details' | 'booking' | 'confirmation';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageState>('home');
  const [searchParams, setSearchParams] = useState<SearchParams>({
    destination: '',
    checkIn: '2026-06-20',
    checkOut: '2026-06-27',
    guests: 2,
  });
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  // Saved Hotels State
  const [savedHotelIds, setSavedHotelIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('stayfinder_saved_hotels');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Persist saved entries
  useEffect(() => {
    try {
      localStorage.setItem('stayfinder_saved_hotels', JSON.stringify(savedHotelIds));
    } catch (e) {
      console.error('Error saving wishlist to localStorage:', e);
    }
  }, [savedHotelIds]);

  const toggleSaveHotel = (hotelId: string) => {
    setSavedHotelIds(prev =>
      prev.includes(hotelId) ? prev.filter(id => id !== hotelId) : [...prev, hotelId]
    );
  };

  // Search Submit callback from HomeView
  const handleSearch = (params: SearchParams) => {
    setSearchParams(params);
    setCurrentPage('list');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Navigating to direct destination from popular list
  const handleNavigateToPopular = (destinationName: string) => {
    setSearchParams({
      destination: destinationName,
      checkIn: '2026-06-20',
      checkOut: '2026-06-27',
      guests: 2,
    });
    setCurrentPage('list');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Select Hotel card callback
  const handleSelectHotel = (hotelId: string) => {
    const hotel = MOCK_HOTELS.find((h) => h.id === hotelId);
    if (hotel) {
      setSelectedHotel(hotel);
      setCurrentPage('details');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Select Room card callback
  const handleBookRoom = (room: Room) => {
    setSelectedRoom(room);
    setCurrentPage('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Confirm Booking payload checkout callback
  const handleConfirmBooking = (bookingRecord: Booking) => {
    setConfirmedBooking(bookingRecord);
    setCurrentPage('confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateNavbar = (page: 'home' | 'list') => {
    if (page === 'home') {
      setSearchParams({
        destination: '',
        checkIn: '2026-06-20',
        checkOut: '2026-06-27',
        guests: 2,
      });
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans" id="applet-body">
      {/* Premium Navbar */}
      <Navbar 
        onNavigate={handleNavigateNavbar} 
        currentPage={currentPage}
        savedHotelIds={savedHotelIds}
        onToggleSaveHotel={toggleSaveHotel}
        onSelectHotel={handleSelectHotel}
      />

      {/* Main Responsive Canvas / Page Content */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {currentPage === 'home' && (
          <HomeView
            onSearch={handleSearch}
            onSelectHotel={handleSelectHotel}
            onNavigateToPopular={handleNavigateToPopular}
            savedHotelIds={savedHotelIds}
            onToggleSaveHotel={toggleSaveHotel}
          />
        )}

        {currentPage === 'list' && (
          <HotelListView
            initialSearch={searchParams}
            onSelectHotel={handleSelectHotel}
            savedHotelIds={savedHotelIds}
            onToggleSaveHotel={toggleSaveHotel}
          />
        )}

        {currentPage === 'details' && selectedHotel && (
          <RoomDetailsView
            hotel={selectedHotel}
            onBack={() => setCurrentPage('list')}
            onBookRoom={handleBookRoom}
          />
        )}

        {currentPage === 'booking' && selectedHotel && selectedRoom && (
          <BookingFormView
            hotel={selectedHotel}
            room={selectedRoom}
            initialCheckIn={searchParams.checkIn}
            initialCheckOut={searchParams.checkOut}
            initialGuests={searchParams.guests}
            onBack={() => setCurrentPage('details')}
            onConfirmBooking={handleConfirmBooking}
          />
        )}

        {currentPage === 'confirmation' && confirmedBooking && (
          <ConfirmationView
            booking={confirmedBooking}
            onNavigateHome={() => handleNavigateNavbar('home')}
          />
        )}
      </main>

      {/* Styled Luxury Footer */}
      <Footer onNavigate={handleNavigateNavbar} />
    </div>
  );
}
