import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, TextInput, Modal, ActivityIndicator, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { getProfile, updateProfile } from '../../api/profile';
import { signOut } from '../../api/auth';
import { router } from 'expo-router';
import type { Profile } from '../../types';

const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function ProfileScreen() {
  const [p, setP] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [edit, setEdit] = useState<{ field: string; val: string } | null>(null);
  const [showBlood, setShowBlood] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getProfile()
      .then(setP)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const saveEdit = async () => {
    if (!edit) return;
    setSaving(true);
    try {
      const key = edit.field === 'firstName' ? 'first_name' : edit.field === 'lastName' ? 'last_name' : edit.field;
      const updated = await updateProfile({ [key]: edit.val } as any);
      setP(updated);
      setEdit(null);
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Failed to update');
    } finally {
      setSaving(false);
    }
  };

  const selectBlood = async (type: string) => {
    try {
      const updated = await updateProfile({ blood_type: type } as any);
      setP(updated);
      setShowBlood(false);
    } catch (e: any) {
      Alert.alert('Error', e.message);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut();
      router.replace('/(auth)/login');
    } catch { }
  };

  if (loading) return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC', justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" color="#CC2936" />
    </View>
  );

  const firstName = p?.first_name || 'Good';
  const lastName = p?.last_name || 'Samaritan';
  const bloodType = p?.blood_type || 'Not set';
  const location = p?.location || 'Not set';
  const userEmail = p?.email || 'Not set';

  const menuItems = [
    { icon: 'droplet' as const, label: 'Blood Type', val: bloodType, active: bloodType !== 'Not set', field: 'bloodType' },
    { icon: 'user' as const, label: 'First Name', val: firstName, field: 'firstName' },
    { icon: 'user' as const, label: 'Last Name', val: lastName, field: 'lastName' },
    { icon: 'mail' as const, label: 'Email', val: userEmail, field: 'email' },
    { icon: 'map-pin' as const, label: 'Location', val: location, field: 'location' },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F8FAFC' }} showsVerticalScrollIndicator={false}>
      <Image source={require('../../../assets/help.png')} style={{ width: '100%', height: 220 }} resizeMode="cover" />
      <View style={{ alignItems: 'center', marginTop: -60, paddingBottom: 16 }}>
        <View style={{ position: 'relative', marginBottom: 12 }}>
          <View style={s.av}><Text style={{ color: '#FFF', fontSize: 28, fontWeight: '700' }}>{firstName[0]}{lastName[0]}</Text></View>
          <TouchableOpacity style={s.eb} activeOpacity={0.7}><Feather name="camera" size={12} color="#FFF" /></TouchableOpacity>
        </View>
        <Text style={{ fontSize: 22, fontWeight: '700', color: '#1A3A5C', marginBottom: 6 }}>{firstName} {lastName}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: '#FFF1F0', paddingHorizontal: 14, paddingVertical: 5, borderRadius: 20 }}>
          <Feather name="droplet" size={11} color="#CC2936" /><Text style={{ color: '#CC2936', fontSize: 12, fontWeight: '600' }}>Lifesaver</Text>
        </View>
      </View>
      <View style={s.sr}>
        {['Donations', 'Lives Saved', 'Requests'].map((lbl, i) => (
          <View key={lbl} style={{ flex: 1, alignItems: 'center', gap: 4 }}>
            <Text style={{ fontSize: 20, fontWeight: '700', color: '#1A3A5C' }}>{i < 2 ? '0' : '4'}</Text>
            <Text style={{ fontSize: 11, color: '#94A3B8', fontWeight: '500' }}>{lbl}</Text>
          </View>
        ))}
      </View>
      <View style={s.ms}>
        {menuItems.map((item, i) => (
          <View key={item.field}>
            {i > 0 && <View style={{ height: 1, backgroundColor: '#F8FAFC', marginLeft: 62 }} />}
            <TouchableOpacity style={s.mi} activeOpacity={0.6} onPress={() => {
              if (item.field === 'bloodType') { setShowBlood(true); return; }
              setEdit({ field: item.field, val: item.val });
            }}>
              <View style={s.mIcon}><Feather name={item.icon} size={17} color="#1A3A5C" /></View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 13, fontWeight: '500', color: '#94A3B8', marginBottom: 2 }}>{item.label}</Text>
                <Text style={{ fontSize: 15, fontWeight: '600', color: item.active ? '#CC2936' : '#1A3A5C' }}>{item.val}</Text>
              </View>
              <Feather name="chevron-right" size={16} color="#CBD5E1" />
            </TouchableOpacity>
          </View>
        ))}
        <View style={{ height: 1, backgroundColor: '#F8FAFC', marginLeft: 62 }} />
        <View style={s.mi}>
          <View style={s.mIcon}><Feather name="bell" size={17} color="#1A3A5C" /></View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 13, fontWeight: '500', color: '#94A3B8', marginBottom: 2 }}>Notifications</Text>
            <Text style={{ fontSize: 15, fontWeight: '600', color: '#1A3A5C' }}>On</Text>
          </View>
          <View style={[s.tb, s.tba]}><View style={[s.tc, s.tca]} /></View>
        </View>
      </View>
      <TouchableOpacity style={s.lo} activeOpacity={0.7} onPress={handleLogout}>
        <Feather name="log-out" size={16} color="#CC2936" /><Text style={{ color: '#CC2936', fontSize: 15, fontWeight: '600' }}>Log Out</Text>
      </TouchableOpacity>
      <View style={{ height: 24 }} />

      <Modal visible={!!edit} transparent animationType="fade" onRequestClose={() => setEdit(null)}>
        <TouchableOpacity style={s.ol} activeOpacity={1} onPress={() => setEdit(null)}>
          <TouchableOpacity activeOpacity={1} onPress={() => {}} style={s.es}>
            <Text style={{ fontSize: 18, fontWeight: '700', color: '#1A3A5C', marginBottom: 16 }}>
              Edit {edit?.field === 'firstName' ? 'First Name' : edit?.field === 'lastName' ? 'Last Name' : edit?.field === 'email' ? 'Email' : 'Location'}
            </Text>
            <TextInput style={s.ei} value={edit?.val} onChangeText={t => setEdit(prev => prev ? { ...prev, val: t } : null)} placeholderTextColor="#94A3B8" autoFocus selectTextOnFocus />
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <TouchableOpacity style={s.cb} onPress={() => setEdit(null)} activeOpacity={0.7} disabled={saving}><Text style={{ fontSize: 15, fontWeight: '600', color: '#64748B' }}>Cancel</Text></TouchableOpacity>
              <TouchableOpacity style={s.sb} onPress={saveEdit} activeOpacity={0.85} disabled={saving}>
                <Text style={{ fontSize: 15, fontWeight: '600', color: '#FFF' }}>{saving ? 'Saving...' : 'Save'}</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>

      <Modal visible={showBlood} transparent animationType="fade" onRequestClose={() => setShowBlood(false)}>
        <TouchableOpacity style={s.ol} activeOpacity={1} onPress={() => setShowBlood(false)}>
          <TouchableOpacity activeOpacity={1} onPress={() => {}} style={s.ps}>
            <Text style={{ fontSize: 18, fontWeight: '700', color: '#1A3A5C', marginBottom: 16 }}>Select Blood Type</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20, justifyContent: 'center' }}>
              {bloodTypes.map(type => (
                <TouchableOpacity key={type} style={[s.bo, bloodType === type && s.boa]} onPress={() => selectBlood(type)} activeOpacity={0.7}>
                  <Text style={[s.bot, bloodType === type && s.bota]}>{type}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity style={s.dn} onPress={() => setShowBlood(false)} activeOpacity={0.7}>
              <Text style={{ fontSize: 15, fontWeight: '600', color: '#FFF' }}>Done</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  av: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#CC2936', justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: '#FFF', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 8, elevation: 6 },
  eb: { position: 'absolute', bottom: 0, right: -2, width: 26, height: 26, borderRadius: 13, backgroundColor: '#1A3A5C', justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#FFF' },
  sr: { flexDirection: 'row', backgroundColor: '#FFF', marginHorizontal: 20, borderRadius: 14, padding: 18, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 8, elevation: 2, marginBottom: 20 },
  ms: { marginHorizontal: 20, backgroundColor: '#FFF', borderRadius: 14, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 8, elevation: 2, marginBottom: 28 },
  mi: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 16, gap: 12 },
  mIcon: { width: 34, height: 34, borderRadius: 10, backgroundColor: '#F8FAFC', justifyContent: 'center', alignItems: 'center' },
  tb: { width: 44, height: 24, borderRadius: 12, backgroundColor: '#E2E8F0', justifyContent: 'center', paddingHorizontal: 2 },
  tba: { backgroundColor: '#CC2936' },
  tc: { width: 20, height: 20, borderRadius: 10, backgroundColor: '#FFF', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 1 },
  tca: { alignSelf: 'flex-end' },
  lo: { flexDirection: 'row', backgroundColor: '#FEE2E2', marginHorizontal: 20, paddingVertical: 14, borderRadius: 14, alignItems: 'center', justifyContent: 'center', gap: 8 },
  ol: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', paddingHorizontal: 32 },
  es: { backgroundColor: '#FFF', borderRadius: 20, padding: 24 },
  ei: { borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, padding: 14, fontSize: 16, color: '#1A3A5C', backgroundColor: '#F8FAFC', marginBottom: 20 },
  cb: { flex: 1, paddingVertical: 12, borderRadius: 12, alignItems: 'center', backgroundColor: '#F8FAFC' },
  sb: { flex: 1, paddingVertical: 12, borderRadius: 12, alignItems: 'center', backgroundColor: '#CC2936' },
  ps: { backgroundColor: '#FFF', borderRadius: 20, padding: 24 },
  bo: { width: 64, height: 64, borderRadius: 16, backgroundColor: '#F8FAFC', justifyContent: 'center', alignItems: 'center', borderWidth: 1.5, borderColor: '#E2E8F0' },
  boa: { backgroundColor: '#FFF1F0', borderColor: '#CC2936' },
  bot: { fontSize: 18, fontWeight: '700', color: '#1A3A5C' },
  bota: { color: '#CC2936' },
  dn: { paddingVertical: 12, borderRadius: 12, alignItems: 'center', backgroundColor: '#CC2936' },
});
