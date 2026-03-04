import { Stack } from 'expo-router';
import React from 'react';
import Colors from '@/constants/colors';

export default function VideosLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: Colors.background },
        headerTitleStyle: { color: Colors.textPrimary, fontWeight: '600' as const },
        headerTintColor: Colors.primary,
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Video Kütüphanesi' }} />
    </Stack>
  );
}
