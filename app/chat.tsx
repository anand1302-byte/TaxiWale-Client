import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '../contexts/ThemeContext';
import { useChat } from '../contexts/ChatContext';

export default function Chat() {
  const { colors } = useTheme();
  const router = useRouter();
  const { conversations } = useChat();
  
  const greetingMessage = {
    id: '1',
    text: 'Welcome to TaxiBook! 🚗\n\nWe\'re here to help you connect with customers and grow your business. Here\'s what you can do:\n\n• View and respond to booking requests\n• Chat with customers directly\n• Manage your profile and documents\n• Track your earnings\n\nIf you need any assistance, feel free to reach out to our support team. Happy driving!',
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    sender: 'app'
  };
  
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView style={{ flex: 1 }}>
        {/* App Greeting Message */}
        <View style={{ padding: 16, borderBottomWidth: 1, borderBottomColor: colors.border }}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
            <View style={{ width: 32, height: 32, backgroundColor: colors.primary, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
              <Ionicons name="car" size={16} color="white" />
            </View>
            <View style={{ flex: 1 }}>
              <View style={{ backgroundColor: colors.card, borderRadius: 16, borderTopLeftRadius: 4, padding: 12, marginBottom: 4 }}>
                <Text style={{ color: colors.text, fontSize: 14, lineHeight: 20 }}>{greetingMessage.text}</Text>
              </View>
              <Text style={{ color: colors.textSecondary, fontSize: 12, marginLeft: 8 }}>TaxiBook • {greetingMessage.time}</Text>
            </View>
          </View>
        </View>
        
        {/* Conversations List */}
        {conversations.length > 0 ? (
          conversations.map((conversation) => (
            <TouchableOpacity
              key={conversation.id}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: 16,
                borderBottomWidth: 1,
                borderBottomColor: colors.border,
                backgroundColor: colors.card
              }}
              onPress={() => router.push({
                pathname: `/chat/${conversation.id}` as any,
                params: { customerName: conversation.customerName }
              })}
            >
              <View style={{
                width: 48,
                height: 48,
                backgroundColor: colors.primary,
                borderRadius: 24,
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 12
              }}>
                <Ionicons name="person" size={20} color="white" />
              </View>
              
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text }}>
                    {conversation.customerName}
                  </Text>
                  <Text style={{ fontSize: 12, color: colors.textSecondary }}>
                    {conversation.timestamp}
                  </Text>
                </View>
                
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text
                    style={{
                      fontSize: 14,
                      color: colors.textSecondary,
                      flex: 1,
                      marginRight: 8
                    }}
                    numberOfLines={1}
                  >
                    {conversation.lastMessage}
                  </Text>
                  
                  {conversation.unreadCount > 0 && (
                    <View style={{
                      backgroundColor: colors.primary,
                      borderRadius: 10,
                      minWidth: 20,
                      height: 20,
                      alignItems: 'center',
                      justifyContent: 'center',
                      paddingHorizontal: 6
                    }}>
                      <Text style={{ color: 'white', fontSize: 12, fontWeight: '600' }}>
                        {conversation.unreadCount}
                      </Text>
                    </View>
                  )}
                </View>
              </View>
              
              <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} style={{ marginLeft: 8 }} />
            </TouchableOpacity>
          ))
        ) : (
          <View style={{ alignItems: 'center', paddingVertical: 60 }}>
            <Ionicons name="chatbubbles-outline" size={48} color={colors.textSecondary} />
            <Text style={{ color: colors.textSecondary, textAlign: 'center', marginTop: 12, fontSize: 14 }}>
              No conversations yet
            </Text>
            <Text style={{ color: colors.textSecondary, textAlign: 'center', marginTop: 4, fontSize: 12 }}>
              Submit quotes to start chatting with customers
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}