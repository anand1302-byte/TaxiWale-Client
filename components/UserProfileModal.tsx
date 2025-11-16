import { View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';

interface UserProfileModalProps {
  visible: boolean;
  onClose: () => void;
  user: {
    name: string;
    phone: string;
    rating: number;
    reviews: number;
  };
}

export default function UserProfileModal({ visible, onClose, user }: UserProfileModalProps) {
  const { colors } = useTheme();

  const profileData = {
    ...user,
    email: 'john.doe@email.com',
    joinDate: 'Jan 2023',
    completedTrips: 45,
    vehicleType: 'Sedan',
    experience: '3 years',
    languages: ['English', 'Hindi'],
    verified: true
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' }}>
        <View style={{ backgroundColor: colors.card, borderTopLeftRadius: 20, borderTopRightRadius: 20, height: '80%' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: colors.border }}>
            <Text style={{ fontSize: 18, fontWeight: '600', color: colors.text }}>Driver Profile</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color={colors.text} />
            </TouchableOpacity>
          </View>
          
          <ScrollView style={{ flex: 1, padding: 16 }}>
            <View style={{ alignItems: 'center', marginBottom: 24 }}>
              <View style={{ width: 80, height: 80, backgroundColor: colors.primary, borderRadius: 40, alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                <Ionicons name="person" size={32} color="white" />
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                <Text style={{ fontSize: 20, fontWeight: '600', color: colors.text }}>{profileData.name}</Text>
                {profileData.verified && (
                  <Ionicons name="checkmark-circle" size={20} color="#10B981" style={{ marginLeft: 8 }} />
                )}
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                <Ionicons name="star" size={16} color={colors.primary} />
                <Text style={{ fontSize: 16, color: colors.text, marginLeft: 4, fontWeight: '500' }}>{profileData.rating}</Text>
                <Text style={{ fontSize: 14, color: colors.textSecondary, marginLeft: 4 }}>({profileData.reviews} reviews)</Text>
              </View>
            </View>

            <View style={{ gap: 16 }}>
              <View style={{ backgroundColor: colors.surface, borderRadius: 12, padding: 16 }}>
                <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 12 }}>Contact Information</Text>
                <View style={{ gap: 8 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Ionicons name="call-outline" size={16} color={colors.textSecondary} />
                    <Text style={{ fontSize: 14, color: colors.text, marginLeft: 8 }}>{profileData.phone}</Text>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Ionicons name="mail-outline" size={16} color={colors.textSecondary} />
                    <Text style={{ fontSize: 14, color: colors.text, marginLeft: 8 }}>{profileData.email}</Text>
                  </View>
                </View>
              </View>

              <View style={{ backgroundColor: colors.surface, borderRadius: 12, padding: 16 }}>
                <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 12 }}>Driver Details</Text>
                <View style={{ gap: 8 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: 14, color: colors.textSecondary }}>Experience</Text>
                    <Text style={{ fontSize: 14, color: colors.text, fontWeight: '500' }}>{profileData.experience}</Text>
                  </View>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: 14, color: colors.textSecondary }}>Vehicle Type</Text>
                    <Text style={{ fontSize: 14, color: colors.text, fontWeight: '500' }}>{profileData.vehicleType}</Text>
                  </View>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: 14, color: colors.textSecondary }}>Completed Trips</Text>
                    <Text style={{ fontSize: 14, color: colors.text, fontWeight: '500' }}>{profileData.completedTrips}</Text>
                  </View>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: 14, color: colors.textSecondary }}>Member Since</Text>
                    <Text style={{ fontSize: 14, color: colors.text, fontWeight: '500' }}>{profileData.joinDate}</Text>
                  </View>
                </View>
              </View>

              <View style={{ backgroundColor: colors.surface, borderRadius: 12, padding: 16 }}>
                <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 12 }}>Languages</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                  {profileData.languages.map((lang, index) => (
                    <View key={index} style={{ backgroundColor: colors.primary + '20', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16 }}>
                      <Text style={{ fontSize: 12, color: colors.primary, fontWeight: '500' }}>{lang}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}