import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Image, Linking, Text, TouchableOpacity, View } from 'react-native';
import { useChat } from '../contexts/ChatContext';
import { useTheme } from '../contexts/ThemeContext';
import QuoteModal from './QuoteModal';
import UserProfileModal from './UserProfileModal';

interface BookingCardProps {
  booking: {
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
    postedTime?: string;
    customer: {
      name: string;
      phone: string;
      rating: number;
      reviews: number;
    };
  };
}

export default function BookingCard({ booking }: BookingCardProps) {
  const { colors } = useTheme();
  const router = useRouter();
  const { addConversation } = useChat();
  const [showProfile, setShowProfile] = useState(false);
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleQuoteSubmit = (quote: { amount: number; message: string }) => {
    setIsSubmitted(true);

    // Add conversation to chat context
    addConversation(booking.id, booking.customer.name, quote.amount, quote.message);

    // Navigate to individual chat
    router.push({
      pathname: `/chat/${booking.id}` as any,
      params: { customerName: booking.customer.name }
    });
  };

  const handleWhatsAppPress = () => {
    const message = `Hi ${booking.customer.name}, I'm interested in your booking from ${booking.pickup} to ${booking.drop} on ${booking.date} at ${booking.time}.`;
    const whatsappUrl = `whatsapp://send?phone=${booking.customer.phone}&text=${encodeURIComponent(message)}`;
    Linking.openURL(whatsappUrl).catch(() => {
      Alert.alert('Error', 'WhatsApp is not installed on this device');
    });
  };

  const handleCallPress = () => {
    const phoneUrl = `tel:${booking.customer.phone}`;
    Linking.openURL(phoneUrl).catch(() => {
      Alert.alert('Error', 'Unable to make phone call');
    });
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Open': return { backgroundColor: '#FEF3C7', color: '#92400E' };
      case 'Closed': return { backgroundColor: '#F3F4F6', color: '#1F2937' };
      case 'Booked': return { backgroundColor: '#D1FAE5', color: '#065F46' };
      default: return { backgroundColor: '#F3F4F6', color: '#1F2937' };
    }
  };

  const statusStyle = getStatusStyle(booking.status);

  return (
    <View style={{ backgroundColor: colors.card, borderRadius: 16, padding: 15, marginBottom: 15, shadowColor: '#000', shadowOffset: { width: -3, height: 3 }, shadowOpacity: 0.15, shadowRadius: 5, elevation: 4, borderWidth: 1, borderColor: colors.border, borderLeftWidth: 2, borderLeftColor: '#F59E0B' }}>

      {/* Header */}



      {/* Customer Info */}
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
        <View style={{ width: 40, height: 40, backgroundColor: colors.primary, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 5 }}>
          <Ionicons name="person" size={20} color="white" />
        </View>
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity
                style={{ backgroundColor: colors.surface, paddingLeft: 10, paddingRight: 10, paddingVertical: 8, borderRadius: 8, marginBottom: 5 }}
                onPress={() => setShowProfile(true)}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ fontSize: 14, color: colors.text, fontWeight: '600' }}>{booking.customer.name}</Text>
                  <Ionicons name="checkmark-circle" size={16} color="#10B981" style={{ marginLeft: 8 }} />
                </View>
              </TouchableOpacity>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text }}>#{booking.id.slice(-6)}</Text>
              {booking.postedTime && (
                <Text style={{ fontSize: 12, color: colors.textSecondary, marginTop: 2 }}>{booking.postedTime}</Text>
              )}
            </View>
          </View>
        </View>
      </View>

      {/* Date & Time and Price Row */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5, backgroundColor: colors.surface, borderRadius: 12, padding: 5 }}>
        {/* Date & Time - Left Side */}
        <View style={{ flex: 1}}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 5, marginRight: 3 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="calendar" size={14} color={colors.primary} />
              <Text style={{ fontSize: 12, fontWeight: '600', color: colors.text, marginLeft: 2 }}>{booking.date}</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="time" size={14} color={colors.primary} />
              <Text style={{ fontSize: 12, fontWeight: '600', color: colors.text, marginLeft: 2 }}>{booking.time}</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginRight: 3, paddingTop: 5, borderTopWidth: 1, borderTopColor: colors.border }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="car-outline" size={18} color={colors.textSecondary} />
              <Text style={{ fontSize: 12, fontWeight: '600', color: colors.text, marginLeft: 6 }}>{booking.carType}</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="swap-horizontal-outline" size={18} color={colors.textSecondary} />
              <Text style={{ fontSize: 12, fontWeight: '600', color: colors.text, marginLeft: 6 }}>{booking.tripType}</Text>
            </View>
          </View>
        </View>

        {/* Price - Right Side */}
        <View style={{ alignItems: 'flex-end', marginLeft: 12 }}>
          <Text style={{ fontSize: 12, color: colors.textSecondary, fontWeight: '500', marginBottom: 2 }}>Trip Price</Text>
          <Text style={{ fontSize: 20, fontWeight: '700', color: colors.primary }}>₹{booking.amount}</Text>
        </View>
      </View>

      {/* Route Info */}
      <View style={{ backgroundColor: colors.surface, borderRadius: 12, padding: 10, marginBottom: 0 }}>
        <View style={{ flexDirection: 'row' }}>
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 0 }}>
              <View style={{ width: 12, height: 12, backgroundColor: '#10B981', borderRadius: 6 }} />
              <Text style={{ flex: 1, marginLeft: 12, fontSize: 14, fontWeight: '600', color: colors.text }}>{booking.pickup}</Text>
            </View>
            <View style={{ marginLeft: 5, width: 2, height: 10, backgroundColor: colors.border }} />
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 0, marginBottom: 10 }}>
              <View style={{ width: 12, height: 12, backgroundColor: '#EF4444', borderRadius: 6 }} />
              <Text style={{ flex: 1, marginLeft: 12, fontSize: 14, fontWeight: '600', color: colors.text }}>{booking.drop}</Text>
            </View>
          </View>
          <View style={{ width: 80, height: 60, alignItems: 'center', justifyContent: 'center', marginLeft: 16 }}>
            <Image source={require('../assets/images/cars2.png')} style={{ width: 100, height: 80 }} resizeMode="contain" />
          </View>
        </View>

        {/* Notes */}
        <View style={{ borderRadius: 8, padding: 5, marginBottom: 5 }}>
          {booking.customRequirement ? (
            <Text style={{ fontSize: 14, color: '#92400E', fontWeight: '600', textAlign: 'center' }}>
              {booking.customRequirement}
            </Text>
          ) : (
            <Text style={{ fontSize: 14, color: '#92400E', fontWeight: '600', textAlign: 'center' }}>બુકિંગ કન્ફર્મેશન અને વિગતો માટે કૃપા કરીને સંપર્ક કરો
              બુકિંગ કન્ફર્મેશન અને વિગતો માટે કૃપા કરીને સંપર્ક કરો
            </Text>
          )}
        </View>

      </View>

      {/* WhatsApp and Call Buttons */}
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <TouchableOpacity
          style={{ flex: 1, backgroundColor: '#25D366', borderRadius: 12, padding: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', shadowColor: '#25D366', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.3, shadowRadius: 4, elevation: 4 }}
          onPress={handleWhatsAppPress}
        >
          <Ionicons name="logo-whatsapp" size={20} color="white" />
          <Text style={{ color: 'white', fontWeight: '700', fontSize: 16, marginLeft: 8 }}>WhatsApp</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{ flex: 1, backgroundColor: '#007AFF', borderRadius: 12, padding: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', shadowColor: '#007AFF', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.3, shadowRadius: 4, elevation: 4 }}
          onPress={handleCallPress}
        >
          <Ionicons name="call" size={20} color="white" />
          <Text style={{ color: 'white', fontWeight: '700', fontSize: 16, marginLeft: 8 }}>Call</Text>
        </TouchableOpacity>
      </View>

      <UserProfileModal
        visible={showProfile}
        onClose={() => setShowProfile(false)}
        user={booking.customer}
      />

      <QuoteModal
        visible={showQuoteModal}
        onClose={() => setShowQuoteModal(false)}
        booking={booking}
        onSubmit={handleQuoteSubmit}
      />
    </View>
  );
}