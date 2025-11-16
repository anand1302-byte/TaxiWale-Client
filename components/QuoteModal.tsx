import { View, Text, TextInput, TouchableOpacity, Modal, Alert } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';

interface QuoteModalProps {
  visible: boolean;
  onClose: () => void;
  booking: {
    id: string;
    pickup: string;
    drop: string;
    amount: number;
  };
  onSubmit: (quote: { amount: number; message: string }) => void;
}

export default function QuoteModal({ visible, onClose, booking, onSubmit }: QuoteModalProps) {
  const { colors } = useTheme();
  const [quoteAmount, setQuoteAmount] = useState(booking.amount.toString());
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    const amount = parseFloat(quoteAmount);
    if (!amount || amount <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    onSubmit({ amount, message });
    setQuoteAmount(booking.amount.toString());
    setMessage('');
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' }}>
        <View style={{ backgroundColor: colors.card, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <Text style={{ fontSize: 18, fontWeight: '600', color: colors.text }}>Submit Quote</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color={colors.text} />
            </TouchableOpacity>
          </View>

          <View style={{ backgroundColor: colors.surface, borderRadius: 12, padding: 16, marginBottom: 20 }}>
            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 8 }}>Trip Details</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
              <View style={{ width: 6, height: 6, backgroundColor: '#10B981', borderRadius: 3, marginRight: 8 }} />
              <Text style={{ fontSize: 14, color: colors.text }}>{booking.pickup}</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ width: 6, height: 6, backgroundColor: '#EF4444', borderRadius: 3, marginRight: 8 }} />
              <Text style={{ fontSize: 14, color: colors.text }}>{booking.drop}</Text>
            </View>
          </View>

          <View style={{ marginBottom: 20 }}>
            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 8 }}>Your Quote Amount</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: 8, paddingHorizontal: 12 }}>
              <Text style={{ fontSize: 16, color: colors.text, marginRight: 8 }}>₹</Text>
              <TextInput
                style={{ flex: 1, padding: 12, fontSize: 16, color: colors.text }}
                value={quoteAmount}
                onChangeText={setQuoteAmount}
                keyboardType="numeric"
                placeholder="Enter amount"
                placeholderTextColor={colors.textSecondary}
              />
            </View>
          </View>

          <View style={{ marginBottom: 20 }}>
            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 8 }}>Message (Optional)</Text>
            <TextInput
              style={{
                backgroundColor: colors.surface,
                borderRadius: 8,
                padding: 12,
                fontSize: 14,
                color: colors.text,
                height: 80,
                textAlignVertical: 'top'
              }}
              value={message}
              onChangeText={setMessage}
              placeholder="Add a message for the customer..."
              placeholderTextColor={colors.textSecondary}
              multiline
            />
          </View>

          <TouchableOpacity
            style={{
              backgroundColor: colors.primary,
              padding: 16,
              borderRadius: 12,
              alignItems: 'center',
            }}
            onPress={handleSubmit}
          >
            <Text style={{ color: 'white', fontSize: 16, fontWeight: '600' }}>Submit Quote</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}