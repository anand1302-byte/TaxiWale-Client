import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Dimensions, Image, Modal, Pressable, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import BookingCard from '../../components/BookingCard';
import BookingDetailsModal from '../../components/BookingDetailsModal';
import BookingNotification from '../../components/BookingNotification';
import QuoteModal from '../../components/QuoteModal';
import { useBooking } from '../../contexts/BookingContext';
import { useChat } from '../../contexts/ChatContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { RootState } from '../../store';
import { setFilters } from '../../store/bookingSlice';
import { useGetBookingsQuery, useGetFreeVehicleBookingsQuery } from '../../store/api';

export default function Market() {
  const { colors } = useTheme();
  const { t } = useLanguage();
  const router = useRouter();
  const { addConversation } = useChat();
  const { postedBookings } = useBooking();
  const scrollViewRef = useRef<ScrollView>(null);
  const [showFilter, setShowFilter] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotification, setShowNotification] = useState(false);
  const [currentNotification, setCurrentNotification] = useState<any>(null);
  const [showBookingDetails, setShowBookingDetails] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<any>(null);
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef<ScrollView>(null);
  const [activeTab, setActiveTab] = useState('bookings');
  const [tempFilters, setTempFilters] = useState({
    taxiType: '',
    tripType: '',
    pickupLocation: '',
    dropLocation: ''
  });
  const dispatch = useDispatch();
  const { filters } = useSelector((state: RootState) => state.booking);
  const { data: bookings = [], isLoading, error } = useGetBookingsQuery(undefined);
  const { data: freeVehicleBookings = [], isLoading: isFreeVehiclesLoading, error: freeVehiclesError } = useGetFreeVehicleBookingsQuery(undefined);
  console.log('bookings', bookings);
  console.log('freeVehicleBookings', freeVehicleBookings);
  const transformedBookings = bookings.map((booking: any) => {
    const pickupDateTime = `${booking.pickupdate}T${booking.pickuptime}:00`;
    const date = new Date(pickupDateTime);
    
    return {
      id: booking.id,
      status: 'Open' as const,
      date: booking.pickupdate,
      time: booking.pickuptime,
      pickup: booking.pickuplocation,
      drop: booking.dropofflocation,
      tripType: booking.triptype === 'OneWay' ? 'One Way' : 'Round Trip',
      carType: booking.vehicletype,
      amount: booking.bookingamount,
      requirements: ['AC'],
      postedTime: new Date(booking.createdAt).toLocaleString(),
      customer: {
        name: 'Customer',
        phone: '+91 98765 43210',
        rating: 4.5,
        reviews: 23
      }
    };
  });

  const sliderImages = [
    require('../../assets/images/banner1.png'),
    require('../../assets/images/banner2.png'),
    require('../../assets/images/banner3.png'),
  ];

  const { width } = Dimensions.get('window');

  const newBookings = [
    {
      id: '1465183',
      pickup: 'Lajpat Nagar',
      drop: 'Khan Market',
      amount: 450,
      date: '2024-01-16',
      time: '03:30 PM',
      tripType: 'One Way',
      carType: 'Hatchback',
      requirements: ['AC'],
      customer: { name: 'Ravi Kumar', phone: '+91 98765 43210', rating: 4.3, reviews: 45 }
    },
    {
      id: '1465184',
      pickup: 'Saket',
      drop: 'CP Metro Station',
      amount: 380,
      date: '2024-01-16',
      time: '05:15 PM',
      tripType: 'One Way',
      carType: 'Sedan',
      requirements: ['Non-Smoking'],
      customer: { name: 'Rakesh Sharma', phone: '+91 87654 32109', rating: 4.8, reviews: 78 }
    },
    {
      id: '1465185',
      pickup: 'Janakpuri',
      drop: 'Rohini Sector 15',
      amount: 520,
      date: '2024-01-16',
      time: '07:00 PM',
      tripType: 'One Way',
      carType: 'SUV',
      requirements: ['Child Seat', 'AC'],
      customer: { name: 'Suresh Gupta', phone: '+91 76543 21098', rating: 4.5, reviews: 92 }
    },
  ];

  const transformedFreeVehicles = freeVehicleBookings.map((vehicle: any) => ({
    id: vehicle.id,
    type: vehicle.vehicletype,
    location: vehicle.vehiclelocation,
    description: vehicle.description,
    startTime: new Date(vehicle.starttime).toLocaleString(),
    endTime: new Date(vehicle.endtime).toLocaleString(),
    postedTime: new Date(vehicle.createdAt).toLocaleString()
  }));

  useEffect(() => {
    if (!notificationsEnabled) return;
    
    const interval = setInterval(() => {
      const randomBooking = newBookings[Math.floor(Math.random() * newBookings.length)];
      setCurrentNotification(randomBooking);
      setShowNotification(true);
    }, 15000); // Show notification every 15 seconds

    return () => clearInterval(interval);
  }, [notificationsEnabled]);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextSlide = (currentSlide + 1) % sliderImages.length;
      setCurrentSlide(nextSlide);
      sliderRef.current?.scrollTo({ x: nextSlide * width, animated: true });
    }, 3000);

    return () => clearInterval(interval);
  }, [currentSlide, width]);

  const handleNotificationView = () => {
    setShowNotification(false);
    setSelectedBooking(currentNotification);
    setShowBookingDetails(true);
  };

  const handleSubmitQuote = () => {
    setShowBookingDetails(false);
    setShowQuoteModal(true);
  };

  const handleQuoteSubmit = (quote: { amount: number; message: string }) => {
    if (selectedBooking) {
      addConversation(selectedBooking.id, selectedBooking.customer.name, quote.amount, quote.message);
      router.push({
        pathname: `/chat/${selectedBooking.id}` as any,
        params: { customerName: selectedBooking.customer.name }
      });
    }
    setShowQuoteModal(false);
  };

  const handleNotificationClose = () => {
    setShowNotification(false);
  };

  const taxiTypes = ['Hatchback', 'Sedan', 'SUV', 'Luxury'];
  const tripTypes = ['One Way', 'Round Trip'];

  const clearFilters = () => {
    setTempFilters({
      taxiType: '',
      tripType: '',
      pickupLocation: '',
      dropLocation: ''
    });
  };

  const applyFilters = () => {
    dispatch(setFilters(tempFilters));
    setShowNotificationModal(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <BookingNotification
        visible={showNotification}
        booking={currentNotification}
        onClose={handleNotificationClose}
        onView={handleNotificationView}
      />
      
      <BookingDetailsModal
        visible={showBookingDetails}
        booking={selectedBooking}
        onClose={() => setShowBookingDetails(false)}
        onSubmitQuote={handleSubmitQuote}
      />
      
      {selectedBooking && (
        <QuoteModal
          visible={showQuoteModal}
          onClose={() => setShowQuoteModal(false)}
          booking={selectedBooking}
          onSubmit={handleQuoteSubmit}
        />
      )}
      
      <ScrollView ref={scrollViewRef} style={{ flex: 1 }} stickyHeaderIndices={[1]}>
        {/* Image Slider */}
        <View style={{ backgroundColor: "#f4f4f4", marginBottom: 0, marginTop: 10 }}>
          <ScrollView
            ref={sliderRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(event) => {
              const slideIndex = Math.round(event.nativeEvent.contentOffset.x / width);
              setCurrentSlide(slideIndex);
            }}
          >
            {sliderImages.map((image, index) => (
              <View key={index} style={{ width }}>
                <Image
                  source={image}
                  style={{ width: width - 32, height: 180, marginHorizontal: 16, borderRadius: 12 }}
                  resizeMode="cover"
                />
              </View>
            ))}
          </ScrollView>
          <View style={{ flexDirection: 'row', justifyContent: 'center', paddingVertical: 12 }}>
            {sliderImages.map((_, index) => (
              <View
                key={index}
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: currentSlide === index ? colors.primary : colors.border,
                  marginHorizontal: 4,
                }}
              />
            ))}
          </View>
        </View>
        
        {/* Sticky Tab Buttons */}
        <View style={{ backgroundColor: colors.background, paddingHorizontal: 16, paddingVertical: 5 }}>
          <View style={{ flexDirection: 'row', backgroundColor: colors.surface, borderRadius: 12, padding: 4 }}>
            <Pressable
              style={({ pressed }) => ({
                flex: 1,
                paddingVertical: 10,
                borderRadius: 8,
                backgroundColor: activeTab === 'bookings' ? colors.primary : 'transparent',
                opacity: pressed ? 0.7 : 1
              })}
              onPress={() => setActiveTab('bookings')}
            >
              <Text style={{
                textAlign: 'center',
                fontWeight: '600',
                color: activeTab === 'bookings' ? 'white' : colors.text
              }}>Bookings</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => ({
                flex: 1,
                paddingVertical: 10,
                borderRadius: 8,
                backgroundColor: activeTab === 'freeVehicles' ? colors.primary : 'transparent',
                opacity: pressed ? 0.7 : 1
              })}
              onPress={() => setActiveTab('freeVehicles')}
            >
              <Text style={{
                textAlign: 'center',
                fontWeight: '600',
                color: activeTab === 'freeVehicles' ? 'white' : colors.text
              }}>Free Vehicles</Text>
            </Pressable>
          </View>
          <View style={{backgroundColor: colors.surface, borderRadius: 12, padding: 4, paddingLeft: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
            <Text style={{ fontWeight: '600', color: colors.text }}>{t('available_bookings')}</Text>
            <Pressable
              style={({ pressed }) => ({
                backgroundColor: colors.primary,
                padding: 10,
                borderRadius: 8,
                flexDirection: 'row',
                alignItems: 'center',
                opacity: pressed ? 0.7 : 1
              })}
              onPress={() => setShowFilter(true)}
            >
              <Ionicons name="filter" size={14} color="white" />
              <Text style={{ color: 'white', marginLeft: 4, fontSize: 12, fontWeight: '500' }}>Filter</Text>
            </Pressable>
          </View>
        </View>
        
        {/* Content based on active tab */}
        <View style={{ paddingHorizontal: 16, paddingTop: 0 }}>
          {activeTab === 'bookings' ? (
            <>
              {postedBookings.filter(booking => booking.status === 'Open' || booking.status === 'Pending').map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))}
              {isLoading ? (
                <Text style={{ color: colors.text, textAlign: 'center', padding: 20 }}>Loading bookings...</Text>
              ) : error ? (
                <Text style={{ color: colors.text, textAlign: 'center', padding: 20 }}>Error loading bookings</Text>
              ) : transformedBookings.length === 0 ? (
                <Text style={{ color: colors.text, textAlign: 'center', padding: 20 }}>No bookings available</Text>
              ) : (
                transformedBookings.map((booking: any) => (
                  <TouchableOpacity
                    key={booking.id}
                    onPress={() => {
                      setSelectedBooking(booking);
                      setShowBookingDetails(true);
                    }}
                  >
                    <BookingCard booking={booking} />
                  </TouchableOpacity>
                ))
              )}
            </>
          ) : (
            <>
              {isFreeVehiclesLoading ? (
                <Text style={{ color: colors.text, textAlign: 'center', padding: 20 }}>Loading free vehicles...</Text>
              ) : freeVehiclesError ? (
                <Text style={{ color: colors.text, textAlign: 'center', padding: 20 }}>Error loading free vehicles</Text>
              ) : transformedFreeVehicles.length === 0 ? (
                <Text style={{ color: colors.text, textAlign: 'center', padding: 20 }}>No free vehicles available</Text>
              ) : (
                transformedFreeVehicles.map((vehicle: any) => (
                  <View key={vehicle.id} style={{
                    backgroundColor: colors.card,
                    borderRadius: 12,
                    padding: 16,
                    marginBottom: 12,
                    borderLeftWidth: 4,
                    borderLeftColor: '#10B981',
                    shadowColor: '#000',
                    shadowOffset: { width: 2, height: 4 },
                    shadowOpacity: 0.1,
                    shadowRadius: 8,
                    elevation: 4
                  }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                      <View style={{ flex: 1 }}>
                        <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 4 }}>
                          {vehicle.type}
                        </Text>
                        <Text style={{ color: colors.textSecondary, fontSize: 14 }}>
                          Available Vehicle
                        </Text>
                      </View>
                      <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
                        {vehicle.postedTime}
                      </Text>
                    </View>
                    
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                      <Ionicons name="location" size={16} color={colors.primary} />
                      <Text style={{ color: colors.text, marginLeft: 6, flex: 1 }}>
                        {vehicle.location}
                      </Text>
                    </View>
                    
                    <View style={{ marginBottom: 12 }}>
                      <Text style={{ color: colors.text, fontSize: 14 }}>
                        Available: {vehicle.startTime} - {vehicle.endTime}
                      </Text>
                    </View>
                    
                    {vehicle.description && (
                      <View style={{ marginBottom: 12 }}>
                        <Text style={{ color: colors.textSecondary, fontSize: 14 }}>
                          {vehicle.description}
                        </Text>
                      </View>
                    )}
                    
                    <View style={{ flexDirection: 'row', gap: 12 }}>
                      <TouchableOpacity style={{
                        flex: 1,
                        backgroundColor: '#25D366',
                        borderRadius: 12,
                        padding: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'center',
                        shadowColor: '#25D366',
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.3,
                        shadowRadius: 4,
                        elevation: 4
                      }}>
                        <Ionicons name="logo-whatsapp" size={20} color="white" />
                        <Text style={{ color: 'white', fontWeight: '700', fontSize: 16, marginLeft: 8 }}>WhatsApp</Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={{
                        flex: 1,
                        backgroundColor: '#007AFF',
                        borderRadius: 12,
                        padding: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'center',
                        shadowColor: '#007AFF',
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.3,
                        shadowRadius: 4,
                        elevation: 4
                      }}>
                        <Ionicons name="call" size={20} color="white" />
                        <Text style={{ color: 'white', fontWeight: '700', fontSize: 16, marginLeft: 8 }}>Call</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))
              )}
            </>
          )}
        </View>
      </ScrollView>

      {/* Filter Modal */}
      <Modal visible={showFilter} animationType="slide" transparent>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' }}>
          <View style={{ backgroundColor: colors.card, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <Text style={{ fontSize: 20, fontWeight: '600', color: colors.text }}>{t('filters')}</Text>
              <TouchableOpacity onPress={() => setShowFilter(false)}>
                <Ionicons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            <View style={{ gap: 16 }}>
              <View>
                <Text style={{ color: colors.text, marginBottom: 8 }}>{t('vehicle_type')}</Text>
                <TextInput
                  style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, color: colors.text }}
                  placeholder="Select vehicle type"
                  value={filters.vehicleType}
                  onChangeText={(text) => dispatch(setFilters({ vehicleType: text }))}
                />
              </View>

              <View>
                <Text style={{ color: colors.text, marginBottom: 8 }}>{t('pickup_location')}</Text>
                <TextInput
                  style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, color: colors.text }}
                  placeholder="Enter pickup location"
                  value={filters.pickupLocation}
                  onChangeText={(text) => dispatch(setFilters({ pickupLocation: text }))}
                />
              </View>

              <View>
                <Text style={{ color: colors.text, marginBottom: 8 }}>Drop Location</Text>
                <TextInput
                  style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, color: colors.text }}
                  placeholder="Enter drop location"
                  value={filters.dropLocation}
                  onChangeText={(text) => dispatch(setFilters({ dropLocation: text }))}
                />
              </View>

              <TouchableOpacity
                style={{ backgroundColor: colors.primary, paddingVertical: 16, borderRadius: 12, marginTop: 16 }}
                onPress={() => setShowFilter(false)}
              >
                <Text style={{ color: 'white', textAlign: 'center', fontWeight: '600' }}>Apply Filters</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Notification Filter Modal */}
      <Modal visible={showNotificationModal} animationType="slide" transparent>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', paddingHorizontal: 20 }}>
          <View style={{ backgroundColor: colors.card, borderRadius: 16, padding: 24, maxHeight: '80%' }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <Text style={{ fontSize: 18, fontWeight: '600', color: colors.text }}>Notification Filters</Text>
              <TouchableOpacity onPress={() => setShowNotificationModal(false)}>
                <Ionicons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Notification Toggle */}
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border }}>
                <Text style={{ color: colors.text, fontSize: 16 }}>Enable Notifications</Text>
                <TouchableOpacity
                  onPress={() => setNotificationsEnabled(!notificationsEnabled)}
                  style={{ width: 50, height: 30, borderRadius: 15, backgroundColor: notificationsEnabled ? colors.primary : colors.surface, justifyContent: 'center', paddingHorizontal: 3, borderWidth: 1, borderColor: colors.border }}
                >
                  <View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: 'white', alignSelf: notificationsEnabled ? 'flex-end' : 'flex-start' }} />
                </TouchableOpacity>
              </View>

              {/* Taxi Type Filter */}
              <View style={{ marginBottom: 20 }}>
                <Text style={{ color: colors.text, marginBottom: 12, fontSize: 16, fontWeight: '500' }}>Taxi Type</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                  {taxiTypes.map((type) => (
                    <TouchableOpacity
                      key={type}
                      onPress={() => setTempFilters(prev => ({ ...prev, taxiType: prev.taxiType === type ? '' : type }))}
                      style={{
                        paddingHorizontal: 16,
                        paddingVertical: 8,
                        borderRadius: 20,
                        backgroundColor: tempFilters.taxiType === type ? colors.primary : colors.surface,
                        borderWidth: 1,
                        borderColor: tempFilters.taxiType === type ? colors.primary : colors.border
                      }}
                    >
                      <Text style={{ color: tempFilters.taxiType === type ? 'white' : colors.text, fontSize: 14 }}>
                        {type}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Trip Type Filter */}
              <View style={{ marginBottom: 20 }}>
                <Text style={{ color: colors.text, marginBottom: 12, fontSize: 16, fontWeight: '500' }}>Trip Type</Text>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  {tripTypes.map((type) => (
                    <TouchableOpacity
                      key={type}
                      onPress={() => setTempFilters(prev => ({ ...prev, tripType: prev.tripType === type ? '' : type }))}
                      style={{
                        flex: 1,
                        paddingVertical: 12,
                        borderRadius: 12,
                        backgroundColor: tempFilters.tripType === type ? colors.primary : colors.surface,
                        borderWidth: 1,
                        borderColor: tempFilters.tripType === type ? colors.primary : colors.border,
                        alignItems: 'center'
                      }}
                    >
                      <Text style={{ color: tempFilters.tripType === type ? 'white' : colors.text, fontSize: 14, fontWeight: '500' }}>
                        {type}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Pickup Location */}
              <View style={{ marginBottom: 20 }}>
                <Text style={{ color: colors.text, marginBottom: 8, fontSize: 16, fontWeight: '500' }}>Pickup Location</Text>
                <TextInput
                  style={{
                    borderWidth: 1,
                    borderColor: colors.border,
                    borderRadius: 12,
                    paddingHorizontal: 16,
                    paddingVertical: 12,
                    color: colors.text,
                    backgroundColor: colors.surface
                  }}
                  placeholder="Enter pickup location"
                  placeholderTextColor={colors.placeholder}
                  value={tempFilters.pickupLocation}
                  onChangeText={(text) => setTempFilters(prev => ({ ...prev, pickupLocation: text }))}
                />
              </View>

              {/* Drop Location */}
              <View style={{ marginBottom: 24 }}>
                <Text style={{ color: colors.text, marginBottom: 8, fontSize: 16, fontWeight: '500' }}>Drop Location</Text>
                <TextInput
                  style={{
                    borderWidth: 1,
                    borderColor: colors.border,
                    borderRadius: 12,
                    paddingHorizontal: 16,
                    paddingVertical: 12,
                    color: colors.text,
                    backgroundColor: colors.surface
                  }}
                  placeholder="Enter drop location"
                  placeholderTextColor={colors.placeholder}
                  value={tempFilters.dropLocation}
                  onChangeText={(text) => setTempFilters(prev => ({ ...prev, dropLocation: text }))}
                />
              </View>
            </ScrollView>

            {/* Action Buttons */}
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <TouchableOpacity
                onPress={clearFilters}
                style={{
                  flex: 1,
                  paddingVertical: 14,
                  borderRadius: 12,
                  backgroundColor: colors.surface,
                  borderWidth: 1,
                  borderColor: colors.border,
                  alignItems: 'center'
                }}
              >
                <Text style={{ color: colors.text, fontWeight: '600' }}>Clear Filters</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={applyFilters}
                style={{
                  flex: 1,
                  paddingVertical: 14,
                  borderRadius: 12,
                  backgroundColor: colors.primary,
                  alignItems: 'center'
                }}
              >
                <Text style={{ color: 'white', fontWeight: '600' }}>Apply Filters</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
