import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, Image } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';
import { useTheme } from '../contexts/ThemeContext';
import { updateProfile } from '../store/authSlice';
import { RootState } from '../store';

export default function EditProfile() {
  const { colors } = useTheme();
  const router = useRouter();
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    emergencyContact: user?.emergencyContact || '',
    licenseNumber: user?.licenseNumber || '',
    vehicleNumber: user?.vehicleNumber || '',
    vehicleModel: user?.vehicleModel || '',
  });

  const handleSave = () => {
    if (!formData.name || !formData.phone) {
      Alert.alert('Error', 'Name and phone are required');
      return;
    }

    dispatch(updateProfile(formData));
    Alert.alert('Success', 'Profile updated successfully');
    router.back();
  };

  const InputField = ({ label, value, onChangeText, placeholder, keyboardType = 'default' }: any) => (
    <View style={{ marginBottom: 16 }}>
      <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 8 }}>{label}</Text>
      <TextInput
        style={{
          backgroundColor: colors.surface,
          padding: 12,
          borderRadius: 8,
          fontSize: 16,
          color: colors.text,
          borderWidth: 1,
          borderColor: colors.border,
        }}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        keyboardType={keyboardType}
      />
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: colors.border }}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: '600', color: colors.text, marginLeft: 16 }}>Edit Profile</Text>
      </View>

      <ScrollView style={{ flex: 1, padding: 16 }}>
        {/* Profile Picture */}
        <View style={{ alignItems: 'center', marginBottom: 24 }}>
          <View style={{ position: 'relative' }}>
            <View style={{ width: 100, height: 100, backgroundColor: colors.primary, borderRadius: 50, alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="person" size={40} color="white" />
            </View>
            <TouchableOpacity 
              style={{ 
                position: 'absolute', 
                bottom: 0, 
                right: 0, 
                backgroundColor: colors.primary, 
                borderRadius: 15, 
                width: 30, 
                height: 30, 
                alignItems: 'center', 
                justifyContent: 'center',
                borderWidth: 2,
                borderColor: colors.card
              }}
            >
              <Ionicons name="camera" size={16} color="white" />
            </TouchableOpacity>
          </View>
          <Text style={{ color: colors.textSecondary, fontSize: 14, marginTop: 8 }}>Tap to change photo</Text>
        </View>

        {/* Personal Information */}
        <View style={{ backgroundColor: colors.card, borderRadius: 12, padding: 16, marginBottom: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 16 }}>Personal Information</Text>
          
          <InputField
            label="Full Name"
            value={formData.name}
            onChangeText={(text: string) => setFormData({ ...formData, name: text })}
            placeholder="Enter your full name"
          />

          <InputField
            label="Email"
            value={formData.email}
            onChangeText={(text: string) => setFormData({ ...formData, email: text })}
            placeholder="Enter your email"
            keyboardType="email-address"
          />

          <InputField
            label="Phone Number"
            value={formData.phone}
            onChangeText={(text: string) => setFormData({ ...formData, phone: text })}
            placeholder="Enter your phone number"
            keyboardType="phone-pad"
          />

          <InputField
            label="Address"
            value={formData.address}
            onChangeText={(text: string) => setFormData({ ...formData, address: text })}
            placeholder="Enter your address"
          />

          <InputField
            label="Emergency Contact"
            value={formData.emergencyContact}
            onChangeText={(text: string) => setFormData({ ...formData, emergencyContact: text })}
            placeholder="Emergency contact number"
            keyboardType="phone-pad"
          />
        </View>

        {/* Vehicle Information */}
        <View style={{ backgroundColor: colors.card, borderRadius: 12, padding: 16, marginBottom: 24 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 16 }}>Vehicle Information</Text>
          
          <InputField
            label="License Number"
            value={formData.licenseNumber}
            onChangeText={(text: string) => setFormData({ ...formData, licenseNumber: text })}
            placeholder="Enter license number"
          />

          <InputField
            label="Vehicle Number"
            value={formData.vehicleNumber}
            onChangeText={(text: string) => setFormData({ ...formData, vehicleNumber: text })}
            placeholder="Enter vehicle number"
          />

          <InputField
            label="Vehicle Model"
            value={formData.vehicleModel}
            onChangeText={(text: string) => setFormData({ ...formData, vehicleModel: text })}
            placeholder="Enter vehicle model"
          />
        </View>

        {/* Save Button */}
        <TouchableOpacity
          style={{
            backgroundColor: colors.primary,
            padding: 16,
            borderRadius: 12,
            alignItems: 'center',
            marginBottom: 32,
          }}
          onPress={handleSave}
        >
          <Text style={{ color: 'white', fontSize: 16, fontWeight: '600' }}>Save Changes</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}