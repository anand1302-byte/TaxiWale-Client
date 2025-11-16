import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTheme } from '../../contexts/ThemeContext';
import { useBooking } from '../../contexts/BookingContext';

export default function EditBooking() {
  const { colors } = useTheme();
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { postedBookings, updateBooking } = useBooking();
  
  const booking = postedBookings.find(b => b.id === id);
  
  const [pickup, setPickup] = useState(booking?.pickup || '');
  const [drop, setDrop] = useState(booking?.drop || '');
  const [date, setDate] = useState(booking?.date || '');
  const [time, setTime] = useState(booking?.time || '');
  const [amount, setAmount] = useState(booking?.amount.toString() || '');
  const [customRequirement, setCustomRequirement] = useState(booking?.customRequirement || '');

  const handleSave = () => {
    if (!pickup || !date || !time || !amount) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    updateBooking(id as string, {
      pickup,
      drop,
      date,
      time,
      amount: parseInt(amount),
      customRequirement
    });

    Alert.alert('Success', 'Booking updated successfully!');
    router.back();
  };

  if (!booking) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: colors.text }}>Booking not found</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: colors.card, borderBottomWidth: 1, borderBottomColor: colors.border }}>
        <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: '600', color: colors.text }}>Edit Booking</Text>
      </View>

      <ScrollView style={{ flex: 1, padding: 16 }}>
        <View style={{ gap: 16 }}>
          {/* Pickup Location */}
          <View>
            <Text style={{ color: colors.text, marginBottom: 8, fontWeight: '500' }}>Pickup Location</Text>
            <TextInput
              style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, color: colors.text }}
              placeholder="Enter pickup location"
              placeholderTextColor={colors.placeholder}
              value={pickup}
              onChangeText={setPickup}
            />
          </View>

          {/* Drop Location */}
          <View>
            <Text style={{ color: colors.text, marginBottom: 8, fontWeight: '500' }}>Drop Location</Text>
            <TextInput
              style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, color: colors.text }}
              placeholder="Enter drop location"
              placeholderTextColor={colors.placeholder}
              value={drop}
              onChangeText={setDrop}
            />
          </View>

          {/* Date & Time */}
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, marginBottom: 8, fontWeight: '500' }}>Date</Text>
              <TextInput
                style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, color: colors.text }}
                placeholder="Date"
                placeholderTextColor={colors.placeholder}
                value={date}
                onChangeText={setDate}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, marginBottom: 8, fontWeight: '500' }}>Time</Text>
              <TextInput
                style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, color: colors.text }}
                placeholder="Time"
                placeholderTextColor={colors.placeholder}
                value={time}
                onChangeText={setTime}
              />
            </View>
          </View>

          {/* Amount */}
          <View>
            <Text style={{ color: colors.text, marginBottom: 8, fontWeight: '500' }}>Amount</Text>
            <TextInput
              style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, color: colors.text }}
              placeholder="Enter amount"
              placeholderTextColor={colors.placeholder}
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
            />
          </View>

          {/* Custom Requirements */}
          <View>
            <Text style={{ color: colors.text, marginBottom: 8, fontWeight: '500' }}>Custom Requirements</Text>
            <TextInput
              style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, color: colors.text, height: 80 }}
              placeholder="Enter custom requirements"
              placeholderTextColor={colors.placeholder}
              value={customRequirement}
              onChangeText={setCustomRequirement}
              multiline
              textAlignVertical="top"
            />
          </View>

          {/* Save Button */}
          <TouchableOpacity 
            style={{ backgroundColor: colors.primary, paddingVertical: 16, borderRadius: 12, marginTop: 24 }}
            onPress={handleSave}
          >
            <Text style={{ color: 'white', textAlign: 'center', fontWeight: '600', fontSize: 18 }}>Save Changes</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}