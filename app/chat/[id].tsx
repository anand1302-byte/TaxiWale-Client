import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useState, useEffect, useRef } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTheme } from '../../contexts/ThemeContext';
import { useChat } from '../../contexts/ChatContext';

interface Message {
  id: string;
  text: string;
  sender: 'driver' | 'customer';
  timestamp: string;
  type?: 'quote' | 'text';
  quoteAmount?: number;
}

export default function IndividualChat() {
  const { colors } = useTheme();
  const router = useRouter();
  const { id, customerName } = useLocalSearchParams();
  const { conversations, addMessage } = useChat();
  const scrollViewRef = useRef<ScrollView>(null);
  
  const [inputText, setInputText] = useState('');
  
  const conversation = conversations.find(c => c.id === id);
  const messages = conversation?.messages || [];

  const sendMessage = () => {
    if (!inputText.trim() || !id) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputText.trim(),
      sender: 'driver',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text'
    };

    addMessage(id as string, newMessage);
    setInputText('');
    
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const MessageBubble = ({ message }: { message: Message }) => (
    <View style={{ 
      alignSelf: message.sender === 'driver' ? 'flex-end' : 'flex-start',
      marginBottom: 12,
      maxWidth: '80%'
    }}>
      <View style={{
        backgroundColor: message.sender === 'driver' ? colors.primary : colors.card,
        borderRadius: 16,
        borderTopRightRadius: message.sender === 'driver' ? 4 : 16,
        borderTopLeftRadius: message.sender === 'customer' ? 4 : 16,
        padding: 12,
        borderWidth: message.type === 'quote' ? 2 : 0,
        borderColor: message.type === 'quote' ? '#10B981' : 'transparent'
      }}>
        {message.type === 'quote' && (
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
            <Ionicons name="pricetag" size={14} color={message.sender === 'driver' ? 'white' : colors.primary} />
            <Text style={{ 
              fontSize: 12, 
              fontWeight: '600',
              color: message.sender === 'driver' ? 'white' : colors.primary,
              marginLeft: 4
            }}>
              Quote Submitted
            </Text>
          </View>
        )}
        <Text style={{ 
          color: message.sender === 'driver' ? 'white' : colors.text,
          fontSize: 14,
          lineHeight: 18
        }}>
          {message.text}
        </Text>
      </View>
      <Text style={{ 
        fontSize: 11, 
        color: colors.textSecondary, 
        marginTop: 4,
        alignSelf: message.sender === 'driver' ? 'flex-end' : 'flex-start'
      }}>
        {message.timestamp}
      </Text>
    </View>
  );

  return (
    <KeyboardAvoidingView 
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={{ 
        flexDirection: 'row', 
        alignItems: 'center', 
        padding: 16, 
        backgroundColor: colors.card,
        borderBottomWidth: 1, 
        borderBottomColor: colors.border 
      }}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={{ 
          width: 32, 
          height: 32, 
          backgroundColor: colors.primary, 
          borderRadius: 16, 
          alignItems: 'center', 
          justifyContent: 'center', 
          marginLeft: 12 
        }}>
          <Ionicons name="person" size={16} color="white" />
        </View>
        <View style={{ marginLeft: 12, flex: 1 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text }}>
            {customerName || 'Customer'}
          </Text>
          <Text style={{ fontSize: 12, color: colors.textSecondary }}>Booking #{id}</Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="call" size={20} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        ref={scrollViewRef}
        style={{ flex: 1, padding: 16 }}
        showsVerticalScrollIndicator={false}
      >
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
      </ScrollView>

      <View style={{ 
        flexDirection: 'row', 
        alignItems: 'center', 
        padding: 16, 
        backgroundColor: colors.card,
        borderTopWidth: 1,
        borderTopColor: colors.border
      }}>
        <View style={{ 
          flex: 1, 
          flexDirection: 'row', 
          alignItems: 'center', 
          backgroundColor: colors.surface, 
          borderRadius: 20, 
          paddingHorizontal: 16,
          paddingVertical: 8
        }}>
          <TextInput
            style={{ flex: 1, color: colors.text, fontSize: 14 }}
            placeholder="Type a message..."
            placeholderTextColor={colors.textSecondary}
            value={inputText}
            onChangeText={setInputText}
            multiline
          />
        </View>
        <TouchableOpacity
          style={{ 
            backgroundColor: colors.primary, 
            borderRadius: 20, 
            width: 40, 
            height: 40, 
            alignItems: 'center', 
            justifyContent: 'center',
            marginLeft: 8
          }}
          onPress={sendMessage}
        >
          <Ionicons name="send" size={18} color="white" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}