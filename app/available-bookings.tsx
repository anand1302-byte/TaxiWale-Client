import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import BookingCard from '../components/BookingCard';
import { useTheme } from '../contexts/ThemeContext';

export default function AvailableBookings() {
  const { colors } = useTheme();
  const router = useRouter();

  const [availableBookings] = useState([
    {
      id: 'BK001',
      status: 'Open' as const,
      date: '2024-01-25',
      time: '10:30 AM',
      pickup: 'Connaught Place, New Delhi',
      drop: 'IGI Airport Terminal 3',
      tripType: 'One Way' as const,
      carType: 'Sedan',
      amount: 850,
      requirements: ['AC Required', 'Non-Smoking'],
      customer: {
        name: 'Rahul Sharma',
        phone: '+91 98765 43210',
        rating: 4.8,
        reviews: 156
      }
    },
    {
      id: 'BK002',
      status: 'Open' as const,
      date: '2024-01-25',
      time: '02:15 PM',
      pickup: 'Gurgaon Cyber City',
      drop: 'Karol Bagh Metro Station',
      tripType: 'Round Trip' as const,
      carType: 'SUV',
      amount: 1200,
      requirements: ['Child Seat', 'AC Required'],
      customer: {
        name: 'Priya Singh',
        phone: '+91 87654 32109',
        rating: 4.6,
        reviews: 89
      }
    },
    {
      id: 'BK003',
      status: 'Open' as const,
      date: '2024-01-25',
      time: '06:45 PM',
      pickup: 'Rajouri Garden',
      drop: 'Noida Sector 62',
      tripType: 'One Way' as const,
      carType: 'Hatchback',
      amount: 650,
      requirements: ['Pet Friendly'],
      customer: {
        name: 'Amit Kumar',
        phone: '+91 76543 21098',
        rating: 4.9,
        reviews: 203
      }
    }
  ]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: colors.border }}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: '600', color: colors.text, marginLeft: 16 }}>Available Bookings</Text>
      </View>

      <View style={{ backgroundColor: colors.card, margin: 16, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.border }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
          <Ionicons name="information-circle" size={20} color={colors.primary} />
          <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text, marginLeft: 8 }}>How it works</Text>
        </View>
        <Text style={{ fontSize: 13, color: colors.textSecondary, lineHeight: 18 }}>
          Browse available bookings and submit your competitive quotes. Customers will review all quotes and select the best offer.
        </Text>
      </View>

      <ScrollView style={{ flex: 1, paddingHorizontal: 16 }}>
        {availableBookings.map((booking) => (
          <BookingCard key={booking.id} booking={booking} />
        ))}
      </ScrollView>
    </View>
  );
}