export interface User {
  id: string;
  phone: string;
  name?: string;
  email?: string;
}

export interface Booking {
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

export interface FilterState {
  vehicleType: string;
  pickupLocation: string;
  dropLocation: string;
}