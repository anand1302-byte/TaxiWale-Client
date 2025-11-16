import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useDispatch } from 'react-redux';
import { setPhoneNumber, login } from '../store/authSlice';
import { useSendOtpMutation, useVerifyOtpMutation } from '../store/api';
import Toast from 'react-native-toast-message';
import { useTheme } from '../contexts/ThemeContext';

export default function Auth() {
  const { colors } = useTheme();
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [step, setStep] = useState(1);
  const router = useRouter();
  const dispatch = useDispatch();
  
  const [sendOtp, { isLoading: isSendingOtp }] = useSendOtpMutation();
  const [verifyOtp, { isLoading: isVerifyingOtp }] = useVerifyOtpMutation();

  const handleVerifyPhone = async () => {
    if (phone.length < 10) {
      Alert.alert('Error', 'Please enter a valid phone number');
      return;
    }
    
    try {
      const formattedPhone = `${countryCode}${phone}`;
      const result = await sendOtp({ phone: formattedPhone }).unwrap();
      
      dispatch(setPhoneNumber(formattedPhone));
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: result.message,
        position: 'top',
      });
      setStep(2);
    } catch (error: any) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: error.data?.message || 'Failed to send OTP',
        position: 'top',
      });
    }
  };

  const handleVerifyOtp = async () => {
    if (otpCode.length !== 6) {
      Alert.alert('Error', 'Please enter a valid 6-digit OTP');
      return;
    }
    
    try {
      const formattedPhone = `${countryCode}${phone}`;
      const result = await verifyOtp({ 
        phone: formattedPhone, 
        otp: otpCode 
      }).unwrap();
      
      dispatch(login({ phone: formattedPhone, id: '1' }));
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: result.message,
        position: 'top',
      });
      router.replace('/(tabs)');
    } catch (error: any) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: error.data?.message || 'Invalid OTP',
        position: 'top',
      });
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background, paddingHorizontal: 32, paddingTop: 64 }}>
      <TouchableOpacity onPress={() => router.back()} style={{ marginBottom: 32 }}>
        <Text style={{ color: colors.primary, fontSize: 18 }}>← Back</Text>
      </TouchableOpacity>

      <Text style={{ fontSize: 30, fontWeight: 'bold', color: colors.text, marginBottom: 8 }}>
        {step === 1 ? 'Enter Phone Number' : 'Enter OTP'}
      </Text>
      <Text style={{ color: colors.textSecondary, marginBottom: 32 }}>
        {step === 1 ? 'We will send you a verification code' : 'Enter the 6-digit code sent to your phone'}
      </Text>

      {step === 1 ? (
        <View>
          <View style={{ flexDirection: 'row', marginBottom: 24 }}>
            <TextInput
              style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 16, fontSize: 18, color: colors.text, width: 80, marginRight: 12 }}
              placeholder="+91"
              value={countryCode}
              onChangeText={setCountryCode}
              keyboardType="phone-pad"
            />
            <TextInput
              style={{ flex: 1, borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 16, fontSize: 18, color: colors.text }}
              placeholder="Phone Number"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              maxLength={10}
            />
          </View>
          <TouchableOpacity
            style={{ backgroundColor: colors.primary, paddingVertical: 16, borderRadius: 12, opacity: isSendingOtp ? 0.7 : 1 }}
            onPress={handleVerifyPhone}
            disabled={isSendingOtp}
          >
            <Text style={{ color: 'white', textAlign: 'center', fontWeight: '600', fontSize: 18 }}>
              {isSendingOtp ? 'Sending...' : 'Verify'}
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View>
          <TextInput
            style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 16, fontSize: 18, marginBottom: 24, textAlign: 'center', color: colors.text }}
            placeholder="Enter 6-digit OTP"
            value={otpCode}
            onChangeText={setOtpCode}
            keyboardType="number-pad"
            maxLength={6}
          />
          <TouchableOpacity
            style={{ backgroundColor: colors.primary, paddingVertical: 16, borderRadius: 12, opacity: isVerifyingOtp ? 0.7 : 1 }}
            onPress={handleVerifyOtp}
            disabled={isVerifyingOtp}
          >
            <Text style={{ color: 'white', textAlign: 'center', fontWeight: '600', fontSize: 18 }}>
              {isVerifyingOtp ? 'Verifying...' : 'Submit'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}