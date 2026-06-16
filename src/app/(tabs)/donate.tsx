import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, ImageBackground } from 'react-native';
import { Feather } from '@expo/vector-icons';

const steps = [
  { s: '1', t: 'Registration', d: 'Quick form with your ID and basic info' },
  { s: '2', t: 'Health Screening', d: 'Check vitals, hemoglobin, and health history' },
  { s: '3', t: 'Donation', d: 'The actual blood draw takes 10–15 minutes' },
  { s: '4', t: 'Rest & Refresh', d: 'Relax with snacks and drinks for 15 minutes' },
];

const checklist = [
  { icon: 'calendar', label: 'Age 18–65 years' },
  { icon: 'weight', label: 'Weight at least 50 kg' },
  { icon: 'check-circle', label: 'Feeling healthy today' },
  { icon: 'thermometer', label: 'No fever or illness' },
  { icon: 'clock', label: '8+ hours since last donation' },
];

export default function DonateScreen() {
  const [show, setShow] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <ImageBackground source={require('../../../assets/donate.png')} style={{ width: '100%', height: 200 }} resizeMode="cover">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', justifyContent: 'flex-end', paddingBottom: 20, paddingHorizontal: 24 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center' }}>
              <Feather name="droplet" size={24} color="#CC2936" />
            </View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: '#FFF' }}>Donate Blood</Text>
          </View>
        </View>
      </ImageBackground>

      <View style={{ flex: 1, paddingTop: 20 }}>
        <View style={{ paddingHorizontal: 20 }}>
          <Text style={{ fontSize: 16, fontWeight: '700', color: '#1A3A5C', marginBottom: 12 }}>✓ Eligibility Checklist</Text>
          <View style={ss.cl}>
            {checklist.map((item, i) => (
              <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 12 }}>
                <View style={{ width: 28, height: 28, borderRadius: 8, backgroundColor: '#22C55E', justifyContent: 'center', alignItems: 'center' }}>
                  <Feather name={item.icon as any} size={14} color="#FFF" />
                </View>
                <Text style={{ fontSize: 15, color: '#1A3A5C', fontWeight: '500' }}>{item.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <TouchableOpacity style={ss.eb} activeOpacity={0.7} onPress={() => setShow(true)}>
          <Feather name="info" size={16} color="#CC2936" />
          <Text style={{ flex: 1, fontSize: 15, fontWeight: '600', color: '#CC2936' }}>What to Expect</Text>
          <Feather name="chevron-right" size={16} color="#CC2936" />
        </TouchableOpacity>

        <TouchableOpacity style={ss.fb} activeOpacity={0.85}>
          <Feather name="map-pin" size={18} color="#FFF" />
          <Text style={{ color: '#FFF', fontSize: 17, fontWeight: '700' }}>Find Donation Centers</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={show} transparent animationType="fade" onRequestClose={() => setShow(false)}>
        <TouchableOpacity style={ss.ol} activeOpacity={1} onPress={() => setShow(false)}>
          <TouchableOpacity activeOpacity={1} onPress={() => {}} style={ss.sh}>
            <View style={{ width: 36, height: 4, borderRadius: 2, backgroundColor: '#E2E8F0', alignSelf: 'center', marginBottom: 16 }} />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <Text style={{ fontSize: 20, fontWeight: '700', color: '#1A3A5C' }}>What to Expect</Text>
              <TouchableOpacity onPress={() => setShow(false)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                <Feather name="x" size={22} color="#94A3B8" />
              </TouchableOpacity>
            </View>
            <Text style={{ fontSize: 14, color: '#94A3B8', marginBottom: 24 }}>The entire process takes about 45–60 minutes</Text>
            {steps.map((st, i) => (
              <View key={i} style={{ flexDirection: 'row', gap: 14, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F8FAFC' }}>
                <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: '#FFF1F0', justifyContent: 'center', alignItems: 'center', marginTop: 2 }}>
                  <Text style={{ fontSize: 14, fontWeight: '700', color: '#CC2936' }}>{st.s}</Text>
                </View>
                <View style={{ flex: 1 }}><Text style={{ fontSize: 15, fontWeight: '600', color: '#1A3A5C', marginBottom: 2 }}>{st.t}</Text><Text style={{ fontSize: 13, color: '#94A3B8', lineHeight: 18 }}>{st.d}</Text></View>
              </View>
            ))}
            <TouchableOpacity style={ss.gb} activeOpacity={0.85} onPress={() => setShow(false)}>
              <Text style={{ color: '#FFF', fontSize: 16, fontWeight: '700' }}>Got It</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const ss = StyleSheet.create({
  cl: { backgroundColor: '#FFF', borderRadius: 14, padding: 4, borderWidth: 1, borderColor: '#F1F5F9' },
  eb: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', marginHorizontal: 20, marginTop: 16, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 12, borderWidth: 1, borderColor: '#F1F5F9', gap: 8 },
  fb: { flexDirection: 'row', backgroundColor: '#CC2936', marginHorizontal: 20, marginTop: 'auto', marginBottom: 20, paddingVertical: 16, borderRadius: 14, alignItems: 'center', justifyContent: 'center', gap: 8, shadowColor: '#CC2936', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 10, elevation: 5 },
  ol: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  sh: { backgroundColor: '#FFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: 24, paddingBottom: 40, paddingTop: 12 },
  gb: { backgroundColor: '#CC2936', marginTop: 24, paddingVertical: 16, borderRadius: 14, alignItems: 'center' },
});
