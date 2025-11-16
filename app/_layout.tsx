import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { Provider } from 'react-redux';
import { store } from '../store';
import Toast from 'react-native-toast-message';
import { ThemeProvider as CustomThemeProvider } from '../contexts/ThemeContext';
import { BookingProvider } from '../contexts/BookingContext';
import { ChatProvider } from '../contexts/ChatContext';
import { LanguageProvider } from '../contexts/LanguageContext';
import { UserProvider } from '../contexts/UserContext';
import { useAuthCheck } from '../hooks/useAuthCheck';

SplashScreen.preventAutoHideAsync();

function AuthChecker() {
  useAuthCheck();
  return null;
}

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <Provider store={store}>
      <AuthChecker />
      <LanguageProvider>
        <CustomThemeProvider>
          <UserProvider>
            <BookingProvider>
              <ChatProvider>
              <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
                <Stack screenOptions={{ headerShown: false }}>
                  <Stack.Screen name="index" />
                  <Stack.Screen name="auth" />
                  <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                </Stack>
                <StatusBar style="auto" />
                <Toast />
              </ThemeProvider>
              </ChatProvider>
            </BookingProvider>
          </UserProvider>
        </CustomThemeProvider>
      </LanguageProvider>
    </Provider>
  );
}
