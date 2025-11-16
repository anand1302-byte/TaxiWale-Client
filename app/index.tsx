import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { useEffect, useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

export default function Index() {
  const { colors } = useTheme();
  const router = useRouter();
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isReady && isAuthenticated) {
      router.replace('/(tabs)');
    }
  }, [isAuthenticated, isReady]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 32 }}>
        <Image 
          source={require('../assets/images/icon.png')} 
          style={{ width: 128, height: 128, marginBottom: 32 }}
          resizeMode="contain"
        />
        <Text style={{ fontSize: 30, fontWeight: 'bold', color: colors.text, marginBottom: 8 }}>TaxiWale Partners</Text>
        <Text style={{ fontSize: 16, color: colors.textSecondary, textAlign: 'center', marginBottom: 64 }}>Your reliable ride booking partner</Text>
      </View>
      
      <View style={{ paddingHorizontal: 32, paddingBottom: 48 }}>
        <View style={{ flexDirection: 'row', gap: 16, marginBottom: 24 }}>
          <TouchableOpacity 
            style={{ flex: 1, backgroundColor: colors.primary, paddingVertical: 16, borderRadius: 12 }}
            onPress={() => router.push('/auth')}
          >
            <Text style={{ color: 'white', textAlign: 'center', fontWeight: '600', fontSize: 18 }}>Login</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={{ flex: 1, backgroundColor: colors.surface, paddingVertical: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.border }}
            onPress={() => router.push('/market')}
          >
            <Text style={{ color: colors.text, textAlign: 'center', fontWeight: '600', fontSize: 18 }}>Sign Up</Text>
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity style={{ paddingVertical: 12 }}>
          <Text style={{ color: colors.primary, textAlign: 'center', fontWeight: '500' }}>Change Language</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
