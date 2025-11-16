import { View, Text, TextInput, TouchableOpacity, ScrollView, Switch, Alert, Platform } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useRouter } from 'expo-router';
import { useTheme } from '../../contexts/ThemeContext';
import { useBooking } from '../../contexts/BookingContext';
import { useUser } from '../../contexts/UserContext';
import { useCreateBookingMutation } from '../../store/api';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';

export default function QuickBook() {
  const { colors } = useTheme();
  const { addBooking } = useBooking();
  const { userProfile } = useUser();
  const router = useRouter();
  const [createBooking, { isLoading }] = useCreateBookingMutation();
  const user = useSelector((state: RootState) => state.auth.user);
  const [tripType, setTripType] = useState<'oneWay' | 'roundTrip'>('oneWay');
  const [vehicleType, setVehicleType] = useState('');
  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(new Date());
  const [bookingAmount, setBookingAmount] = useState('');
  const [totalAmount, setTotalAmount] = useState('');
  const [isNegotiable, setIsNegotiable] = useState(false);
  const [commission, setCommission] = useState('0');
  const [visibility, setVisibility] = useState<'public' | 'network'>('public');
  const [secureBooking, setSecureBooking] = useState(false);
  const [requirements, setRequirements] = useState<string[]>([]);
  const [customRequirement, setCustomRequirement] = useState('');
  const [numDays, setNumDays] = useState('');
  const [tourDescription, setTourDescription] = useState('');

  const vehicleTypes = ['Sedan', 'SUV', 'Hatchback', 'Luxury'];
  const requirementOptions = ['Only Diesel', 'With Carrier', 'Inc Airport Parking', 'Inc AC in Plains', 'All Inclusive', 'All Exclusive'];

  const toggleRequirement = (req: string) => {
    setRequirements(prev => 
      prev.includes(req) ? prev.filter(r => r !== req) : [...prev, req]
    );
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setSelectedDate(selectedDate);
      setDate(selectedDate.toLocaleDateString());
    }
  };

  const onTimeChange = (event: any, selectedTime?: Date) => {
    setShowTimePicker(Platform.OS === 'ios');
    if (selectedTime) {
      setSelectedTime(selectedTime);
      setTime(selectedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }
  };

  const handlePostBooking = async () => {
    if (!vehicleType || !pickup || !date || !time || !bookingAmount) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    if (tripType === 'oneWay' && !drop) {
      Alert.alert('Error', 'Please enter drop location');
      return;
    }

    if (tripType === 'roundTrip' && !numDays) {
      Alert.alert('Error', 'Please enter number of days');
      return;
    }

    try {
      const payload = {
        triptype: tripType === 'oneWay' ? 'OneWay' : 'RoundTrip',
        vehicletype: vehicleType,
        pickupdate: selectedDate.toISOString().split('T')[0],
        pickuptime: selectedTime.toTimeString().split(' ')[0].substring(0, 5),
        returndate: tripType === 'roundTrip' ? selectedDate.toISOString().split('T')[0] : null,
        returntime: tripType === 'roundTrip' ? selectedTime.toTimeString().split(' ')[0].substring(0, 5) : null,
        numberofdays: tripType === 'roundTrip' ? parseInt(numDays) : null,
        tourdestination: tripType === 'roundTrip' ? tourDescription : null,
        pickuplocation: pickup,
        dropofflocation: tripType === 'oneWay' ? drop : '',
        bookingamount: parseInt(bookingAmount),
        totalamount: parseInt(totalAmount || bookingAmount),
        currency: 'USD',
        amountnegotiable: isNegotiable,
        commission: parseInt(commission),
        postvisibility: visibility === 'public' ? 'Public' : 'Network',
        securedbooking: secureBooking,
        extrarequirements: requirements.join(', ') || null,
        notes: customRequirement || null,
      };

      await createBooking(payload).unwrap();
      
      // Reset form
      setVehicleType('');
      setPickup('');
      setDrop('');
      setDate('');
      setTime('');
      setBookingAmount('');
      setTotalAmount('');
      setIsNegotiable(false);
      setCommission('0');
      setVisibility('public');
      setSecureBooking(false);
      setRequirements([]);
      setCustomRequirement('');
      setNumDays('');
      setTourDescription('');

      Alert.alert('Success', 'Booking posted successfully!');
      router.push('/(tabs)/mybookings');
    } catch (error: any) {
      Alert.alert('Error', error.data?.message || 'Failed to create booking');
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ padding: 24 }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: colors.text, marginBottom: 24, textAlign: 'center' }}>Post a Booking</Text>

        <View style={{ gap: 16 }}>
          {/* Trip Type Toggle */}
          <View>
            <Text style={{ color: colors.text, marginBottom: 8, fontWeight: '500' }}>Trip Type</Text>
            <View style={{ flexDirection: 'row', backgroundColor: colors.surface, borderRadius: 12, padding: 4 }}>
              <TouchableOpacity
                style={{ flex: 1, paddingVertical: 12, borderRadius: 8, backgroundColor: tripType === 'oneWay' ? colors.primary : 'transparent' }}
                onPress={() => setTripType('oneWay')}
              >
                <Text style={{ textAlign: 'center', fontWeight: '500', color: tripType === 'oneWay' ? 'white' : colors.text }}>One Way</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{ flex: 1, paddingVertical: 12, borderRadius: 8, backgroundColor: tripType === 'roundTrip' ? colors.primary : 'transparent' }}
                onPress={() => setTripType('roundTrip')}
              >
                <Text style={{ textAlign: 'center', fontWeight: '500', color: tripType === 'roundTrip' ? 'white' : colors.text }}>Round Trip</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Vehicle Type */}
          <View>
            <Text style={{ color: colors.text, marginBottom: 8, fontWeight: '500' }}>Vehicle Type</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {vehicleTypes.map((type) => (
                <TouchableOpacity
                  key={type}
                  style={{ paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1, backgroundColor: vehicleType === type ? colors.primary : colors.surface, borderColor: vehicleType === type ? colors.primary : colors.border }}
                  onPress={() => setVehicleType(type)}
                >
                  <Text style={{ color: vehicleType === type ? 'white' : colors.text }}>{type}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Date & Time */}
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, marginBottom: 8, fontWeight: '500' }}>Pick Up Date</Text>
              <TouchableOpacity
                style={{ flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12 }}
                onPress={() => setShowDatePicker(true)}
              >
                <Ionicons name="calendar-outline" size={20} color={colors.textSecondary} />
                <Text style={{ flex: 1, marginLeft: 12, color: date ? colors.text : colors.placeholder }}>
                  {date || 'Select date'}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, marginBottom: 8, fontWeight: '500' }}>Pick Up Time</Text>
              <TouchableOpacity
                style={{ flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12 }}
                onPress={() => setShowTimePicker(true)}
              >
                <Ionicons name="time-outline" size={20} color={colors.textSecondary} />
                <Text style={{ flex: 1, marginLeft: 12, color: time ? colors.text : colors.placeholder }}>
                  {time || 'Select time'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Pickup Location */}
          <View>
            <Text style={{ color: colors.text, marginBottom: 8, fontWeight: '500' }}>Pickup Location</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12 }}>
              <Ionicons name="location-outline" size={20} color={colors.textSecondary} />
              <TextInput
                style={{ flex: 1, marginLeft: 12, color: colors.text }}
                placeholder="Enter pickup location"
                placeholderTextColor={colors.placeholder}
                value={pickup}
                onChangeText={setPickup}
              />
            </View>
          </View>

          {/* One Way: Drop Location */}
          {tripType === 'oneWay' && (
            <View>
              <Text style={{ color: colors.text, marginBottom: 8, fontWeight: '500' }}>Drop Location</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12 }}>
                <Ionicons name="location-outline" size={20} color={colors.textSecondary} />
                <TextInput
                  style={{ flex: 1, marginLeft: 12, color: colors.text }}
                  placeholder="Enter drop location"
                  placeholderTextColor={colors.placeholder}
                  value={drop}
                  onChangeText={setDrop}
                />
              </View>
            </View>
          )}

          {/* Round Trip: Number of Days */}
          {tripType === 'roundTrip' && (
            <View>
              <Text style={{ color: colors.text, marginBottom: 8, fontWeight: '500' }}>Number of Days</Text>
              <View style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12 }}>
                <TextInput
                  style={{ color: colors.text }}
                  placeholder="Enter number of days"
                  placeholderTextColor={colors.placeholder}
                  value={numDays}
                  onChangeText={setNumDays}
                  keyboardType="numeric"
                />
              </View>
            </View>
          )}

          {/* Round Trip: Tour Description */}
          {tripType === 'roundTrip' && (
            <View>
              <Text style={{ color: colors.text, marginBottom: 8, fontWeight: '500' }}>Tour Description</Text>
              <View style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12 }}>
                <TextInput
                  style={{ color: colors.text, minHeight: 80 }}
                  placeholder="Describe your tour requirements"
                  placeholderTextColor={colors.placeholder}
                  value={tourDescription}
                  onChangeText={setTourDescription}
                  multiline
                  textAlignVertical="top"
                />
              </View>
            </View>
          )}

          {/* Booking Amount */}
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, marginBottom: 8, fontWeight: '500' }}>Booking Amount</Text>
              <View style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12 }}>
                <TextInput
                  style={{ color: colors.text }}
                  placeholder="Quote best price"
                  placeholderTextColor={colors.placeholder}
                  value={bookingAmount}
                  onChangeText={setBookingAmount}
                  keyboardType="numeric"
                />
              </View>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, marginBottom: 8, fontWeight: '500' }}>Total Amount</Text>
              <View style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12 }}>
                <TextInput
                  style={{ color: colors.text }}
                  placeholder="Total booking amount"
                  placeholderTextColor={colors.placeholder}
                  value={totalAmount}
                  onChangeText={setTotalAmount}
                  keyboardType="numeric"
                />
              </View>
            </View>
          </View>

          {/* Amount Negotiable & Commission */}
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8 }}>
              <Text style={{ color: colors.text, fontWeight: '500' }}>Amount Negotiable</Text>
              <Switch value={isNegotiable} onValueChange={setIsNegotiable} trackColor={{ true: colors.primary }} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, marginBottom: 8, fontWeight: '500' }}>Commission</Text>
              <View style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12 }}>
                <TextInput
                  style={{ color: colors.text }}
                  placeholder="0"
                  placeholderTextColor={colors.placeholder}
                  value={commission}
                  onChangeText={setCommission}
                  keyboardType="numeric"
                />
              </View>
            </View>
          </View>

          {/* Post Visibility */}
          <View>
            <Text style={{ color: colors.text, marginBottom: 8, fontWeight: '500' }}>Post Visibility</Text>
            <View style={{ flexDirection: 'row', backgroundColor: colors.surface, borderRadius: 12, padding: 4 }}>
              <TouchableOpacity
                style={{ flex: 1, paddingVertical: 12, borderRadius: 8, backgroundColor: visibility === 'public' ? colors.primary : 'transparent' }}
                onPress={() => setVisibility('public')}
              >
                <Text style={{ textAlign: 'center', fontWeight: '500', color: visibility === 'public' ? 'white' : colors.text }}>Public</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{ flex: 1, paddingVertical: 12, borderRadius: 8, backgroundColor: visibility === 'network' ? colors.primary : 'transparent' }}
                onPress={() => setVisibility('network')}
              >
                <Text style={{ textAlign: 'center', fontWeight: '500', color: visibility === 'network' ? 'white' : colors.text }}>My Network</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Secure Booking */}
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, fontWeight: '500' }}>Secure This Booking</Text>
              <Text style={{ color: colors.textSecondary, fontSize: 12, marginTop: 2 }}>Hide profile when enabled</Text>
            </View>
            <Switch value={secureBooking} onValueChange={setSecureBooking} trackColor={{ true: colors.primary }} />
          </View>

          {/* Extra Requirements */}
          <View>
            <Text style={{ color: colors.text, marginBottom: 8, fontWeight: '500' }}>Extra Requirements</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
              {requirementOptions.map((req) => (
                <TouchableOpacity
                  key={req}
                  style={{ paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, borderWidth: 1, backgroundColor: requirements.includes(req) ? colors.primary : colors.surface, borderColor: requirements.includes(req) ? colors.primary : colors.border }}
                  onPress={() => toggleRequirement(req)}
                >
                  <Text style={{ color: requirements.includes(req) ? 'white' : colors.text, fontSize: 12 }}>{req}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12 }}>
              <TextInput
                style={{ color: colors.text }}
                placeholder="Custom requirements (max 150 chars)"
                placeholderTextColor={colors.placeholder}
                value={customRequirement}
                onChangeText={setCustomRequirement}
                maxLength={150}
              />
            </View>
          </View>

          {/* Post Booking Button */}
          <TouchableOpacity 
            style={{ backgroundColor: colors.primary, paddingVertical: 16, borderRadius: 12, marginTop: 24, opacity: isLoading ? 0.7 : 1 }} 
            onPress={handlePostBooking}
            disabled={isLoading}
          >
            <Text style={{ color: 'white', textAlign: 'center', fontWeight: '600', fontSize: 18 }}>
              {isLoading ? 'Posting...' : 'Post Booking'}
            </Text>
          </TouchableOpacity>
        </View>
        
        {/* Date Picker */}
        {showDatePicker && (
          <DateTimePicker
            value={selectedDate}
            mode="date"
            display="default"
            onChange={onDateChange}
            minimumDate={new Date()}
          />
        )}
        
        {/* Time Picker */}
        {showTimePicker && (
          <DateTimePicker
            value={selectedTime}
            mode="time"
            display="default"
            onChange={onTimeChange}
          />
        )}
      </View>
    </ScrollView>
  );
}