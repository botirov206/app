import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack>
        <Stack.Screen 
          name="index" 
          options={{ 
            headerShown: false,
            title: 'Properties'
          }} 
        />
        <Stack.Screen 
          name="property/[id]" 
          options={{ 
            headerShown: false,
            title: 'Property Details',
            presentation: 'card',
            animation: 'slide_from_right'
          }} 
        />
        <Stack.Screen 
          name="profile" 
          options={{ 
            headerShown: false,
            title: 'Profile',
            presentation: 'card',
            animation: 'slide_from_right'
          }} 
        />
        <Stack.Screen 
          name="profile/my-properties" 
          options={{ 
            headerShown: false,
            title: 'My Properties',
            presentation: 'card',
            animation: 'slide_from_right'
          }} 
        />
        <Stack.Screen 
          name="profile/saved-properties" 
          options={{ 
            headerShown: false,
            title: 'Saved Properties',
            presentation: 'card',
            animation: 'slide_from_right'
          }} 
        />
        <Stack.Screen 
          name="profile/transaction-history" 
          options={{ 
            headerShown: false,
            title: 'Transaction History',
            presentation: 'card',
            animation: 'slide_from_right'
          }} 
        />
        <Stack.Screen 
          name="profile/top-up" 
          options={{ 
            headerShown: false,
            title: 'Top Up Balance',
            presentation: 'card',
            animation: 'slide_from_right'
          }} 
        />
      </Stack>
    </GestureHandlerRootView>
  );
}