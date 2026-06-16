import { useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { supabase } from '../../../lib/supabase';

export default function AuthCallbackScreen() {
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) router.replace('/(tabs)');
      else router.replace('/(auth)/login');
    });
  }, []);

  return (
    <View style={styles.c}>
      <ActivityIndicator size="large" color="#CC2936" />
      <Text style={{ fontSize: 15, color: '#64748B', marginTop: 16 }}>Completing sign in...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  c: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFF' },
});
