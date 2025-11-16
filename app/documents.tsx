import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '../contexts/ThemeContext';

export default function Documents() {
  const { colors } = useTheme();
  const router = useRouter();

  const [documents] = useState([
    {
      id: '1',
      type: 'Driving License',
      status: 'verified',
      uploadDate: '2024-01-15',
      expiryDate: '2029-01-15',
      icon: 'card-outline'
    },
    {
      id: '2',
      type: 'Vehicle Registration',
      status: 'pending',
      uploadDate: '2024-01-20',
      expiryDate: '2025-03-20',
      icon: 'car-outline'
    },
    {
      id: '3',
      type: 'Insurance Certificate',
      status: 'expired',
      uploadDate: '2023-06-10',
      expiryDate: '2024-06-10',
      icon: 'shield-outline'
    },
    {
      id: '4',
      type: 'PAN Card',
      status: 'verified',
      uploadDate: '2024-01-10',
      expiryDate: null,
      icon: 'document-text-outline'
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return '#10B981';
      case 'pending': return '#F59E0B';
      case 'expired': return '#EF4444';
      default: return colors.textSecondary;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'verified': return 'Verified';
      case 'pending': return 'Under Review';
      case 'expired': return 'Expired';
      default: return 'Not Uploaded';
    }
  };

  const handleUpload = (docType: string) => {
    Alert.alert('Upload Document', `Upload ${docType}`, [
      { text: 'Camera', onPress: () => console.log('Camera') },
      { text: 'Gallery', onPress: () => console.log('Gallery') },
      { text: 'Cancel', style: 'cancel' }
    ]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: colors.border }}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: '600', color: colors.text, marginLeft: 16 }}>Documents</Text>
      </View>

      <ScrollView style={{ flex: 1, padding: 16 }}>
        <View style={{ backgroundColor: colors.card, borderRadius: 12, padding: 16, marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
            <Ionicons name="information-circle" size={20} color={colors.primary} />
            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text, marginLeft: 8 }}>Document Status</Text>
          </View>
          <Text style={{ fontSize: 13, color: colors.textSecondary, lineHeight: 18 }}>
            Keep your documents updated to ensure uninterrupted service. Expired documents may affect your booking eligibility.
          </Text>
        </View>

        {documents.map((doc) => (
          <View key={doc.id} style={{ backgroundColor: colors.card, borderRadius: 12, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: colors.border }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                <View style={{ width: 40, height: 40, backgroundColor: colors.surface, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                  <Ionicons name={doc.icon as any} size={20} color={colors.text} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text }}>{doc.type}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 2 }}>
                    <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: getStatusColor(doc.status), marginRight: 6 }} />
                    <Text style={{ fontSize: 12, color: getStatusColor(doc.status), fontWeight: '500' }}>
                      {getStatusText(doc.status)}
                    </Text>
                  </View>
                </View>
              </View>
              <TouchableOpacity 
                style={{ backgroundColor: colors.surface, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 }}
                onPress={() => handleUpload(doc.type)}
              >
                <Text style={{ fontSize: 12, color: colors.text, fontWeight: '500' }}>
                  {doc.status === 'verified' ? 'View' : 'Upload'}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={{ backgroundColor: colors.surface, borderRadius: 8, padding: 12 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                <Text style={{ fontSize: 12, color: colors.textSecondary }}>Uploaded</Text>
                <Text style={{ fontSize: 12, color: colors.text, fontWeight: '500' }}>{doc.uploadDate}</Text>
              </View>
              {doc.expiryDate && (
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontSize: 12, color: colors.textSecondary }}>Expires</Text>
                  <Text style={{ fontSize: 12, color: doc.status === 'expired' ? '#EF4444' : colors.text, fontWeight: '500' }}>
                    {doc.expiryDate}
                  </Text>
                </View>
              )}
            </View>
          </View>
        ))}

        <TouchableOpacity
          style={{
            backgroundColor: colors.primary,
            padding: 16,
            borderRadius: 12,
            alignItems: 'center',
            marginTop: 16,
            marginBottom: 32,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name="add" size={20} color="white" />
            <Text style={{ color: 'white', fontSize: 16, fontWeight: '600', marginLeft: 8 }}>Add New Document</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}