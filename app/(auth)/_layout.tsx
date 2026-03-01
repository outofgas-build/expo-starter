import { Stack } from 'expo-router';
import { AuthGate } from '@/components/auth-gate';

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        presentation: 'fullScreenModal',
      }}
    />
  );
}
