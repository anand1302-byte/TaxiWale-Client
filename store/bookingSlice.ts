import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Booking {
  id: string;
  status: 'Open' | 'Closed' | 'Booked';
  date: string;
  time: string;
  pickup: string;
  drop: string;
  tripType: 'One Way' | 'Round Trip';
  carType: string;
  amount: number;
  requirements: string[];
  customer: {
    name: string;
    phone: string;
    rating: number;
    reviews: number;
  };
}

interface BookingState {
  bookings: Booking[];
  filters: {
    vehicleType: string;
    pickupLocation: string;
    dropLocation: string;
  };
}

const initialState: BookingState = {
  bookings: [],
  filters: {
    vehicleType: '',
    pickupLocation: '',
    dropLocation: '',
  },
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    setBookings: (state, action: PayloadAction<Booking[]>) => {
      state.bookings = action.payload;
    },
    setFilters: (state, action: PayloadAction<Partial<BookingState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
  },
});

export const { setBookings, setFilters } = bookingSlice.actions;
export default bookingSlice.reducer;