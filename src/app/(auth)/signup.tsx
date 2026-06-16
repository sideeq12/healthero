import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Keyboard, TouchableWithoutFeedback, Alert } from 'react-native';
import { router } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { signUp, signInWithGoogle, signInWithApple } from '../../api/auth';

export default function SignupScreen() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    Keyboard.dismiss();
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      await signUp(email.trim(), password, firstName.trim(), lastName.trim());
      Alert.alert('Check your email', 'We sent you a verification link. Please verify and then sign in.');
      router.replace('/(auth)/login');
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleOAuth = async (provider: 'google' | 'apple') => {
    try {
      setLoading(true);
      if (provider === 'google') await signInWithGoogle();
      else await signInWithApple();
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.c} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView contentContainerStyle={styles.sc} keyboardShouldPersistTaps="handled" bounces={false}>
          <TouchableOpacity style={styles.bb} onPress={() => router.back()} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Feather name="arrow-left" size={22} color="#1A3A5C" />
          </TouchableOpacity>
          <View style={styles.c2}>
            <View style={styles.hs}>
              <View style={styles.lc}><Feather name="droplet" size={28} color="#FFF" /></View>
              <Text style={styles.tt}>Create Account</Text>
              <Text style={styles.sut}>Join HealthHero and start saving lives</Text>
            </View>

            {/* Social Buttons */}
            <View style={styles.socialRow}>
              <TouchableOpacity style={styles.socialBtn} activeOpacity={0.7} onPress={() => handleOAuth('google')}>
                <Feather name="at-sign" size={20} color="#1A3A5C" />
                <Text style={styles.socialText}>Google</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialBtn} activeOpacity={0.7} onPress={() => handleOAuth('apple')}>
                <Feather name="smartphone" size={20} color="#1A3A5C" />
                <Text style={styles.socialText}>Apple</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.dv}><View style={styles.dl} /><Text style={styles.dt}>or sign up with email</Text><View style={styles.dl} /></View>

            <View style={styles.fm}>
              <View style={styles.nr}>
                <View style={[styles.ig, { flex: 1 }]}>
                  <Text style={styles.lb}>First Name</Text>
                  <View style={styles.iw}><Feather name="user" size={16} color="#94A3B8" style={styles.ii} /><TextInput style={styles.in} placeholder="First" placeholderTextColor="#94A3B8" value={firstName} onChangeText={setFirstName} autoCapitalize="words" /></View>
                </View>
                <View style={[styles.ig, { flex: 1 }]}>
                  <Text style={styles.lb}>Last Name</Text>
                  <View style={styles.iw}><Feather name="user" size={16} color="#94A3B8" style={styles.ii} /><TextInput style={styles.in} placeholder="Last" placeholderTextColor="#94A3B8" value={lastName} onChangeText={setLastName} autoCapitalize="words" /></View>
                </View>
              </View>
              <View style={styles.ig}>
                <Text style={styles.lb}>Email</Text>
                <View style={styles.iw}><Feather name="mail" size={18} color="#94A3B8" style={styles.ii} /><TextInput style={styles.in} placeholder="you@example.com" placeholderTextColor="#94A3B8" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" /></View>
              </View>
              <View style={styles.ig}>
                <Text style={styles.lb}>Password</Text>
                <View style={styles.iw}><Feather name="lock" size={18} color="#94A3B8" style={styles.ii} /><TextInput style={styles.in} placeholder="Create a password (min. 6 characters)" placeholderTextColor="#94A3B8" value={password} onChangeText={setPassword} secureTextEntry /></View>
              </View>
              <TouchableOpacity style={[styles.btn, { opacity: loading ? 0.6 : 1 }]} onPress={handleSignUp} activeOpacity={0.85} disabled={loading}>
                <Text style={styles.bt}>{loading ? 'Creating account...' : 'Create Account'}</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={() => router.push('/(auth)/login')} activeOpacity={0.7}>
              <Text style={styles.swt}>Already have an account? <Text style={styles.swb}>Sign in</Text></Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  c: { flex: 1, backgroundColor: '#FFF' },
  sc: { flexGrow: 1 },
  bb: { paddingHorizontal: 24, paddingTop: 60, paddingBottom: 8 },
  c2: { flex: 1, paddingHorizontal: 28, paddingBottom: 40, justifyContent: 'center' },
  hs: { alignItems: 'center', marginBottom: 20 },
  lc: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#CC2936', justifyContent: 'center', alignItems: 'center', marginBottom: 18, shadowColor: '#CC2936', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 12, elevation: 6 },
  tt: { fontSize: 28, fontWeight: '700', color: '#1A3A5C', marginBottom: 8, textAlign: 'center' },
  sut: { fontSize: 15, color: '#64748B', textAlign: 'center', lineHeight: 22 },
  socialRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  socialBtn: { flex: 1, flexDirection: 'row', paddingVertical: 14, borderRadius: 14, alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0' },
  socialText: { fontSize: 15, fontWeight: '600', color: '#1A3A5C' },
  dv: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20 },
  dl: { flex: 1, height: 1, backgroundColor: '#E2E8F0' },
  dt: { color: '#94A3B8', fontSize: 13 },
  fm: { gap: 18, marginBottom: 24 },
  nr: { flexDirection: 'row', gap: 12 },
  ig: { gap: 8 },
  lb: { fontSize: 14, fontWeight: '600', color: '#1A3A5C', marginLeft: 4 },
  iw: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 14, backgroundColor: '#F8FAFC', paddingLeft: 14 },
  ii: { marginRight: 10 },
  in: { flex: 1, paddingVertical: 16, paddingRight: 16, fontSize: 16, color: '#1A3A5C' },
  btn: { backgroundColor: '#CC2936', paddingVertical: 17, borderRadius: 14, alignItems: 'center', marginTop: 8, shadowColor: '#CC2936', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 4 },
  bt: { color: '#FFF', fontSize: 17, fontWeight: '700', letterSpacing: 0.3 },
  swt: { color: '#64748B', fontSize: 14, textAlign: 'center' },
  swb: { color: '#CC2936', fontWeight: '600' },
});
