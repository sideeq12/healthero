import { useState } from 'react';
import { Tabs } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, Modal, TextInput, ScrollView, Keyboard, KeyboardAvoidingView, Platform, View, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { createBloodRequest } from '../../api/requests';
import { getProfile } from '../../api/profile';

const icons: Record<string, keyof typeof Feather.glyphMap> = { index: 'home', donate: 'droplet', requests: 'heart', profile: 'user' };
const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function TabLayout() {
  const [show, setShow] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [f, setF] = useState({ name: '', blood: '', location: '', hospital: '', reason: '', urgency: '', phone: '' });
  const reset = () => setF({ name: '', blood: '', location: '', hospital: '', reason: '', urgency: '', phone: '' });

  const handleSubmit = async () => {
    Keyboard.dismiss();
    if (!f.name || !f.blood || !f.hospital || !f.urgency) {
      Alert.alert('Error', 'Please fill in all required fields (Name, Blood Type, Hospital, Urgency)');
      return;
    }
    setSubmitting(true);
    try {
      const profile = await getProfile();
      await createBloodRequest({
        patient_name: f.name,
        blood_group: f.blood,
        hospital: f.hospital,
        location: f.location || f.hospital,
        reason: f.reason,
        urgency: f.urgency,
        units: 1,

        contact: f.phone || profile.email,
      });
      Alert.alert('Success', 'Blood request posted!');
      reset();
      setShow(false);
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Failed to post request');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Tabs screenOptions={({ route }) => ({
        headerShown: false, tabBarActiveTintColor: '#CC2936', tabBarInactiveTintColor: '#94A3B8',
        tabBarStyle: { backgroundColor: '#FFF', borderTopWidth: 1, borderTopColor: '#F1F5F9', paddingBottom: 24, paddingTop: 8, height: 76, elevation: 0, shadowOpacity: 0 },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600', marginTop: 2 },
        tabBarIcon: ({ color, size }) => { const n = icons[route.name]; return n ? <Feather name={n} size={size} color={color} /> : null; },
      })}>
        <Tabs.Screen name="index" options={{ title: 'Home' }} />
        <Tabs.Screen name="donate" options={{ title: 'Donate' }} />
        <Tabs.Screen name="requests" options={{ title: 'Requests' }} />
        <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
        <Tabs.Screen name="request-detail" options={{ title: 'Details', href: null }} />
      </Tabs>

      <TouchableOpacity style={ss.fab} activeOpacity={0.85} onPress={() => setShow(true)}>
        <Feather name="plus" size={24} color="#FFF" />
      </TouchableOpacity>

      <Modal visible={show} transparent animationType="slide" onRequestClose={() => { reset(); setShow(false); }}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
          <TouchableOpacity style={ss.ol} activeOpacity={1} onPress={() => { reset(); setShow(false); }}>
            <TouchableOpacity activeOpacity={1} onPress={() => {}} style={ss.sh}>
              <View style={ss.mh} />
              <View style={ss.mhr}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <View style={ss.mbi}><Feather name="droplet" size={16} color="#FFF" /></View>
                  <Text style={ss.mt}>Request Blood</Text>
                </View>
                <TouchableOpacity onPress={() => { reset(); setShow(false); }} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                  <Feather name="x" size={22} color="#94A3B8" />
                </TouchableOpacity>
              </View>
              <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: 18, paddingBottom: 20 }}>
                <Input label="Patient Name *" val={f.name} onChange={t => setF(p => ({ ...p, name: t }))} ph="Full name" />
                <View style={{ gap: 6 }}>
                  <Text style={ss.lb2}>Blood Type *</Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingVertical: 4 }}>
                    {bloodTypes.map(b => (
                      <TouchableOpacity key={b} style={[ss.chip, f.blood === b && ss.chipA]} onPress={() => setF(p => ({ ...p, blood: b }))} activeOpacity={0.7}>
                        <Text style={[ss.ct, f.blood === b && ss.cta]}>{b}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
                <View style={{ gap: 6 }}>
                  <Text style={ss.lb2}>Urgency *</Text>
                  <View style={{ flexDirection: 'row', gap: 8 }}>
                    {['Critical', 'Urgent', 'Moderate'].map(u => (
                      <TouchableOpacity key={u} style={[ss.ub, f.urgency === u && ss.uba]} onPress={() => setF(p => ({ ...p, urgency: u }))} activeOpacity={0.7}>
                        <Text style={[ss.ut, f.urgency === u && ss.uta]}>{u}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
                <Input label="Hospital *" val={f.hospital} onChange={t => setF(p => ({ ...p, hospital: t }))} ph="e.g. City General Hospital" />
                <Input label="Address" val={f.location} onChange={t => setF(p => ({ ...p, location: t }))} ph="Full address" />
                <Input label="Reason" val={f.reason} onChange={t => setF(p => ({ ...p, reason: t }))} ph="Brief description..." multiline />
                <Input label="Your Phone (for donors to reach you)" val={f.phone} onChange={t => setF(p => ({ ...p, phone: t }))} ph="+1 (555) 123-4567" keyboardType="phone-pad" />
                <TouchableOpacity style={[ss.sb, { opacity: submitting ? 0.6 : 1 }]} activeOpacity={0.85} onPress={handleSubmit} disabled={submitting}>
                  <Feather name="send" size={16} color="#FFF" /><Text style={ss.sbt}>{submitting ? 'Posting...' : 'Post Request'}</Text>
                </TouchableOpacity>
              </ScrollView>
            </TouchableOpacity>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </Modal>
    </>
  );
}

function Input({ label, val, onChange, ph, multiline, keyboardType }: { label: string; val: string; onChange: (t: string) => void; ph: string; multiline?: boolean; keyboardType?: 'phone-pad' | 'default' }) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={ss.lb2}>{label}</Text>
      <TextInput style={[ss.inp, multiline && { minHeight: 72, textAlignVertical: 'top' }]} placeholder={ph} placeholderTextColor="#94A3B8" value={val} onChangeText={onChange} multiline={multiline} numberOfLines={multiline ? 3 : 1} keyboardType={keyboardType || 'default'} />
    </View>
  );
}

const ss = StyleSheet.create({
  fab: { position: 'absolute', bottom: 88, right: 20, width: 56, height: 56, borderRadius: 28, backgroundColor: '#CC2936', justifyContent: 'center', alignItems: 'center', shadowColor: '#CC2936', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.35, shadowRadius: 12, elevation: 8, zIndex: 100 },
  ol: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  sh: { backgroundColor: '#FFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: 24, paddingBottom: 40, paddingTop: 12, maxHeight: '90%' },
  mh: { width: 36, height: 4, borderRadius: 2, backgroundColor: '#E2E8F0', alignSelf: 'center', marginBottom: 16 },
  mhr: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  mbi: { width: 32, height: 32, borderRadius: 10, backgroundColor: '#CC2936', justifyContent: 'center', alignItems: 'center' },
  mt: { fontSize: 20, fontWeight: '700', color: '#1A3A5C' },
  lb2: { fontSize: 13, fontWeight: '600', color: '#1A3A5C', marginLeft: 2 },
  inp: { borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, padding: 14, fontSize: 15, color: '#1A3A5C', backgroundColor: '#F8FAFC' },
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 10, backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0' },
  chipA: { backgroundColor: '#FFF1F0', borderColor: '#CC2936' },
  ct: { fontSize: 14, fontWeight: '600', color: '#64748B' },
  cta: { color: '#CC2936' },
  ub: { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center', backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0' },
  uba: { backgroundColor: '#FFF1F0', borderColor: '#CC2936' },
  ut: { fontSize: 13, fontWeight: '600', color: '#64748B' },
  uta: { color: '#CC2936' },
  sb: { flexDirection: 'row', backgroundColor: '#CC2936', paddingVertical: 16, borderRadius: 14, alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 8, shadowColor: '#CC2936', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 10, elevation: 5 },
  sbt: { color: '#FFF', fontSize: 16, fontWeight: '700' },
});
