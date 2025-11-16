import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput, Alert } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useTheme } from '../../contexts/ThemeContext';
import { useBooking } from '../../contexts/BookingContext';
import { Ionicons } from '@expo/vector-icons';
import { useGetFreeVehicleBookingsByUserQuery } from '../../store/api';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';

export default function Mybookings() {
  const { colors } = useTheme();
  const router = useRouter();
  const { postedBookings, deleteBooking, completeBooking, assignDriver } = useBooking();
  const user = useSelector((state: RootState) => state.auth.user);
  const { data: userFreeVehicles = [], isLoading: isFreeVehiclesLoading, error: freeVehiclesError } = useGetFreeVehicleBookingsByUserQuery(user?.id || 'default-user-id');
  const [activeTab, setActiveTab] = useState('pending');
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState('');
  const [driverName, setDriverName] = useState('');
  const [driverPhone, setDriverPhone] = useState('');

  const filteredBookings = postedBookings.filter(booking => {
    if (activeTab === 'pending') return booking.status === 'Open' || booking.status === 'Pending';
    if (activeTab === 'history') return booking.status === 'Completed' || booking.status === 'Closed' || booking.status === 'Booked';
    return false;
  });

  const tabs = [
    { id: 'pending', title: 'Pending' },
    { id: 'history', title: 'History' },
    { id: 'freeVehicles', title: 'Free Vehicles' },
  ];

  console.log('User:', user?.id);
  console.log('Posted Bookings:', postedBookings);
  console.log('Filtered Bookings:', filteredBookings);
  console.log('User Free Vehicles:', userFreeVehicles);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Tab Navigation */}
      <View style={{ backgroundColor: colors.card, borderBottomWidth: 1, borderBottomColor: colors.border }}>
        <View style={{ flexDirection: 'row' }}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              style={{ flex: 1, paddingVertical: 16, borderBottomWidth: activeTab === tab.id ? 2 : 0, borderBottomColor: colors.primary }}
              onPress={() => setActiveTab(tab.id)}
            >
              <Text style={{ textAlign: 'center', fontWeight: '500', color: activeTab === tab.id ? colors.primary : colors.textSecondary }}>
                {tab.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView style={{ flex: 1, padding: 16 }}>
        {/* Action Buttons */}
        {activeTab !== 'freeVehicles' ? (
          <TouchableOpacity
            style={{
              backgroundColor: colors.primary,
              paddingVertical: 16,
              borderRadius: 12,
              marginBottom: 20,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onPress={() => router.push('/quick-book')}
          >
            <Ionicons name="add" size={20} color="white" style={{ marginRight: 8 }} />
            <Text style={{ color: 'white', fontWeight: '600', fontSize: 16 }}>Create New Booking</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={{
              backgroundColor: colors.primary,
              paddingVertical: 16,
              borderRadius: 12,
              marginBottom: 20,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onPress={() => router.push('/free-vehicle')}
          >
            <Ionicons name="add" size={20} color="white" style={{ marginRight: 8 }} />
            <Text style={{ color: 'white', fontWeight: '600', fontSize: 16 }}>Post Free Vehicle</Text>
          </TouchableOpacity>
        )}

        {activeTab === 'freeVehicles' ? (
          isFreeVehiclesLoading ? (
            <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1, paddingVertical: 80 }}>
              <Text style={{ color: colors.text, fontSize: 18 }}>Loading...</Text>
            </View>
          ) : freeVehiclesError ? (
            <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1, paddingVertical: 80 }}>
              <Text style={{ color: colors.text, fontSize: 18 }}>Error loading free vehicles</Text>
            </View>
          ) : userFreeVehicles.length === 0 ? (
            <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1, paddingVertical: 80 }}>
              <Text style={{ color: colors.text, fontSize: 18 }}>No free vehicles posted</Text>
              <Text style={{ color: colors.textSecondary, textAlign: 'center', marginTop: 8 }}>
                Your posted free vehicles will appear here
              </Text>
            </View>
          ) : (
            userFreeVehicles.map((vehicle: any) => (
              <View key={vehicle.id} style={{ backgroundColor: colors.card, borderRadius: 12, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: colors.border }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <Text style={{ fontWeight: '600', color: colors.text }}>#{vehicle.id.slice(-6)}</Text>
                  <View style={{ paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20, backgroundColor: '#10B981' }}>
                    <Text style={{ fontSize: 12, fontWeight: '500', color: 'white' }}>Active</Text>
                  </View>
                </View>
                
                <View style={{ marginBottom: 12 }}>
                  <Text style={{ fontWeight: '600', color: colors.primary, marginBottom: 4 }}>{vehicle.vehicletype}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                    <Ionicons name="location" size={16} color={colors.textSecondary} />
                    <Text style={{ color: colors.text, marginLeft: 6 }}>{vehicle.vehiclelocation}</Text>
                  </View>
                  <Text style={{ color: colors.textSecondary, fontSize: 14 }}>
                    Available: {new Date(vehicle.starttime).toLocaleString()} - {new Date(vehicle.endtime).toLocaleString()}
                  </Text>
                </View>
                
                <View style={{ backgroundColor: colors.surface, padding: 12, borderRadius: 8, marginBottom: 12 }}>
                  <Text style={{ fontWeight: '600', color: colors.text, marginBottom: 4 }}>Description</Text>
                  <Text style={{ color: colors.textSecondary, fontSize: 14 }}>{vehicle.description}</Text>
                </View>
                
                <Text style={{ color: colors.textSecondary, fontSize: 12 }}>Posted: {new Date(vehicle.createdAt).toLocaleString()}</Text>
              </View>
            ))
          )
        ) : filteredBookings.length === 0 ? (
          <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1, paddingVertical: 80 }}>
            <Text style={{ color: colors.text, fontSize: 18 }}>No bookings found</Text>
            <Text style={{ color: colors.textSecondary, textAlign: 'center', marginTop: 8 }}>
              Your {activeTab} bookings will appear here
            </Text>
          </View>
        ) : (
          filteredBookings.map((booking) => (
            <View key={booking.id} style={{ backgroundColor: colors.card, borderRadius: 12, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: colors.border }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <Text style={{ fontWeight: '600', color: colors.text }}>#{booking.id.slice(-6)}</Text>
                <View style={{ paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20, backgroundColor: colors.primary }}>
                  <Text style={{ fontSize: 12, fontWeight: '500', color: 'white' }}>{booking.status}</Text>
                </View>
              </View>
              
              <View style={{ marginBottom: 12 }}>
                <Text style={{ fontWeight: '600', color: colors.primary, marginBottom: 4 }}>{booking.date} • {booking.time}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                  <Text style={{ color: colors.text, flex: 1 }}>{booking.pickup}</Text>
                  {booking.drop && (
                    <>
                      <Ionicons name="arrow-forward" size={16} color={colors.textSecondary} style={{ marginHorizontal: 8 }} />
                      <Text style={{ color: colors.text, flex: 1 }}>{booking.drop}</Text>
                    </>
                  )}
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ color: colors.textSecondary }}>{booking.tripType}</Text>
                  <Text style={{ color: colors.textSecondary }}>{booking.carType}</Text>
                </View>
              </View>
              
              <View style={{ backgroundColor: colors.surface, padding: 12, borderRadius: 8, marginBottom: 12 }}>
                <Text style={{ fontWeight: '600', color: colors.text, marginBottom: 4 }}>Booking Amount</Text>
                <Text style={{ color: colors.textSecondary, fontSize: 14 }}>Total: ₹{booking.amount}</Text>
                {booking.assignedDriver && (
                  <View style={{ marginTop: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: colors.border }}>
                    <Text style={{ fontWeight: '600', color: colors.text, fontSize: 12 }}>Assigned Driver</Text>
                    <Text style={{ color: colors.textSecondary, fontSize: 12 }}>{booking.assignedDriver.name} - {booking.assignedDriver.phone}</Text>
                  </View>
                )}
              </View>
              
              {/* Action Buttons */}
              {activeTab === 'pending' && (
                <View style={{ gap: 8 }}>
                  <View style={{ flexDirection: 'row', gap: 8 }}>
                    <TouchableOpacity 
                      style={{ flex: 1, backgroundColor: '#10B981', paddingVertical: 10, borderRadius: 8, alignItems: 'center' }}
                      onPress={() => {
                        if (!booking.assignedDriver) {
                          Alert.alert('Error', 'Please assign a driver before completing the booking');
                          return;
                        }
                        completeBooking(booking.id);
                      }}
                    >
                      <Text style={{ color: 'white', fontWeight: '600', fontSize: 14 }}>Mark Complete</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={{ backgroundColor: colors.surface, paddingHorizontal: 12, paddingVertical: 10, borderRadius: 8, alignItems: 'center' }}
                      onPress={() => router.push(`/edit-booking/${booking.id}` as any)}
                    >
                      <Ionicons name="pencil" size={16} color={colors.primary} />
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={{ backgroundColor: '#EF4444', paddingHorizontal: 12, paddingVertical: 10, borderRadius: 8, alignItems: 'center' }}
                      onPress={() => deleteBooking(booking.id)}
                    >
                      <Ionicons name="trash" size={16} color="white" />
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity 
                    style={{ backgroundColor: '#F59E0B', paddingVertical: 10, borderRadius: 8, alignItems: 'center' }}
                    onPress={() => {
                      setSelectedBookingId(booking.id);
                      if (booking.assignedDriver) {
                        setDriverName(booking.assignedDriver.name);
                        setDriverPhone(booking.assignedDriver.phone);
                      }
                      setShowAssignModal(true);
                    }}
                  >
                    <Text style={{ color: 'white', fontWeight: '600', fontSize: 14 }}>
                      {booking.assignedDriver ? 'Edit Assign Driver' : 'Assign Driver'}
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          ))
        )}
      </ScrollView>

      {/* Assign Driver Modal */}
      <Modal visible={showAssignModal} animationType="slide" transparent>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', paddingHorizontal: 20 }}>
          <View style={{ backgroundColor: colors.card, borderRadius: 16, padding: 24 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <Text style={{ fontSize: 18, fontWeight: '600', color: colors.text }}>Assign Driver</Text>
              <TouchableOpacity onPress={() => setShowAssignModal(false)}>
                <Ionicons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            <View style={{ gap: 16 }}>
              <View>
                <Text style={{ color: colors.text, marginBottom: 8, fontWeight: '500' }}>Driver Name</Text>
                <TextInput
                  style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, color: colors.text }}
                  placeholder="Enter driver name"
                  placeholderTextColor={colors.placeholder}
                  value={driverName}
                  onChangeText={setDriverName}
                />
              </View>

              <View>
                <Text style={{ color: colors.text, marginBottom: 8, fontWeight: '500' }}>Driver Mobile</Text>
                <TextInput
                  style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, color: colors.text }}
                  placeholder="Enter mobile number"
                  placeholderTextColor={colors.placeholder}
                  value={driverPhone}
                  onChangeText={setDriverPhone}
                  keyboardType="phone-pad"
                />
              </View>

              <TouchableOpacity
                style={{ backgroundColor: colors.primary, paddingVertical: 16, borderRadius: 12, marginTop: 16 }}
                onPress={() => {
                  if (!driverName || !driverPhone) {
                    Alert.alert('Error', 'Please fill all fields');
                    return;
                  }
                  assignDriver(selectedBookingId, { name: driverName, phone: driverPhone });
                  setDriverName('');
                  setDriverPhone('');
                  setShowAssignModal(false);
                  Alert.alert('Success', 'Driver assigned successfully!');
                }}
              >
                <Text style={{ color: 'white', textAlign: 'center', fontWeight: '600' }}>Assign Driver</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}