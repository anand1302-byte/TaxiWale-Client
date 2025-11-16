import { View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';

interface BookingDetailsModalProps {
  visible: boolean;
  onClose: () => void;
  booking: {
    id: string;
    pickup: string;
    drop: string;
    amount: number;
    date: string;
    time: string;
    tripType: string;
    carType: string;
    requirements: string[];
    customer: {
      name: string;
      phone: string;
      rating: number;
      reviews: number;
    };
  } | null;
  onSubmitQuote: () => void;
}

export default function BookingDetailsModal({ visible, onClose, booking, onSubmitQuote }: BookingDetailsModalProps) {
  const { colors } = useTheme();

  if (!booking) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' }}>
        <View style={{ backgroundColor: colors.card, borderTopLeftRadius: 20, borderTopRightRadius: 20, height: '90%' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: colors.border }}>
            <Text style={{ fontSize: 18, fontWeight: '600', color: colors.text }}>Booking Details</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color={colors.text} />
            </TouchableOpacity>
          </View>
          
          <ScrollView style={{ flex: 1, padding: 16 }}>
            {/* Booking ID */}
            <View style={{ backgroundColor: colors.surface, borderRadius: 12, padding: 16, marginBottom: 16 }}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 8 }}>#{booking.id}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="time-outline" size={16} color={colors.textSecondary} />
                <Text style={{ fontSize: 14, color: colors.textSecondary, marginLeft: 4 }}>{booking.date} • {booking.time}</Text>
              </View>
            </View>

            {/* Route Details */}
            <View style={{ backgroundColor: colors.surface, borderRadius: 12, padding: 16, marginBottom: 16 }}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 12 }}>Route</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                <View style={{ width: 8, height: 8, backgroundColor: '#10B981', borderRadius: 4 }} />
                <Text style={{ fontSize: 15, color: colors.text, marginLeft: 12, fontWeight: '500' }}>{booking.pickup}</Text>
              </View>
              <View style={{ marginLeft: 4, width: 1, height: 20, backgroundColor: colors.border }} />
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
                <View style={{ width: 8, height: 8, backgroundColor: '#EF4444', borderRadius: 4 }} />
                <Text style={{ fontSize: 15, color: colors.text, marginLeft: 12, fontWeight: '500' }}>{booking.drop}</Text>
              </View>
            </View>

            {/* Trip Details */}
            <View style={{ backgroundColor: colors.surface, borderRadius: 12, padding: 16, marginBottom: 16 }}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 12 }}>Trip Details</Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                <Text style={{ fontSize: 14, color: colors.textSecondary }}>Trip Type</Text>
                <Text style={{ fontSize: 14, color: colors.text, fontWeight: '500' }}>{booking.tripType}</Text>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                <Text style={{ fontSize: 14, color: colors.textSecondary }}>Vehicle Type</Text>
                <Text style={{ fontSize: 14, color: colors.text, fontWeight: '500' }}>{booking.carType}</Text>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ fontSize: 14, color: colors.textSecondary }}>Estimated Amount</Text>
                <Text style={{ fontSize: 16, color: colors.primary, fontWeight: '700' }}>₹{booking.amount}</Text>
              </View>
            </View>

            {/* Customer Details */}
            <View style={{ backgroundColor: colors.surface, borderRadius: 12, padding: 16, marginBottom: 16 }}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 12 }}>Customer</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                <View style={{ width: 40, height: 40, backgroundColor: colors.primary, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                  <Ionicons name="person" size={20} color="white" />
                </View>
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 2 }}>
                    <Text style={{ fontSize: 15, fontWeight: '600', color: colors.text }}>{booking.customer.name}</Text>
                    <Ionicons name="checkmark-circle" size={16} color="#10B981" style={{ marginLeft: 6 }} />
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Ionicons name="star" size={14} color={colors.primary} />
                    <Text style={{ fontSize: 13, color: colors.text, marginLeft: 4, fontWeight: '500' }}>{booking.customer.rating}</Text>
                    <Text style={{ fontSize: 12, color: colors.textSecondary, marginLeft: 4 }}>({booking.customer.reviews} reviews)</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Requirements */}
            {booking.requirements.length > 0 && (
              <View style={{ backgroundColor: colors.surface, borderRadius: 12, padding: 16, marginBottom: 16 }}>
                <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 12 }}>Requirements</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                  {booking.requirements.map((req, index) => (
                    <View key={index} style={{ backgroundColor: colors.primary + '20', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 }}>
                      <Text style={{ fontSize: 12, color: colors.primary, fontWeight: '500' }}>{req}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}
          </ScrollView>

          {/* Submit Quote Button */}
          <View style={{ padding: 16, borderTopWidth: 1, borderTopColor: colors.border }}>
            <TouchableOpacity
              style={{
                backgroundColor: colors.primary,
                padding: 16,
                borderRadius: 12,
                alignItems: 'center',
              }}
              onPress={onSubmitQuote}
            >
              <Text style={{ color: 'white', fontSize: 16, fontWeight: '600' }}>Submit Quote</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}