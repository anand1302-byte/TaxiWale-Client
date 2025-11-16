import { View, Text, TouchableOpacity, TextInput, ScrollView, Alert } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '../contexts/ThemeContext';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useCreateFreeVehicleBookingMutation } from '../store/api';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

export default function FreeVehicle() {
  const { colors } = useTheme();
  const router = useRouter();
  const [createFreeVehicleBooking, { isLoading }] = useCreateFreeVehicleBookingMutation();
  const user = useSelector((state: RootState) => state.auth.user);
  
  const [vehicleType, setVehicleType] = useState('');
  const [showVehicleDropdown, setShowVehicleDropdown] = useState(false);
  const [startTime, setStartTime] = useState(new Date());
  const [endTime, setEndTime] = useState(new Date());
  const [showStartTimePicker, setShowStartTimePicker] = useState(false);
  const [showEndTimePicker, setShowEndTimePicker] = useState(false);
  const [location, setLocation] = useState('');
  const [details, setDetails] = useState('');
  const [availableAnywhere, setAvailableAnywhere] = useState(false);

  const vehicleTypes = ['Sedan', 'SUV', 'Hatchback', 'Luxury', 'Mini', 'Tempo Traveller'];

  const handleSubmit = async () => {
    if (!vehicleType || !location || !details) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    try {
      const payload = {
        vehicletype: vehicleType,
        starttime: startTime.toISOString(),
        endtime: endTime.toISOString(),
        vehiclelocation: location,
        description: details,
      };

      await createFreeVehicleBooking(payload).unwrap();
      Alert.alert('Success', 'Vehicle availability posted successfully!');
      router.back();
    } catch (error: any) {
      Alert.alert('Error', error.data?.message || 'Failed to post vehicle availability');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: colors.card, borderBottomWidth: 1, borderBottomColor: colors.border }}>
        <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: '600', color: colors.text }}>Free Vehicle</Text>
      </View>

      <ScrollView style={{ flex: 1, padding: 16 }}>
        {/* Vehicle Type */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 8 }}>Vehicle Type *</Text>
          <TouchableOpacity 
            style={{ backgroundColor: colors.card, borderRadius: 12, padding: 16, borderWidth: 1, borderColor: colors.border, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
            onPress={() => setShowVehicleDropdown(!showVehicleDropdown)}
          >
            <Text style={{ color: vehicleType ? colors.text : colors.placeholder, fontSize: 16 }}>
              {vehicleType || 'Select vehicle type'}
            </Text>
            <Ionicons name={showVehicleDropdown ? "chevron-up" : "chevron-down"} size={20} color={colors.textSecondary} />
          </TouchableOpacity>
          
          {showVehicleDropdown && (
            <View style={{ backgroundColor: colors.card, borderRadius: 12, marginTop: 4, borderWidth: 1, borderColor: colors.border }}>
              {vehicleTypes.map((type) => (
                <TouchableOpacity 
                  key={type}
                  style={{ padding: 16, borderBottomWidth: 1, borderBottomColor: colors.border }}
                  onPress={() => {
                    setVehicleType(type);
                    setShowVehicleDropdown(false);
                  }}
                >
                  <Text style={{ color: colors.text, fontSize: 16 }}>{type}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Start Time */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 8 }}>Free Start Time *</Text>
          <TouchableOpacity 
            style={{ backgroundColor: colors.card, borderRadius: 12, padding: 16, borderWidth: 1, borderColor: colors.border, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
            onPress={() => setShowStartTimePicker(true)}
          >
            <Text style={{ color: colors.text, fontSize: 16 }}>
              {startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
            <Ionicons name="time-outline" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* End Time */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 8 }}>Free End Time *</Text>
          <TouchableOpacity 
            style={{ backgroundColor: colors.card, borderRadius: 12, padding: 16, borderWidth: 1, borderColor: colors.border, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
            onPress={() => setShowEndTimePicker(true)}
          >
            <Text style={{ color: colors.text, fontSize: 16 }}>
              {endTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
            <Ionicons name="time-outline" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Location */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 8 }}>Vehicle Location *</Text>
          <TextInput
            style={{ backgroundColor: colors.card, borderRadius: 12, padding: 16, borderWidth: 1, borderColor: colors.border, color: colors.text, fontSize: 16 }}
            placeholder="Enter current location"
            placeholderTextColor={colors.placeholder}
            value={location}
            onChangeText={setLocation}
          />
        </View>

        {/* Details */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 8 }}>Add Details *</Text>
          <TextInput
            style={{ backgroundColor: colors.card, borderRadius: 12, padding: 16, borderWidth: 1, borderColor: colors.border, color: colors.text, fontSize: 16, height: 100, textAlignVertical: 'top' }}
            placeholder="Add any additional details about your vehicle availability"
            placeholderTextColor={colors.placeholder}
            value={details}
            onChangeText={setDetails}
            multiline
          />
        </View>

        {/* Checkbox */}
        <TouchableOpacity 
          style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 32 }}
          onPress={() => setAvailableAnywhere(!availableAnywhere)}
        >
          <View style={{ width: 20, height: 20, borderRadius: 4, borderWidth: 2, borderColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginRight: 12, backgroundColor: availableAnywhere ? colors.primary : 'transparent' }}>
            {availableAnywhere && <Ionicons name="checkmark" size={14} color="white" />}
          </View>
          <Text style={{ color: colors.text, fontSize: 16, flex: 1 }}>Available to pick booking from any location?</Text>
        </TouchableOpacity>

        {/* Submit Button */}
        <TouchableOpacity 
          style={{ backgroundColor: colors.primary, paddingVertical: 16, borderRadius: 12, marginBottom: 32, opacity: isLoading ? 0.7 : 1 }}
          onPress={handleSubmit}
          disabled={isLoading}
        >
          <Text style={{ color: 'white', textAlign: 'center', fontWeight: '600', fontSize: 18 }}>
            {isLoading ? 'Posting...' : 'Post Availability'}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Time Pickers */}
      {showStartTimePicker && (
        <DateTimePicker
          value={startTime}
          mode="time"
          display="default"
          onChange={(event, selectedTime) => {
            setShowStartTimePicker(false);
            if (selectedTime) setStartTime(selectedTime);
          }}
        />
      )}

      {showEndTimePicker && (
        <DateTimePicker
          value={endTime}
          mode="time"
          display="default"
          onChange={(event, selectedTime) => {
            setShowEndTimePicker(false);
            if (selectedTime) setEndTime(selectedTime);
          }}
        />
      )}
    </View>
  );
}