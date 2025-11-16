import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useUser } from './UserContext';

interface Booking {
  id: string;
  status: 'Open' | 'Pending' | 'Completed' | 'Closed' | 'Booked';
  date: string;
  time: string;
  pickup: string;
  drop: string;
  tripType: 'One Way' | 'Round Trip';
  carType: string;
  amount: number;
  requirements: string[];
  customRequirement?: string;
  postedTime: string;
  assignedDriver?: {
    name: string;
    phone: string;
  };
  customer: {
    name: string;
    phone: string;
    rating: number;
    reviews: number;
  };
}

interface BookingContextType {
  postedBookings: Booking[];
  addBooking: (bookingData: any, userProfile: any) => void;
  updateBooking: (id: string, updates: Partial<Booking>) => void;
  deleteBooking: (id: string) => void;
  completeBooking: (id: string) => void;
  assignDriver: (id: string, driver: { name: string; phone: string }) => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [postedBookings, setPostedBookings] = useState<Booking[]>([]);

const addBooking = (bookingData: any, userProfile: any) => {
  const today = new Date();
  const id = today.getTime().toString(); // more unique than just the date

  const newBooking: Booking = {
    id,
    status: 'Open',
    date: bookingData.date,
    time: bookingData.time,
    pickup: bookingData.pickup,
    drop: bookingData.drop || 'Round Trip',
    tripType: bookingData.tripType === 'oneWay' ? 'One Way' : 'Round Trip',
    carType: bookingData.vehicleType,
    amount: parseInt(bookingData.bookingAmount, 10),
    requirements: bookingData.requirements,
    customRequirement: bookingData.customRequirement,
    postedTime: 'Just now',
    customer: userProfile,
  };

  setPostedBookings(prev => [newBooking, ...prev]);
};

const updateBooking = (id: string, updates: Partial<Booking>) => {
  setPostedBookings(prev => prev.map(booking => 
    booking.id === id ? { ...booking, ...updates } : booking
  ));
};

const deleteBooking = (id: string) => {
  setPostedBookings(prev => prev.filter(booking => booking.id !== id));
};

const completeBooking = (id: string) => {
  setPostedBookings(prev => prev.map(booking => 
    booking.id === id ? { ...booking, status: 'Completed' as const } : booking
  ));
};

const assignDriver = (id: string, driver: { name: string; phone: string }) => {
  setPostedBookings(prev => prev.map(booking => 
    booking.id === id ? { ...booking, assignedDriver: driver } : booking
  ));
};

  return (
    <BookingContext.Provider value={{ postedBookings, addBooking, updateBooking, deleteBooking, completeBooking, assignDriver }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}