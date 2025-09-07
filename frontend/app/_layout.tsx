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
      </Stack>
    </GestureHandlerRootView>
  );
}