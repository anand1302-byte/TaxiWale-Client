import { View, Text, TouchableOpacity, ScrollView, Switch, Alert, Modal } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

export default function Settings() {
  const { colors, theme, toggleTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  const router = useRouter();
  const [showLanguageModal, setShowLanguageModal] = useState(false);

  const [notifications, setNotifications] = useState({
    bookingAlerts: true,
    paymentUpdates: true,
    promotions: false,
    systemUpdates: true,
  });

  const [privacy, setPrivacy] = useState({
    shareLocation: true,
    showOnlineStatus: true,
    allowRatings: true,
  });

  const languages = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
    { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
  ];

  const handleLanguageSelect = (selectedLang: string) => {
    setLanguage(selectedLang);
    setShowLanguageModal(false);
    Alert.alert('Language Changed', `Language changed to ${selectedLang}`);
  };

  const handleNotificationChange = (key: string, value: boolean) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
  };

  const handlePrivacyChange = (key: string, value: boolean) => {
    setPrivacy(prev => ({ ...prev, [key]: value }));
  };

  const SettingItem = ({ icon, title, subtitle, rightComponent }: any) => (
    <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12 }}>
      <Ionicons name={icon} size={20} color={colors.textSecondary} />
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={{ fontSize: 16, color: colors.text, fontWeight: '500' }}>{title}</Text>
        {subtitle && <Text style={{ fontSize: 14, color: colors.textSecondary, marginTop: 2 }}>{subtitle}</Text>}
      </View>
      {rightComponent}
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: colors.border }}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: '600', color: colors.text, marginLeft: 16 }}>Settings</Text>
      </View>

      <ScrollView style={{ flex: 1, padding: 16 }}>
        {/* Appearance */}
        <View style={{ backgroundColor: colors.card, borderRadius: 12, padding: 16, marginBottom: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 16 }}>Appearance</Text>
          
          <SettingItem
            icon={theme === 'dark' ? 'moon' : 'sunny'}
            title="Dark Mode"
            subtitle={`Currently using ${theme} theme`}
            rightComponent={
              <Switch 
                value={theme === 'dark'} 
                onValueChange={toggleTheme}
                trackColor={{ true: colors.primary }}
              />
            }
          />
        </View>

        {/* Notifications */}
        <View style={{ backgroundColor: colors.card, borderRadius: 12, padding: 16, marginBottom: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 16 }}>Notifications</Text>
          
          <SettingItem
            icon="notifications-outline"
            title="Booking Alerts"
            subtitle="Get notified about new bookings"
            rightComponent={
              <Switch 
                value={notifications.bookingAlerts} 
                onValueChange={(value) => handleNotificationChange('bookingAlerts', value)}
                trackColor={{ true: colors.primary }}
              />
            }
          />

          <SettingItem
            icon="card-outline"
            title="Payment Updates"
            subtitle="Notifications about payments"
            rightComponent={
              <Switch 
                value={notifications.paymentUpdates} 
                onValueChange={(value) => handleNotificationChange('paymentUpdates', value)}
                trackColor={{ true: colors.primary }}
              />
            }
          />

          <SettingItem
            icon="megaphone-outline"
            title="Promotions"
            subtitle="Special offers and promotions"
            rightComponent={
              <Switch 
                value={notifications.promotions} 
                onValueChange={(value) => handleNotificationChange('promotions', value)}
                trackColor={{ true: colors.primary }}
              />
            }
          />

          <SettingItem
            icon="refresh-outline"
            title="System Updates"
            subtitle="App updates and maintenance"
            rightComponent={
              <Switch 
                value={notifications.systemUpdates} 
                onValueChange={(value) => handleNotificationChange('systemUpdates', value)}
                trackColor={{ true: colors.primary }}
              />
            }
          />
        </View>

        {/* Privacy */}
        <View style={{ backgroundColor: colors.card, borderRadius: 12, padding: 16, marginBottom: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 16 }}>Privacy</Text>
          
          <SettingItem
            icon="location-outline"
            title="Share Location"
            subtitle="Allow customers to see your location"
            rightComponent={
              <Switch 
                value={privacy.shareLocation} 
                onValueChange={(value) => handlePrivacyChange('shareLocation', value)}
                trackColor={{ true: colors.primary }}
              />
            }
          />

          <SettingItem
            icon="eye-outline"
            title="Show Online Status"
            subtitle="Let others see when you're online"
            rightComponent={
              <Switch 
                value={privacy.showOnlineStatus} 
                onValueChange={(value) => handlePrivacyChange('showOnlineStatus', value)}
                trackColor={{ true: colors.primary }}
              />
            }
          />

          <SettingItem
            icon="star-outline"
            title="Allow Ratings"
            subtitle="Customers can rate your service"
            rightComponent={
              <Switch 
                value={privacy.allowRatings} 
                onValueChange={(value) => handlePrivacyChange('allowRatings', value)}
                trackColor={{ true: colors.primary }}
              />
            }
          />
        </View>

        {/* Language */}
        <View style={{ backgroundColor: colors.card, borderRadius: 12, padding: 16, marginBottom: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 16 }}>Language</Text>
          
          <TouchableOpacity 
            style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12 }}
            onPress={() => setShowLanguageModal(true)}
          >
            <Ionicons name="language-outline" size={20} color={colors.textSecondary} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={{ fontSize: 16, color: colors.text, fontWeight: '500' }}>App Language</Text>
              <Text style={{ fontSize: 14, color: colors.textSecondary, marginTop: 2 }}>{language}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Account Actions */}
        <View style={{ backgroundColor: colors.card, borderRadius: 12, padding: 16, marginBottom: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 16 }}>Account</Text>
          
          <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12 }}>
            <Ionicons name="key-outline" size={20} color={colors.textSecondary} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={{ fontSize: 16, color: colors.text, fontWeight: '500' }}>Change Password</Text>
              <Text style={{ fontSize: 14, color: colors.textSecondary, marginTop: 2 }}>Update your password</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12 }}>
            <Ionicons name="download-outline" size={20} color={colors.textSecondary} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={{ fontSize: 16, color: colors.text, fontWeight: '500' }}>Export Data</Text>
              <Text style={{ fontSize: 14, color: colors.textSecondary, marginTop: 2 }}>Download your data</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12 }}
            onPress={() => Alert.alert('Delete Account', 'Are you sure you want to delete your account? This action cannot be undone.', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Delete', style: 'destructive' }
            ])}
          >
            <Ionicons name="trash-outline" size={20} color="#EF4444" />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={{ fontSize: 16, color: '#EF4444', fontWeight: '500' }}>Delete Account</Text>
              <Text style={{ fontSize: 14, color: colors.textSecondary, marginTop: 2 }}>Permanently delete your account</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#EF4444" />
          </TouchableOpacity>
        </View>

        {/* App Info */}
        <View style={{ backgroundColor: colors.card, borderRadius: 12, padding: 16, marginBottom: 32 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 16 }}>About</Text>
          
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 }}>
            <Text style={{ fontSize: 14, color: colors.textSecondary }}>App Version</Text>
            <Text style={{ fontSize: 14, color: colors.text, fontWeight: '500' }}>1.0.0</Text>
          </View>

          <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12 }}>
            <Ionicons name="document-text-outline" size={20} color={colors.textSecondary} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={{ fontSize: 16, color: colors.text, fontWeight: '500' }}>Terms & Conditions</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12 }}>
            <Ionicons name="shield-outline" size={20} color={colors.textSecondary} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={{ fontSize: 16, color: colors.text, fontWeight: '500' }}>Privacy Policy</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Language Selection Modal */}
      <Modal visible={showLanguageModal} animationType="slide" transparent>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' }}>
          <View style={{ backgroundColor: colors.card, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <Text style={{ fontSize: 18, fontWeight: '600', color: colors.text }}>Select Language</Text>
              <TouchableOpacity onPress={() => setShowLanguageModal(false)}>
                <Ionicons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>
            
            {languages.map((lang) => (
              <TouchableOpacity
                key={lang.code}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: 16,
                  borderBottomWidth: 1,
                  borderBottomColor: colors.border
                }}
                onPress={() => handleLanguageSelect(lang.name)}
              >
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 16, color: colors.text, fontWeight: '500' }}>{lang.name}</Text>
                  <Text style={{ fontSize: 14, color: colors.textSecondary, marginTop: 2 }}>{lang.nativeName}</Text>
                </View>
                {language === lang.name && (
                  <Ionicons name="checkmark" size={20} color={colors.primary} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>
    </View>
  );
}