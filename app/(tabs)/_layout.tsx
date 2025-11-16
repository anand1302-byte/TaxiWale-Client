import { Ionicons } from '@expo/vector-icons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs, useRouter } from 'expo-router';
import { useState } from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';

function TabBarIcon({ name, color }: { name: keyof typeof Ionicons.glyphMap; color: string }) {
  return <Ionicons size={24} name={name} color={color} />;
}

function PlusButton() {
  const { colors } = useTheme();
  return (
    <View style={{ width: 64, height: 64, backgroundColor: colors.primary, borderRadius: 32, alignItems: 'center', justifyContent: 'center', marginTop: -32, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 4, elevation: 5 }}>
      <Ionicons name="add" size={32} color="white" />
    </View>
  );
}

export default function TabLayout() {
  const { colors } = useTheme();
  const [showPlusPopup, setShowPlusPopup] = useState(false);
  const router = useRouter();
  
  return (
    <>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textSecondary,
          tabBarStyle: {
            height: 80,
            paddingBottom: 20,
            paddingTop: 10,
            backgroundColor: colors.card,
            borderTopColor: colors.border,
          },
          headerShown: true,
          headerStyle: {
            backgroundColor: colors.background,
            elevation: 0,
            shadowOpacity: 0
          },
          headerLeft: () => (
            <View style={{ marginLeft: 16 }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold' }}>
                <Text style={{ color: colors.primary }}>TaxiWale </Text>
                <Text style={{ color: colors.text }}>Partners</Text>
              </Text>
            </View>
          ),
          headerTitle: '',
          headerRight: () => (
            <TouchableOpacity onPress={() => router.push('/market')} style={{ padding:10, backgroundColor: colors.primary, borderRadius: 10, marginRight: 16 }}>
              <MaterialIcons name="support-agent" size={24} color="white" />
            </TouchableOpacity>
          ),
        }}
      >
        <Tabs.Screen
          name="market"
          options={{
            title: 'Market',
            tabBarIcon: ({ color }) => <TabBarIcon name="storefront-outline" color={color} />,
          }}
        />
        <Tabs.Screen
          name="features"
          options={{
            title: 'My Features',
            tabBarIcon: ({ color }) => <TabBarIcon name="apps-outline" color={color} />,
          }}
        />
        <Tabs.Screen
          name="quick-book"
          options={{
            title: '',
            tabBarIcon: () => <PlusButton />,
            tabBarButton: () => (
              <TouchableOpacity style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }} onPress={() => setShowPlusPopup(true)}>
                <PlusButton />
              </TouchableOpacity>
            ),
          }}
        />
        <Tabs.Screen
          name="index"
          options={{
            href: null,
          }}
        />
        <Tabs.Screen
          name="mybookings"
          options={{
            title: 'My Bookings',
            tabBarIcon: ({ color }) => <TabBarIcon name="car-outline" color={color} />,
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ color }) => <TabBarIcon name="person-outline" color={color} />,
          }}
        />
      </Tabs>

      
      <Modal visible={showPlusPopup} animationType="fade" transparent>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' }}>
          <View style={{ backgroundColor: colors.card, borderRadius: 16, padding: 24, margin: 32, width: '80%' }}>
            <Text style={{ fontSize: 18, fontWeight: '600', color: colors.text, marginBottom: 20, textAlign: 'center' }}>Choose Action</Text>
            
            <TouchableOpacity 
              style={{ backgroundColor: colors.primary, paddingVertical: 16, borderRadius: 12, marginBottom: 12 }}
              onPress={() => {
                setShowPlusPopup(false);
                router.push('/quick-book');
              }}
            >
              <Text style={{ color: 'white', textAlign: 'center', fontWeight: '600', fontSize: 16 }}>New Booking</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={{ backgroundColor: colors.surface, paddingVertical: 16, borderRadius: 12, marginBottom: 16, borderWidth: 1, borderColor: colors.border }}
              onPress={() => {
                setShowPlusPopup(false);
                router.push('/free-vehicle');
              }}
            >
              <Text style={{ color: colors.text, textAlign: 'center', fontWeight: '600', fontSize: 16 }}>Free Vehicle</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={{ paddingVertical: 12 }}
              onPress={() => setShowPlusPopup(false)}
            >
              <Text style={{ color: colors.textSecondary, textAlign: 'center', fontWeight: '500' }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}