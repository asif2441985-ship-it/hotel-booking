import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ShieldCheck, CreditCard, Calendar, Users, Star, Mail, Phone, Info, Sparkles, CheckCircle, Ticket } from 'lucide-react';
import { Hotel, Room, Booking } from '../types';

interface BookingFormViewProps {
  hotel: Hotel;
  room: Room;
  initialCheckIn: string;
  initialCheckOut: string;
  initialGuests: number;
  onBack: () => void;
  onConfirmBooking: (booking: Booking) => void;
}

export interface ValidationErrors {
  checkIn?: string;
  checkOut?: string;
  guestsCount?: string;
  guestName?: string;
  guestEmail?: string;
  guestPhone?: string;
  cardName?: string;
  cardNumber?: string;
  cardExpiry?: string;
  cardCvv?: string;
}

export default function BookingFormView({
  hotel,
  room,
  initialCheckIn,
  initialCheckOut,
  initialGuests,
  onBack,
  onConfirmBooking
}: BookingFormViewProps) {
  // Active selected room type selection state
  const [activeRoom, setActiveRoom] = useState<Room>(room);

  // Booking Dates & Info State
  const [checkIn, setCheckIn] = useState(initialCheckIn || '2026-06-20');
  const [checkOut, setCheckOut] = useState(initialCheckOut || '2026-06-27');
  const [guestsCount, setGuestsCount] = useState(initialGuests || 2);
  const [specialRequests, setSpecialRequests] = useState('');

  // Guest Details State
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');

  // Credit Card Info State
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');

  // Promo Code / Discount State
  const [promoInput, setPromoInput] = useState('');
  const [discountStatus, setDiscountStatus] = useState<{
    code: string;
    percent: number;
    success: boolean;
    error: string;
  } | null>(null);

  // Validation Error Messages State
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

  const handleApplyPromo = () => {
    const trimmed = promoInput.trim().toUpperCase();
    if (!trimmed) return;

    if (trimmed === 'SANCTUARY20') {
      setDiscountStatus({ code: trimmed, percent: 20, success: true, error: '' });
    } else if (trimmed === 'WELCOME10') {
      setDiscountStatus({ code: trimmed, percent: 10, success: true, error: '' });
    } else if (trimmed === 'LUXURY') {
      setDiscountStatus({ code: trimmed, percent: 15, success: true, error: '' });
    } else {
      setDiscountStatus({ code: trimmed, percent: 0, success: false, error: 'Inapplicable or invalid code.' });
    }
  };

  // Surcharges & Calculations
  const calculatedStats = useMemo(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    // Calc nights
    const diffTime = end.getTime() - start.getTime();
    let diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (isNaN(diffDays) || diffDays <= 0) diffDays = 1;

    const baseCost = activeRoom.pricePerNight * diffDays;
    
    // Apply discount if active
    let discountAmount = 0;
    if (discountStatus && discountStatus.success) {
      discountAmount = Math.round(baseCost * (discountStatus.percent / 100));
    }

    const discountedBase = baseCost - discountAmount;
    const taxAmount = Math.round(discountedBase * 0.12); // 12% luxury surcharge
    const serviceFee = 45; // flat ecological & local resort fee
    const totalPrice = discountedBase + taxAmount + serviceFee;

    return {
      totalNights: diffDays,
      baseCost,
      discountAmount,
      taxAmount,
      serviceFee,
      totalPrice
    };
  }, [checkIn, checkOut, activeRoom.pricePerNight, discountStatus]);

  // Form Field Validation Logic
  const validateForm = (fieldsToValidate?: Partial<ValidationErrors>): boolean => {
    const newErrors: ValidationErrors = { ...errors };
    const currentCheckIn = fieldsToValidate && 'checkIn' in fieldsToValidate ? fieldsToValidate.checkIn! : checkIn;
    const currentCheckOut = fieldsToValidate && 'checkOut' in fieldsToValidate ? fieldsToValidate.checkOut! : checkOut;
    const currentGuests = fieldsToValidate && 'guestsCount' in fieldsToValidate ? Number(fieldsToValidate.guestsCount) : guestsCount;
    const currentName = fieldsToValidate && 'guestName' in fieldsToValidate ? fieldsToValidate.guestName! : guestName;
    const currentEmail = fieldsToValidate && 'guestEmail' in fieldsToValidate ? fieldsToValidate.guestEmail! : guestEmail;
    const currentPhone = fieldsToValidate && 'guestPhone' in fieldsToValidate ? fieldsToValidate.guestPhone! : guestPhone;
    const currentCardName = fieldsToValidate && 'cardName' in fieldsToValidate ? fieldsToValidate.cardName! : cardName;
    const currentCardNumber = fieldsToValidate && 'cardNumber' in fieldsToValidate ? fieldsToValidate.cardNumber! : cardNumber;
    const currentCardExpiry = fieldsToValidate && 'cardExpiry' in fieldsToValidate ? fieldsToValidate.cardExpiry! : cardExpiry;
    const currentCardCvv = fieldsToValidate && 'cardCvv' in fieldsToValidate ? fieldsToValidate.cardCvv! : cardCvv;

    const todayStr = '2026-06-13'; // Reference local time from metadata
    const today = new Date(todayStr);
    const checkInDate = new Date(currentCheckIn);
    const checkOutDate = new Date(currentCheckOut);

    // 1. Check-in Date checks
    if (!currentCheckIn) {
      newErrors.checkIn = 'Check-in date is required.';
    } else if (checkInDate < today) {
      newErrors.checkIn = 'Check-in date cannot be in the past.';
    } else {
      delete newErrors.checkIn;
    }

    // 2. Check-out Date checks
    if (!currentCheckOut) {
      newErrors.checkOut = 'Check-out date is required.';
    } else if (checkOutDate <= checkInDate) {
      newErrors.checkOut = 'Check-out must be at least one day after check-in.';
    } else {
      delete newErrors.checkOut;
    }

    // 3. Guests Capacity
    if (!currentGuests || currentGuests < 1) {
      newErrors.guestsCount = 'At least 1 guest is required.';
    } else if (currentGuests > activeRoom.capacity) {
      newErrors.guestsCount = `This chamber has a maximum capacity of ${activeRoom.capacity} guests.`;
    } else {
      delete newErrors.guestsCount;
    }

    // 4. Guest Name
    if (!currentName || currentName.trim().length < 2) {
      newErrors.guestName = 'Please enter lead guest\'s full legal name (minimum 2 characters).';
    } else {
      delete newErrors.guestName;
    }

    // 5. Guest Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!currentEmail) {
      newErrors.guestEmail = 'Email address is required.';
    } else if (!emailRegex.test(currentEmail)) {
      newErrors.guestEmail = 'Please provide a valid email format (e.g. name@domain.com).';
    } else {
      delete newErrors.guestEmail;
    }

    // 6. Guest Phone
    const phoneDigits = currentPhone.replace(/[^\d+]/g, '');
    if (!currentPhone) {
      newErrors.guestPhone = 'Telephone number is required.';
    } else if (phoneDigits.length < 7) {
      newErrors.guestPhone = 'Please provide a valid contact number (at least 7 digits).';
    } else {
      delete newErrors.guestPhone;
    }

    // 7. Card Name
    if (!currentCardName || currentCardName.trim().length < 2) {
      newErrors.cardName = 'Name on card is required.';
    } else {
      delete newErrors.cardName;
    }

    // 8. Card Number
    const rawCard = currentCardNumber.replace(/\s+/g, '');
    if (!currentCardNumber) {
      newErrors.cardNumber = 'Credit card number is required.';
    } else if (rawCard.length < 15 || rawCard.length > 16 || !/^\d+$/.test(rawCard)) {
      newErrors.cardNumber = 'Please enter a valid card number (15 or 16 digits).';
    } else {
      delete newErrors.cardNumber;
    }

    // 9. Card Expiry
    if (!currentCardExpiry) {
      newErrors.cardExpiry = 'Expiry is required.';
    } else if (!/^(0[1-9]|1[0-2])\/([0-9]{2})$/.test(currentCardExpiry)) {
      newErrors.cardExpiry = 'Expiry must be in MM/YY format.';
    } else {
      const parts = currentCardExpiry.split('/');
      const expMonth = parseInt(parts[0], 10);
      const expYear = parseInt('20' + parts[1], 10);
      const currentYear = 2026;
      const currentMonth = 6;
      if (expYear < currentYear || (expYear === currentYear && expMonth < currentMonth)) {
        newErrors.cardExpiry = 'This card is expired.';
      } else {
        delete newErrors.cardExpiry;
      }
    }

    // 10. Card CVV
    if (!currentCardCvv) {
      newErrors.cardCvv = 'CVV is required.';
    } else if (currentCardCvv.length < 3) {
      newErrors.cardCvv = 'CVV must be 3 or 4 digits.';
    } else {
      delete newErrors.cardCvv;
    }

    setErrors(newErrors);
    
    // Return true if no error messages are present
    return Object.keys(newErrors).length === 0;
  };

  const clearFieldError = (fieldName: keyof ValidationErrors) => {
    setErrors(prev => {
      const updated = { ...prev };
      delete updated[fieldName];
      return updated;
    });
  };

  const handleBlur = (fieldName: string) => {
    setTouched(prev => ({ ...prev, [fieldName]: true }));
    validateForm();
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();

    // Set all fields as touched to trigger full validation errors display
    const allTouched: typeof touched = {
      checkIn: true,
      checkOut: true,
      guestsCount: true,
      guestName: true,
      guestEmail: true,
      guestPhone: true,
      cardName: true,
      cardNumber: true,
      cardExpiry: true,
      cardCvv: true,
    };
    setTouched(allTouched);

    const isValid = validateForm();
    if (!isValid) {
      // Scroll to the first error
      const errorKeys = Object.keys(errors);
      if (errorKeys.length > 0) {
        const targetId = `error-${errorKeys[0]}`;
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
      return;
    }

    // Generate Booking Record
    const bookingRecord: Booking = {
      id: `SF-${Math.floor(100000 + Math.random() * 900000)}`,
      hotelId: hotel.id,
      hotelName: hotel.name,
      hotelAddress: hotel.address,
      roomId: activeRoom.id,
      roomName: activeRoom.name,
      checkIn,
      checkOut,
      guestName,
      guestEmail,
      guestPhone,
      guestsCount,
      specialRequests,
      totalNights: calculatedStats.totalNights,
      pricePerNight: activeRoom.pricePerNight,
      totalPrice: calculatedStats.totalPrice,
      taxAmount: calculatedStats.taxAmount,
      serviceFee: calculatedStats.serviceFee,
      status: 'confirmed',
      paymentCardLast4: cardNumber.replace(/\s+/g, '').slice(-4) || '4242',
      bookingDate: new Date().toISOString().split('T')[0],
      discountAmount: calculatedStats.discountAmount,
      promoCodeApplied: discountStatus && discountStatus.success ? discountStatus.code : undefined
    };

    onConfirmBooking(bookingRecord);
  };

  return (
    <div className="space-y-8">
      {/* Back button */}
      <div>
        <button
          onClick={onBack}
          className="inline-flex items-center space-x-2 text-sm text-gray-500 hover:text-teal-600 font-semibold transition-colors cursor-pointer"
          id="back-to-room-btn"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Room Selection</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Booking & Personal Details Form input Columns */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmitBooking} className="space-y-6" noValidate>
            {/* Travel Parameters section */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
              <h2 className="font-display font-bold text-lg text-gray-900 flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-teal-600" />
                <span>1. Verify Your Travel Window</span>
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-400 font-mono mb-1">Room / Chamber Type Selection</label>
                  <select
                    value={activeRoom.id}
                    onChange={(e) => {
                      const selected = hotel.rooms.find(r => r.id === e.target.value);
                      if (selected) {
                        setActiveRoom(selected);
                        // validation
                        const newGuests = guestsCount > selected.capacity ? selected.capacity : guestsCount;
                        if (guestsCount > selected.capacity) {
                          setGuestsCount(newGuests);
                        }
                        
                        // Recalculate validation context
                        setTimeout(() => {
                          validateForm({ guestsCount: String(newGuests) });
                        }, 50);
                      }
                    }}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-3 font-sans outline-none focus:ring-1 focus:ring-teal-500 text-xs font-semibold text-gray-700 cursor-pointer shadow-sm"
                  >
                    {hotel.rooms.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name} — ${r.pricePerNight} / night (Up to {r.capacity} guests)
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-400 font-mono mb-1">Check In</label>
                    <input
                      type="date"
                      required
                      value={checkIn}
                      onChange={(e) => {
                        setCheckIn(e.target.value);
                        setTouched(prev => ({ ...prev, checkIn: true }));
                      }}
                      onBlur={() => handleBlur('checkIn')}
                      className={`w-full bg-gray-50 border rounded-xl px-3 py-2.5 font-sans outline-none focus:ring-1 ${
                        touched.checkIn && errors.checkIn ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-teal-500'
                      }`}
                    />
                    {touched.checkIn && errors.checkIn && (
                      <p className="text-[10px] text-red-500 font-bold mt-1 font-mono" id="error-checkIn">
                        {errors.checkIn}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-400 font-mono mb-1">Check Out</label>
                    <input
                      type="date"
                      required
                      value={checkOut}
                      onChange={(e) => {
                        setCheckOut(e.target.value);
                        setTouched(prev => ({ ...prev, checkOut: true }));
                      }}
                      onBlur={() => handleBlur('checkOut')}
                      className={`w-full bg-gray-50 border rounded-xl px-3 py-2.5 font-sans outline-none focus:ring-1 ${
                        touched.checkOut && errors.checkOut ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-teal-500'
                      }`}
                    />
                    {touched.checkOut && errors.checkOut && (
                      <p className="text-[10px] text-red-500 font-bold mt-1 font-mono" id="error-checkOut">
                        {errors.checkOut}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-400 font-mono mb-1">Registered Guests</label>
                    <input
                      type="number"
                      min={1}
                      max={activeRoom.capacity}
                      required
                      value={guestsCount}
                      onChange={(e) => {
                        const val = parseInt(e.target.value) || 0;
                        setGuestsCount(val);
                        setTouched(prev => ({ ...prev, guestsCount: true }));
                      }}
                      onBlur={() => handleBlur('guestsCount')}
                      className={`w-full bg-gray-50 border rounded-xl px-3 py-2.5 font-sans outline-none focus:ring-1 ${
                        touched.guestsCount && errors.guestsCount ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-teal-500'
                      }`}
                    />
                    {touched.guestsCount && errors.guestsCount && (
                      <p className="text-[10px] text-red-500 font-bold mt-1 font-mono" id="error-guestsCount">
                        {errors.guestsCount}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Guest details section */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
              <h2 className="font-display font-bold text-lg text-gray-900 flex items-center space-x-2">
                <Users className="w-5 h-5 text-teal-600" />
                <span>2. Registered Guest Information</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold text-gray-700">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase font-bold text-gray-400 font-mono mb-1">Lead Guest Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter legal matching ID name..."
                    value={guestName}
                    onChange={(e) => {
                      setGuestName(e.target.value);
                      setTouched(prev => ({ ...prev, guestName: true }));
                    }}
                    onBlur={() => handleBlur('guestName')}
                    className={`w-full bg-gray-50 border rounded-xl px-3 py-2.5 outline-none focus:ring-1 ${
                      touched.guestName && errors.guestName ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-teal-500'
                    }`}
                    id="guest-name-input"
                  />
                  {touched.guestName && errors.guestName && (
                    <p className="text-[10px] text-red-500 font-bold mt-1 font-mono" id="error-guestName">
                      {errors.guestName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-400 font-mono mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      required
                      placeholder="e.g. guest@example.com"
                      value={guestEmail}
                      onChange={(e) => {
                        setGuestEmail(e.target.value);
                        setTouched(prev => ({ ...prev, guestEmail: true }));
                      }}
                      onBlur={() => handleBlur('guestEmail')}
                      className={`w-full bg-gray-50 border rounded-xl pl-10 pr-3 py-2.5 outline-none focus:ring-1 ${
                        touched.guestEmail && errors.guestEmail ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-teal-500'
                      }`}
                    />
                  </div>
                  {touched.guestEmail && errors.guestEmail && (
                    <p className="text-[10px] text-red-500 font-bold mt-1 font-mono" id="error-guestEmail">
                      {errors.guestEmail}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-400 font-mono mb-1">Telephone / Mobile Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +1 (555) 019-2834"
                      value={guestPhone}
                      onChange={(e) => {
                        setGuestPhone(e.target.value);
                        setTouched(prev => ({ ...prev, guestPhone: true }));
                      }}
                      onBlur={() => handleBlur('guestPhone')}
                      className={`w-full bg-gray-50 border rounded-xl pl-10 pr-3 py-2.5 outline-none focus:ring-1 ${
                        touched.guestPhone && errors.guestPhone ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-teal-500'
                      }`}
                    />
                  </div>
                  {touched.guestPhone && errors.guestPhone && (
                    <p className="text-[10px] text-red-500 font-bold mt-1 font-mono" id="error-guestPhone">
                      {errors.guestPhone}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase font-bold text-gray-400 font-mono mb-1">Special Inquiries / Requests (Optional)</label>
                  <textarea
                    rows={2}
                    placeholder="e.g., late check-in, dietary needs, feather-free pillows, ocean facing priority..."
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 outline-none focus:ring-1 focus:ring-teal-500 text-xs text-gray-700"
                  ></textarea>
                </div>
              </div>
            </div>

            {/* Credit card section */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
              <div className="flex justify-between items-center flex-wrap gap-2">
                <h2 className="font-display font-bold text-lg text-gray-900 flex items-center space-x-2">
                  <CreditCard className="w-5 h-5 text-teal-600" />
                  <span>3. Guarantee Reservation Card</span>
                </h2>
                
                <div className="inline-flex items-center space-x-1.5 bg-gray-50 px-2.5 py-1 rounded border border-gray-150 text-[10px] font-bold text-teal-700 font-mono">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>SECURE SSL 256-BIT</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs font-semibold text-gray-700">
                <div className="sm:col-span-4">
                  <label className="block text-[10px] uppercase font-bold text-gray-400 font-mono mb-1">Credit Card Holder Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter name exactly as printed..."
                    value={cardName}
                    onChange={(e) => {
                      setCardName(e.target.value);
                      setTouched(prev => ({ ...prev, cardName: true }));
                    }}
                    onBlur={() => handleBlur('cardName')}
                    className={`w-full bg-gray-50 border rounded-xl px-3 py-2.5 outline-none focus:ring-1 ${
                      touched.cardName && errors.cardName ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-teal-500'
                    }`}
                  />
                  {touched.cardName && errors.cardName && (
                    <p className="text-[10px] text-red-500 font-bold mt-1 font-mono" id="error-cardName">
                      {errors.cardName}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase font-bold text-gray-400 font-mono mb-1">Card Number</label>
                  <input
                    type="text"
                    required
                    value={cardNumber}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
                      const formatted = val.match(/.{1,4}/g)?.join(' ') || val;
                      setCardNumber(formatted.slice(0, 19));
                      setTouched(prev => ({ ...prev, cardNumber: true }));
                    }}
                    onBlur={() => handleBlur('cardNumber')}
                    placeholder="xxxx xxxx xxxx 4242"
                    className={`w-full bg-gray-50 border rounded-xl px-3 py-2.5 outline-none focus:ring-1 text-gray-900 tracking-widest font-mono ${
                      touched.cardNumber && errors.cardNumber ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-teal-500'
                    }`}
                  />
                  {touched.cardNumber && errors.cardNumber && (
                    <p className="text-[10px] text-red-500 font-bold mt-1 font-mono" id="error-cardNumber">
                      {errors.cardNumber}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-400 font-mono mb-1">Expiry Date</label>
                  <input
                    type="text"
                    required
                    placeholder="MM/YY"
                    maxLength={5}
                    value={cardExpiry}
                    onChange={(e) => {
                      let val = e.target.value.replace(/[^0-9]/g, '');
                      if (val.length > 2) {
                        val = val.slice(0, 2) + '/' + val.slice(2, 4);
                      }
                      setCardExpiry(val);
                      setTouched(prev => ({ ...prev, cardExpiry: true }));
                    }}
                    onBlur={() => handleBlur('cardExpiry')}
                    className={`w-full bg-gray-50 border rounded-xl px-3 py-2.5 outline-none focus:ring-1 font-mono text-center ${
                      touched.cardExpiry && errors.cardExpiry ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-teal-500'
                    }`}
                  />
                  {touched.cardExpiry && errors.cardExpiry && (
                    <p className="text-[10px] text-red-500 font-bold mt-1 font-mono" id="error-cardExpiry">
                      {errors.cardExpiry}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-400 font-mono mb-1">CVV Code</label>
                  <input
                    type="password"
                    required
                    maxLength={4}
                    placeholder="***"
                    value={cardCvv}
                    onChange={(e) => {
                      setCardCvv(e.target.value.replace(/[^0-9]/g, ''));
                      setTouched(prev => ({ ...prev, cardCvv: true }));
                    }}
                    onBlur={() => handleBlur('cardCvv')}
                    className={`w-full bg-gray-50 border rounded-xl px-3 py-2.5 outline-none focus:ring-1 font-mono text-center ${
                      touched.cardCvv && errors.cardCvv ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-teal-500'
                    }`}
                  />
                  {touched.cardCvv && errors.cardCvv && (
                    <p className="text-[10px] text-red-500 font-bold mt-1 font-mono" id="error-cardCvv">
                      {errors.cardCvv}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start space-x-2.5 pt-1 text-gray-400">
                <Info className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                <p className="text-[10px] leading-relaxed">
                  You will not be charged immediately. Your card serves as a guarantee. Full billing takes place during checking out inside the lobby. Cancel for free up to 48 hours before check-in.
                </p>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-2xl text-sm transition-all shadow-lg hover:-translate-y-0.5 cursor-pointer flex items-center justify-center space-x-2"
              id="submit-booking-btn"
            >
              <CheckCircle className="w-5 h-5" />
              <span>Confirm Verified Booking</span>
            </button>
          </form>
        </div>

        {/* Selected Hotel Room Card Sidebar Column (Calculations Box) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Quick Recap of what's being booked */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-base text-gray-900 border-b border-gray-50 pb-3 font-mono text-xs uppercase text-gray-400">Booking Summary</h3>

            <div className="flex space-x-4">
              <img
                src={activeRoom.images[0] || hotel.images[0]}
                alt={activeRoom.name}
                className="w-20 h-20 rounded-xl object-cover flex-shrink-0 border border-gray-100 rounded"
              />
              <div className="space-y-0.5">
                <h4 className="font-bold text-sm text-gray-900">{hotel.name}</h4>
                <div className="flex items-center text-teal-600 text-xs font-mono font-medium">
                  <span>{hotel.city}, {hotel.country}</span>
                </div>
                <p className="text-[11px] font-semibold text-gray-500 font-mono bg-teal-50/50 text-teal-800 border border-teal-100 rounded px-1.5 py-0.2 select-none inline-block">{activeRoom.name}</p>
              </div>
            </div>

            {/* Travel metrics check */}
            <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl text-xs font-bold font-mono text-gray-600 mt-2">
              <div>
                <span className="text-[9px] text-gray-400 block tracking-wider font-semibold">CHECK IN</span>
                <span className="text-gray-900 font-sans">{checkIn}</span>
              </div>
              <div>
                <span className="text-[9px] text-gray-400 block tracking-wider font-semibold">CHECK OUT</span>
                <span className="text-gray-900 font-sans">{checkOut}</span>
              </div>
              <div>
                <span className="text-[9px] text-gray-400 block tracking-wider font-semibold">TOTAL DURATION</span>
                <span className="text-teal-700 font-sans">{calculatedStats.totalNights} Nights</span>
              </div>
              <div>
                <span className="text-[9px] text-gray-400 block tracking-wider font-semibold">GUEST LOAD</span>
                <span className="text-gray-900 font-sans">{guestsCount} guests / capacity {activeRoom.capacity}</span>
              </div>
            </div>

            <hr className="border-gray-50" />

            {/* In depth prices checkout calculations */}
            <div className="space-y-4">
              <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">Lobby Rate Breakdown</h4>
              <div className="space-y-2 text-xs font-medium text-gray-600">
                <div className="flex justify-between">
                  <span>Nightly Rate</span>
                  <span className="font-mono">${activeRoom.pricePerNight} USD</span>
                </div>
                <div className="flex justify-between">
                  <span>Room Cost Subtotal ({calculatedStats.totalNights} Nights)</span>
                  <span className="font-mono">${calculatedStats.baseCost} USD</span>
                </div>
                
                {calculatedStats.discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Voucher Discount</span>
                    <span className="font-mono">-${calculatedStats.discountAmount} USD</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Sovereign Tourist Tax & VAT (12%)</span>
                  <span className="font-mono">${calculatedStats.taxAmount} USD</span>
                </div>
                <div className="flex justify-between pb-2">
                  <span>StayFinder Green/Ecology Fee</span>
                  <span className="font-mono">${calculatedStats.serviceFee} USD</span>
                </div>

                <div className="border-t border-gray-100 pt-3 flex justify-between items-baseline">
                  <span className="font-display font-bold text-sm text-gray-900">Total Guarantee Price</span>
                  <div className="text-right">
                    <span className="text-xl font-bold font-mono text-teal-700">${calculatedStats.totalPrice}</span>
                    <span className="text-[9px] text-gray-400 font-mono block">All taxes styled in USD</span>
                  </div>
                </div>
              </div>
            </div>

            <hr className="border-gray-50" />

            {/* Voucher Code Box */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">Special Travel Vouchers</h4>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. SANCTUARY20"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                  className="flex-grow bg-gray-50 border border-gray-200 text-xs rounded-xl px-3 py-2 uppercase font-mono outline-none focus:ring-1 focus:ring-teal-500 font-bold"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="px-4 py-2 bg-gray-900 hover:bg-gray-850 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer select-none active:scale-95"
                >
                  Verify
                </button>
              </div>

              {discountStatus && (
                <div className={`text-[10px] font-bold font-mono ${discountStatus.success ? 'text-emerald-700 bg-emerald-50 border border-emerald-150 px-2.5 py-1.5 rounded-lg' : 'text-red-500 bg-red-50 border border-red-150 px-2.5 py-1.5 rounded-lg'}`}>
                  {discountStatus.success ? (
                    <span>✓ Code '{discountStatus.code}' Applied successfully! Saving {discountStatus.percent}% (-${calculatedStats.discountAmount} USD with code)</span>
                  ) : (
                    <span>✗ {discountStatus.error} Try SANCTUARY20 or WELCOME10</span>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Secure seals card */}
          <div className="bg-gray-50 border border-gray-100 p-5 rounded-2xl space-y-3.5 text-center">
            <Ticket className="w-8 h-8 text-teal-600 mx-auto" />
            <h4 className="font-display font-medium text-sm text-gray-800">Your Booking Is fully Protected</h4>
            <p className="text-[11px] text-gray-500 leading-relaxed max-w-xs mx-auto">
              StayFinder is a registered luxury bonding agency. Stays include comprehensive reservation insurance, alternative accommodation placement, and prompt concierge mediation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
