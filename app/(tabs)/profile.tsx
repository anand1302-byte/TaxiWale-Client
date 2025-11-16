import { View, Text, TouchableOpacity, ScrollView, Alert, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'expo-router';
import { logout } from '../../store/authSlice';
import { useLogoutMutation } from '../../store/api';
import { RootState } from '../../store';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';

export default function Profile() {
  const { colors, theme, toggleTheme } = useTheme();
  const { language } = useLanguage();
  const dispatch = useDispatch();
  const router = useRouter();
  const user = useSelector((state: RootState) => state.auth.user);
  const [logoutApi] = useLogoutMutation();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: async () => {
            try {
              await logoutApi({}).unwrap();
              dispatch(logout());
              router.replace('/auth');
            } catch (error) {
              // Even if API fails, logout locally
              dispatch(logout());
              router.replace('/auth');
            }
          }
        }
      ]
    );
  };

  const profileSections = [
    {
      title: 'Account',
      items: [
        { icon: 'person-outline', title: 'Personal Information', subtitle: 'Update your details', route: '/edit-profile' },
        { icon: 'document-text-outline', title: 'Documents', subtitle: 'License, Insurance', route: '/documents' },
        { icon: 'card-outline', title: 'Payment Methods', subtitle: 'Manage payments', route: null },
      ]
    },
    {
      title: 'Settings',
      items: [
        { icon: 'settings-outline', title: 'App Settings', subtitle: 'Notifications, Privacy', route: '/settings' },
        { icon: 'language-outline', title: 'Language', subtitle: 'Change language', route: null },
        { icon: 'help-circle-outline', title: 'Help & Support', subtitle: 'Get assistance', route: null },
      ]
    }
  ];

  const handleItemPress = (route: string | null) => {
    if (route) {
      router.push(route);
    } else {
      Alert.alert('Coming Soon', 'This feature will be available soon!');
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Profile Header */}
      <View style={{ backgroundColor: colors.card, padding: 24, borderBottomWidth: 1, borderBottomColor: colors.border }}>
        <View style={{ alignItems: 'center' }}>
          <View style={{ width: 80, height: 80, backgroundColor: colors.primary, borderRadius: 40, alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
            <Ionicons name="person" size={32} color="white" />
          </View>
          <Text style={{ fontSize: 20, fontWeight: '600', color: colors.text }}>Driver</Text>
          <Text style={{ color: colors.textSecondary }}>{user?.phone}</Text>
          <Text style={{ color: colors.textSecondary, fontSize: 12 }}>Language: {language}</Text>
        </View>
      </View>

      {/* Profile Completion */}
      <View style={{ backgroundColor: colors.card, marginHorizontal: 16, marginTop: 16, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.border }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <Text style={{ fontWeight: '600', color: colors.text }}>Profile Completion</Text>
          <Text style={{ color: colors.primary, fontWeight: '600' }}>60%</Text>
        </View>
        <View style={{ backgroundColor: colors.border, height: 8, borderRadius: 4 }}>
          <View style={{ backgroundColor: colors.primary, height: 8, borderRadius: 4, width: '60%' }} />
        </View>
        <Text style={{ color: colors.textSecondary, fontSize: 14, marginTop: 8 }}>Complete your profile to get more bookings</Text>
      </View>

      {/* Profile Sections */}
      {profileSections.map((section, sectionIndex) => (
        <View key={sectionIndex} style={{ backgroundColor: colors.card, marginHorizontal: 16, marginTop: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.border }}>
          <Text style={{ fontWeight: '600', color: colors.text, padding: 16, paddingBottom: 8 }}>{section.title}</Text>
          {section.items.map((item, itemIndex) => (
            <TouchableOpacity
              key={itemIndex}
              style={{ flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: itemIndex < section.items.length - 1 ? 1 : 0, borderBottomColor: colors.surface }}
              onPress={() => handleItemPress(item.route)}
            >
              <Ionicons name={item.icon as any} size={24} color={colors.textSecondary} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={{ color: colors.text, fontWeight: '500' }}>{item.title}</Text>
                <Text style={{ color: colors.textSecondary, fontSize: 14 }}>{item.subtitle}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          ))}
        </View>
      ))}

      {/* Theme Toggle */}
      <View style={{ backgroundColor: colors.card, marginHorizontal: 16, marginTop: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.border }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name={theme === 'dark' ? 'moon' : 'sunny'} size={24} color={colors.textSecondary} />
            <View style={{ marginLeft: 12 }}>
              <Text style={{ color: colors.text, fontWeight: '500' }}>Dark Theme</Text>
              <Text style={{ color: colors.textSecondary, fontSize: 14 }}>Switch to {theme === 'dark' ? 'light' : 'dark'} mode</Text>
            </View>
          </View>
          <Switch value={theme === 'dark'} onValueChange={toggleTheme} trackColor={{ true: colors.primary }} />
        </View>
      </View>

      {/* Logout Button */}
      <TouchableOpacity
        style={{ backgroundColor: colors.card, marginHorizontal: 16, marginTop: 16, marginBottom: 32, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.border }}
        onPress={handleLogout}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="log-out-outline" size={24} color="#EF4444" />
          <Text style={{ color: '#EF4444', fontWeight: '600', marginLeft: 8 }}>Logout</Text>
        </View>
      </TouchableOpacity>
    </ScrollView>
  );
}