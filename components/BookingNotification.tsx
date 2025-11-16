import { View, Text, TouchableOpacity, Animated } from 'react-native';
import { useEffect, useRef } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';

interface BookingNotificationProps {
  visible: boolean;
  booking: {
    pickup: string;
    drop: string;
    amount: number;
  };
  onClose: () => void;
  onView: () => void;
}

export default function BookingNotification({ visible, booking, onClose, onView }: BookingNotificationProps) {
  const { colors } = useTheme();
  const slideAnim = useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    if (visible) {
      Animated.sequence([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.delay(4000),
        Animated.timing(slideAnim, {
          toValue: -100,
          duration: 300,
          useNativeDriver: true,
        })
      ]).start(() => {
        if (visible) onClose();
      });
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <Animated.View
      style={{
        position: 'absolute',
        top: 50,
        left: 16,
        right: 16,
        zIndex: 1000,
        transform: [{ translateY: slideAnim }],
      }}
    >
      <View style={{
        backgroundColor: colors.card,
        borderRadius: 12,
        padding: 16,
        boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.3)',
        elevation: 8,
        borderLeftWidth: 4,
        borderLeftColor: colors.primary,
      }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
          <View style={{
            width: 32,
            height: 32,
            backgroundColor: colors.primary,
            borderRadius: 16,
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 12
          }}>
            <Ionicons name="car" size={16} color="white" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text }}>
              New Booking Available!
            </Text>
            <Text style={{ fontSize: 12, color: colors.textSecondary }}>
              ₹{booking.amount} • {booking.pickup} → {booking.drop}
            </Text>
          </View>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>
        
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TouchableOpacity
            style={{
              flex: 1,
              backgroundColor: colors.surface,
              paddingVertical: 8,
              paddingHorizontal: 12,
              borderRadius: 8,
              alignItems: 'center'
            }}
            onPress={onClose}
          >
            <Text style={{ fontSize: 12, color: colors.text, fontWeight: '500' }}>Dismiss</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              flex: 1,
              backgroundColor: colors.primary,
              paddingVertical: 8,
              paddingHorizontal: 12,
              borderRadius: 8,
              alignItems: 'center'
            }}
            onPress={onView}
          >
            <Text style={{ fontSize: 12, color: 'white', fontWeight: '600' }}>View</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
}