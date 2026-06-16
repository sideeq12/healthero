import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Feather } from '@expo/vector-icons';

const data = [
  { id: '1', name: 'Sarah Johnson', blood: 'O-', loc: 'General Hospital, Downtown', dist: '2.3 km away', urg: 'Critical', reason: 'Car accident - severe blood loss', by: 'Today, 8:00 PM', units: 3, contact: '+1 (555) 123-4567', hospital: 'City General Hospital', time: '15 min ago' },
  { id: '2', name: 'Michael Chen', blood: 'A+', loc: "St. Mary's Medical Center", dist: '4.1 km away', urg: 'Urgent', reason: 'Surgery - organ transplant', by: 'Tomorrow, 6:00 AM', units: 2, contact: '+1 (555) 234-5678', hospital: "St. Mary's Medical Center", time: '42 min ago' },
  { id: '3', name: 'Emily Rodriguez', blood: 'B+', loc: "Children's Hospital, East Wing", dist: '3.5 km away', urg: 'Moderate', reason: 'Leukemia patient - regular transfusion', by: 'Tomorrow, 12:00 PM', units: 1, contact: '+1 (555) 345-6789', hospital: "Children's Hospital", time: '1 hour ago' },
  { id: '4', name: 'David Okonkwo', blood: 'AB+', loc: 'University Teaching Hospital', dist: '5.8 km away', urg: 'Urgent', reason: 'Complications after childbirth', by: 'Today, 11:00 PM', units: 2, contact: '+1 (555) 456-7890', hospital: 'University Teaching Hospital', time: '2 hours ago' },
];

const uc: Record<string, string> = { Critical: '#DC2626', Urgent: '#EA580C', Moderate: '#CA8A04' };
const ub: Record<string, string> = { Critical: '#FEE2E2', Urgent: '#FFF7ED', Moderate: '#FEFCE8' };

export default function RequestDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const r = data.find(d => d.id === id);

  if (!r) return (
    <View style={s.c}>
      <TouchableOpacity style={s.bb} onPress={() => router.back()}><Feather name="arrow-left" size={22} color="#1A3A5C" /></TouchableOpacity>
      <Text style={{ textAlign: 'center', marginTop: 100, color: '#94A3B8' }}>Request not found</Text>
    </View>
  );

  const infoRows = [
    { icon: 'home' as const, color: '#3B82F6', label: 'Hospital', val: r.hospital },
    { icon: 'alert-circle' as const, color: '#F59E0B', label: 'Reason', val: r.reason },
    { icon: 'clock' as const, color: '#8B5CF6', label: 'Needed By', val: r.by },
    { icon: 'droplet' as const, color: '#CC2936', label: 'Units Required', val: `${r.units} unit${r.units > 1 ? 's' : ''}` },
  ];

  return (
    <View style={s.c}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 60 }}>
        <TouchableOpacity style={s.bb} onPress={() => router.back()} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Feather name="arrow-left" size={22} color="#1A3A5C" />
        </TouchableOpacity>
        <View style={{ alignItems: 'center', paddingTop: 20, paddingBottom: 16, gap: 12 }}>
          <View style={s.bc}><Feather name="droplet" size={32} color="#FFF" /><Text style={{ color: '#FFF', fontSize: 22, fontWeight: '800', marginTop: 2 }}>{r.blood}</Text></View>
          <View style={{ paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20, backgroundColor: ub[r.urg] }}>
            <Text style={{ fontSize: 13, fontWeight: '700', color: uc[r.urg] }}>{r.urg}</Text>
          </View>
        </View>
        <Text style={{ fontSize: 24, fontWeight: '700', color: '#1A3A5C', textAlign: 'center' }}>{r.name}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 6 }}>
          <Feather name="map-pin" size={14} color="#94A3B8" /><Text style={{ fontSize: 14, color: '#64748B' }}>{r.loc}</Text>
        </View>
        <View style={{ paddingHorizontal: 20, marginTop: 24 }}>
          <View style={s.ic}>
            {infoRows.map((inf, i) => (
              <View key={inf.label}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16 }}>
                  <View style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: '#F8FAFC', justifyContent: 'center', alignItems: 'center' }}>
                    <Feather name={inf.icon} size={16} color={inf.color} />
                  </View>
                  <View style={{ flex: 1 }}><Text style={{ fontSize: 12, color: '#94A3B8', fontWeight: '500', marginBottom: 2 }}>{inf.label}</Text><Text style={{ fontSize: 15, color: '#1A3A5C', fontWeight: '500' }}>{inf.val}</Text></View>
                </View>
                {i < 3 && <View style={{ height: 1, backgroundColor: '#F8FAFC', marginHorizontal: 16 }} />}
              </View>
            ))}
          </View>
        </View>
        <TouchableOpacity style={s.dBtn} activeOpacity={0.85}>
          <Feather name="droplet" size={18} color="#FFF" /><Text style={{ color: '#FFF', fontSize: 17, fontWeight: '700' }}>I Can Donate</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.shBtn} activeOpacity={0.7}>
          <Feather name="share-2" size={18} color="#CC2936" /><Text style={{ color: '#CC2936', fontSize: 15, fontWeight: '600' }}>Share This Request</Text>
        </TouchableOpacity>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 20 }}>
          <Feather name="phone" size={14} color="#94A3B8" /><Text style={{ fontSize: 14, color: '#64748B' }}>Contact: {r.contact}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  c: { flex: 1, backgroundColor: '#F8FAFC' },
  bb: { paddingHorizontal: 24, paddingTop: 60, paddingBottom: 8 },
  bc: { width: 96, height: 96, borderRadius: 48, backgroundColor: '#CC2936', justifyContent: 'center', alignItems: 'center', shadowColor: '#CC2936', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 12, elevation: 6 },
  ic: { backgroundColor: '#FFF', borderRadius: 16, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 8, elevation: 2, borderWidth: 1, borderColor: '#F1F5F9' },
  dBtn: { flexDirection: 'row', backgroundColor: '#CC2936', marginHorizontal: 20, marginTop: 28, paddingVertical: 16, borderRadius: 14, alignItems: 'center', justifyContent: 'center', gap: 8, shadowColor: '#CC2936', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 10, elevation: 5 },
  shBtn: { flexDirection: 'row', backgroundColor: '#FFF', marginHorizontal: 20, marginTop: 12, paddingVertical: 16, borderRadius: 14, alignItems: 'center', justifyContent: 'center', gap: 8, borderWidth: 1.5, borderColor: '#FECACA' },
});
