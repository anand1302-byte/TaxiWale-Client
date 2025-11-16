import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '../../contexts/ThemeContext';

export default function Features() {
  const { colors } = useTheme();
  const router = useRouter();

  const features = [
    { title: 'Earnings Dashboard', icon: 'wallet-outline', route: '/earnings' },
    { title: 'Car Loan', icon: 'car-outline', route: '/car-loan' },
    { title: 'Car Insurance', icon: 'shield-outline', route: '/car-insurance' },
    { title: 'Tutorial Videos', icon: 'play-circle-outline', route: '/tutorials' },
    { title: 'Rules & Regulations', icon: 'document-text-outline', route: '/rules' },
    { title: 'Documents', icon: 'folder-outline', route: '/documents' },
    { title: 'Settings', icon: 'settings-outline', route: '/settings' },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView style={{ flex: 1, padding: 16 }}>
        <Text style={{ fontSize: 24, fontWeight: '600', color: colors.text, marginBottom: 20 }}>
          My Features
        </Text>
        
        <View style={{ gap: 12 }}>
          {features.map((feature, index) => (
            <TouchableOpacity
              key={index}
              style={{
                backgroundColor: colors.card,
                padding: 16,
                borderRadius: 12,
                flexDirection: 'row',
                alignItems: 'center',
                borderWidth: 1,
                borderColor: colors.border
              }}
              onPress={() => router.push(feature.route as any)}
            >
              <View style={{
                width: 48,
                height: 48,
                backgroundColor: colors.primary,
                borderRadius: 24,
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 16
              }}>
                <Ionicons name={feature.icon as any} size={24} color="white" />
              </View>
              
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text }}>
                  {feature.title}
                </Text>
              </View>
              
              <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}