import { useState, useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { Redirect } from 'expo-router';
import { getCurrentUser } from '../api/auth';

export default function Index() {
  const [checked, setChecked] = useState(false);
  const [hasSession, setHasSession] = useState(false);

  useEffect(() => {
    getCurrentUser().then(({ data }) => {
      setHasSession(!!data.user);
      setChecked(true);
    });
  }, []);

  if (!checked) return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFF' }}>
      <ActivityIndicator size="large" color="#CC2936" />
    </View>
  );

  return hasSession ? <Redirect href="/(tabs)" /> : <Redirect href="/(onboarding)" />;
}
