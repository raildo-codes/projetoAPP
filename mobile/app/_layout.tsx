// LAYOUT GLOBAL ONDE CENTRALIZO ALGUNS IMPORTS
import { Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
export default function RootLayout() {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: '#121214'
      }}
    >

      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: '#121212'
          }
        }}
      >
        <Stack.Screen name="index" />
      </Stack>

    </SafeAreaView>
  );
}