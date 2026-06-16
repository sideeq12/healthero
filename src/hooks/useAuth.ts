import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import { onAuthChange, getCurrentUser } from '../api/auth';

export function useAuth() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCurrentUser().then(({ data }) => {
      setUser(data.user);
      setLoading(false);
    });

    const sub = onAuthChange((u) => {
      setUser(u);
      setLoading(false);
      if (u) router.replace('/(tabs)');
    });

    return () => sub.data?.subscription.unsubscribe();
  }, []);

  return { user, loading };
}
