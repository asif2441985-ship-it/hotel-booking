export interface Room {
  id: string;
  name: string;
  type: 'standard' | 'deluxe' | 'suite' | 'penthouse';
  pricePerNight: number;
  capacity: number;
  size: number; // in sq ft
  bedType: string;
  amenities: string[];
  images: string[];
  description: string;
  available: boolean;
}

export interface Review {
  id: string;
  guestName: string;
  rating: number;
  date: string;
  comment: string;
  avatar: string;
}

export interface Hotel {
  id: string;
  name: string;
  city: string;
  country: string;
  address: string;
  rating: number; // out of 5
  reviewCount: number;
  description: string;
  basePrice: number;
  images: string[];
  featured: boolean;
  amenities: string[];
  coordinates: { lat: number; lng: number };
  rooms: Room[];
  reviews: Review[];
}

export interface Booking {
  id: string;
  hotelId: string;
  hotelName: string;
  hotelAddress: string;
  roomId: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  guestsCount: number;
  specialRequests?: string;
  totalNights: number;
  pricePerNight: number;
  totalPrice: number;
  taxAmount: number;
  serviceFee: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  paymentCardLast4: string;
  bookingDate: string;
  discountAmount?: number;
  promoCodeApplied?: string;
}

export interface SearchParams {
  destination: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}
