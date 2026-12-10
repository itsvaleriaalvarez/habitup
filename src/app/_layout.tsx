
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Stack, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';

import { ONBOARDING_KEY } from '../storage/habits';

export default function RootLayout() {
  const router = useRouter();
  const [checked, setChecked] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    async function checkOnboarding() {
      try {
        const value = await AsyncStorage.getItem(ONBOARDING_KEY);
        setCompleted(value === 'true');
      } catch (error) {
        console.error('Error al revisar el onboarding', error);
      } finally {
        setChecked(true);
      }
    }

    checkOnboarding();
  }, []);

  useEffect(() => {
    if (checked && !completed) {
      router.replace('/onboarding' as never);
    }
  }, [checked, completed, router]);

  if (!checked) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: '#FFFFFF',
        },
      }}
    />
  );
}
