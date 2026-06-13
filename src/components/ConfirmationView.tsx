import React, { useState } from 'react';
import { Check, Compass, MapPin, Calendar, Users, Phone, Mail, FileText, Printer, Home, Sparkles, Copy } from 'lucide-react';
import { Booking } from '../types';

interface ConfirmationViewProps {
  booking: Booking;
  onNavigateHome: () => void;
}

export default function ConfirmationView({ booking, onNavigateHome }: ConfirmationViewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(booking.id || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-3xl mx-auto space-y-10 px-2 sma:px-6">
      {/* Dynamic Celebration Entrance Banner */}
      <div className="text-center space-y-3 pt-6" id="confirmation-header">
        <div className="w-16 h-16 bg-teal-50 rounded-full border border-teal-200 flex items-center justify-center mx-auto text-teal-600 shadow-sm animate-bounce">
          <Check className="w-8 h-8" />
        </div>
        <div className="inline-flex items-center space-x-1.5 bg-yellow-50 text-yellow-800 border border-yellow-250 text-[10px] uppercase font-bold px-2.5 py-1 rounded-full font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Reserving Authenticated</span>
        </div>
        <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-gray-900 leading-none">
          Congratulations, {booking.guestName}!
        </h1>
        <p className="text-sm text-gray-500 max-w-md mx-auto">
          Your travel sanctuary is secured. We sent a detailed confirmation invoice and regional guide pack directly to <span className="font-semibold text-gray-800">{booking.guestEmail}</span>.
        </p>
      </div>

      {/* passbook-styled luxury receipt */}
      <div className="bg-white rounded-3xl border border-gray-150 shadow-xl overflow-hidden relative" id="ticket-pass">
        
        {/* Top Header Ticket Band */}
        <div className="bg-teal-600 text-white p-6 sm:px-8 sm:py-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-teal-700">
          <div className="flex items-center space-x-2">
            <Compass className="w-6 h-6 animate-spin-slow text-teal-200" />
            <span className="font-display text-lg font-bold">STAYFINDER PASSBOOK</span>
          </div>
          
          <div className="text-left sm:text-right font-mono">
            <span className="text-[10px] text-teal-200 uppercase font-semibold block">STATUS CODE</span>
            <span className="text-xs bg-white/20 px-2 py-0.5 rounded font-bold uppercase tracking-wide">CONFIRMED (V-GUEST)</span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-8 bg-gradient-to-b from-white to-gray-50/50">
          
          <div className="flex justify-between items-start border-b border-gray-100 pb-5">
            <div>
              <span className="text-[10px] text-gray-400 font-mono tracking-wider block uppercase">ACCOMMODATION</span>
              <h2 className="font-display font-semibold text-lg sm:text-xl text-gray-900 leading-tight">
                {booking.hotelName}
              </h2>
              <div className="flex items-center space-x-1 text-gray-500 text-xs mt-1">
                <MapPin className="w-3.5 h-3.5 text-teal-600" />
                <span>{booking.hotelAddress}</span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-gray-400 font-mono tracking-wider block uppercase">REFERENCE NO</span>
              <div className="flex items-center space-x-1.5 justify-end">
                <span className="text-base sm:text-lg font-bold font-mono text-teal-700">{booking.id}</span>
                <button 
                  onClick={handleCopyCode} 
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer text-gray-400 hover:text-teal-600"
                  title="Copy Reference"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
              {copied && <span className="text-[9px] text-emerald-600 font-bold block">Copied to clipboard!</span>}
            </div>
          </div>

          {/* Details segment metrics boarding card */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
            <div>
              <span className="text-[9px] text-gray-400 font-mono block tracking-wider uppercase">CHECK IN DATE</span>
              <span className="text-xs font-bold text-gray-900">{booking.checkIn}</span>
              <span className="text-[10px] text-gray-400 block font-mono">From 15:00 Lobby</span>
            </div>

            <div>
              <span className="text-[9px] text-gray-400 font-mono block tracking-wider uppercase">CHECK OUT DATE</span>
              <span className="text-xs font-bold text-gray-900">{booking.checkOut}</span>
              <span className="text-[10px] text-gray-400 block font-mono">Until 11:00 Checkout</span>
            </div>

            <div>
              <span className="text-[9px] text-gray-400 font-mono block tracking-wider uppercase">ROOM SELECTION</span>
              <span className="text-xs font-bold text-teal-700 font-mono line-clamp-1 truncate block">{booking.roomName}</span>
              <span className="text-[10px] text-gray-400 block font-mono">{booking.totalNights} Nights Suite</span>
            </div>

            <div>
              <span className="text-[9px] text-gray-400 font-mono block tracking-wider uppercase">REGISTRATION</span>
              <span className="text-xs font-bold text-gray-900">{booking.guestsCount} Registered Guests</span>
              <span className="text-[10px] text-gray-400 block font-mono">Lead: {booking.guestName}</span>
            </div>
          </div>

          {/* Client Details */}
          <div className="border-t border-b border-dashed border-gray-200 py-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-gray-600">
            <div>
              <span className="text-[9px] text-gray-400 font-mono block tracking-wider uppercase">CONTACT TELEPHONE</span>
              <div className="flex items-center space-x-1.5 mt-1 font-medium">
                <Phone className="w-3.5 h-3.5 text-teal-600" />
                <span>{booking.guestPhone}</span>
              </div>
            </div>

            <div>
              <span className="text-[9px] text-gray-400 font-mono block tracking-wider uppercase">VERIFIED EMAIL</span>
              <div className="flex items-center space-x-1.5 mt-1 font-medium">
                <Mail className="w-3.5 h-3.5 text-teal-600" />
                <span>{booking.guestEmail}</span>
              </div>
            </div>

            <div>
              <span className="text-[9px] text-gray-400 font-mono block tracking-wider uppercase">PAYMENT CARRIER</span>
              <div className="flex items-center space-x-1.5 mt-1 font-mono font-medium">
                <span>Visa Card ending in</span>
                <span className="font-bold text-gray-900">*{booking.paymentCardLast4}</span>
              </div>
            </div>
          </div>

          {/* Financials list */}
          <div className="space-y-2 text-xs font-semibold text-gray-600 flex flex-col items-end pr-2 pt-1">
            <div className="flex justify-between w-64">
              <span>Standard Nightly rate</span>
              <span className="font-mono text-gray-900">${booking.pricePerNight} USD</span>
            </div>
            {booking.discountAmount !== undefined && booking.discountAmount > 0 && (
              <div className="flex justify-between w-64 text-emerald-600 font-bold">
                <span>Promo Code Discount ({booking.promoCodeApplied})</span>
                <span className="font-mono">-${booking.discountAmount} USD</span>
              </div>
            )}
            <div className="flex justify-between w-64 text-[11px] text-gray-400 font-medium">
              <span>Taxes and ecologically surcharge (incl.)</span>
              <span className="font-mono">${booking.taxAmount + booking.serviceFee} USD</span>
            </div>
            <div className="flex justify-between w-64 border-t border-gray-150 pt-2 text-base font-bold">
              <span className="text-gray-900 font-display">Paid Guarantee</span>
              <span className="font-mono text-teal-700">${booking.totalPrice} USD</span>
            </div>
          </div>

          {/* Dash separator with pure CSS barcode mock */}
          <div className="border-t border-dashed border-gray-200 pt-8 text-center space-y-4">
            <div className="max-w-[280px] mx-auto space-y-1 mt-2 p-1.5 bg-white border border-gray-100 rounded-xl shadow-inner select-none">
              <p className="text-[8px] font-bold text-gray-300 tracking-widest uppercase font-mono mb-2">VERIFIED PASSBARCODE</p>
              {/* barcode slats */}
              <div className="h-10 w-full flex items-center justify-center space-x-[1.5px] opacity-75">
                {[...Array(38)].map((_, idx) => (
                  <div 
                    key={idx} 
                    className="h-full bg-gray-900" 
                    style={{ width: idx % 3 === 0 ? '3px' : idx % 5 === 0 ? '1px' : '2px' }}
                  ></div>
                ))}
              </div>
              <p className="text-[10px] font-mono font-semibold text-gray-500 mt-2 tracking-widest">{booking.id}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Printing & Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <button
          onClick={handlePrint}
          className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-gray-900 font-bold text-xs transition-all border border-gray-200 shadow-sm flex items-center justify-center space-x-2 cursor-pointer"
        >
          <Printer className="w-4 h-4 text-gray-500" />
          <span>Download and Print Receipt</span>
        </button>

        <button
          onClick={onNavigateHome}
          className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs transition-all shadow-md shadow-teal-600/25 flex items-center justify-center space-x-2 cursor-pointer"
        >
          <Home className="w-4 h-4" />
          <span>Exit to Home Sanctuary</span>
        </button>
      </div>
    </div>
  );
}
