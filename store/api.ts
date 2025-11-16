import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { tokenStorage } from '../utils/tokenStorage';

const baseQueryWithAuth = fetchBaseQuery({
  baseUrl: 'http://10.52.199.246:3000',
  credentials: 'include',
  prepareHeaders: async (headers) => {
    const token = await tokenStorage.getToken();
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

const baseQuery = async (args: any, api: any, extraOptions: any) => {
  const result = await baseQueryWithAuth(args, api, extraOptions);
  
  // Extract token from Set-Cookie header if present
  if (result.meta?.response?.headers) {
    const setCookie = result.meta.response.headers.get('set-cookie');
    if (setCookie && setCookie.includes('token=')) {
      const tokenMatch = setCookie.match(/token=([^;]+)/);
      if (tokenMatch) {
        await tokenStorage.setToken(tokenMatch[1]);
      }
    }
  }
  
  return result;
};

export const api = createApi({
  reducerPath: 'api',
  baseQuery,
  tagTypes: ['Vehicle', 'Booking', 'FreeVehicleBooking'],
  endpoints: (builder) => ({
    // Auth endpoints
    sendOtp: builder.mutation({
      query: (data) => ({
        url: '/auth/send-otp',
        method: 'POST',
        body: data,
      }),
    }),
    verifyOtp: builder.mutation({
      query: (data) => ({
        url: '/auth/verify-otp',
        method: 'POST',
        body: data,
      }),
    }),
    resendOtp: builder.mutation({
      query: (data) => ({
        url: '/auth/resend-otp',
        method: 'POST',
        body: data,
      }),
    }),
    register: builder.mutation({
      query: (data) => ({
        url: '/auth/register',
        method: 'POST',
        body: data,
      }),
    }),
    logout: builder.mutation({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
    }),

    // Free Vehicle Booking endpoints
    createFreeVehicleBooking: builder.mutation({
      query: (data) => ({
        url: '/api/free-vehicle-bookings',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['FreeVehicleBooking'],
    }),
    getFreeVehicleBookings: builder.query({
      query: () => '/api/free-vehicle-bookings',
      providesTags: ['FreeVehicleBooking'],
    }),
    getFreeVehicleBooking: builder.query({
      query: (id) => `/api/free-vehicle-bookings/${id}`,
      providesTags: ['FreeVehicleBooking'],
    }),
    updateFreeVehicleBooking: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/api/free-vehicle-bookings/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['FreeVehicleBooking'],
    }),
    deleteFreeVehicleBooking: builder.mutation({
      query: (id) => ({
        url: `/api/free-vehicle-bookings/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['FreeVehicleBooking'],
    }),
    getFreeVehicleBookingsByUser: builder.query({
      query: (userid) => `/api/free-vehicle-bookings/user/${userid}`,
      providesTags: ['FreeVehicleBooking'],
    }),

    // Vehicle endpoints
    createVehicle: builder.mutation({
      query: (data) => ({
        url: '/api/vehicles',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Vehicle'],
    }),
    getVehicles: builder.query({
      query: () => '/api/vehicles',
      providesTags: ['Vehicle'],
    }),
    getVehicle: builder.query({
      query: (id) => `/api/vehicles/${id}`,
      providesTags: ['Vehicle'],
    }),
    updateVehicle: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/api/vehicles/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Vehicle'],
    }),
    deleteVehicle: builder.mutation({
      query: (id) => ({
        url: `/api/vehicles/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Vehicle'],
    }),

    // Booking endpoints
    createBooking: builder.mutation({
      query: (data) => ({
        url: '/api/bookings',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Booking'],
    }),
    getBookings: builder.query({
      query: () => '/api/bookings',
      providesTags: ['Booking'],
    }),
    getBooking: builder.query({
      query: (id) => `/api/bookings/${id}`,
      providesTags: ['Booking'],
    }),
    updateBooking: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/api/bookings/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Booking'],
    }),
    deleteBooking: builder.mutation({
      query: (id) => ({
        url: `/api/bookings/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Booking'],
    }),
  }),
});

export const {
  useSendOtpMutation,
  useVerifyOtpMutation,
  useResendOtpMutation,
  useRegisterMutation,
  useLogoutMutation,
  useCreateVehicleMutation,
  useGetVehiclesQuery,
  useGetVehicleQuery,
  useUpdateVehicleMutation,
  useDeleteVehicleMutation,
  useCreateBookingMutation,
  useGetBookingsQuery,
  useGetBookingQuery,
  useUpdateBookingMutation,
  useDeleteBookingMutation,
  useCreateFreeVehicleBookingMutation,
  useGetFreeVehicleBookingsQuery,
  useGetFreeVehicleBookingQuery,
  useUpdateFreeVehicleBookingMutation,
  useDeleteFreeVehicleBookingMutation,
  useGetFreeVehicleBookingsByUserQuery,
} = api;