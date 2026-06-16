import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, Dimensions, ActivityIndicator, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { getBloodRequests } from '../../api/requests';
import { commitToDonate } from '../../api/donations';
import type { BloodRequest } from '../../types';

const { height } = Dimensions.get('window');
const uc: Record<string, string> = { Critical: '#DC2626', Urgent: '#EA580C', Moderate: '#CA8A04' };
const ub: Record<string, string> = { Critical: '#FEE2E2', Urgent: '#FFF7ED', Moderate: '#FEFCE8' };
const bloodTypes = ['O-', 'A+', 'B+', 'AB+', 'O+', 'A-', 'B-', 'AB-'];

export default function RequestsScreen() {
  const [requests, setRequests] = useState<BloodRequest[]>([]);
  const [sel, setSel] = useState<BloodRequest | null>(null);
  const [filter, setFilter] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBloodRequests()
      .then(setRequests)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleCommit = async (r: BloodRequest) => {
    Alert.alert(
      'Commit to Donate',
      'By accepting, you agree to donate blood for this request. The requester\'s phone number will be revealed so you can coordinate.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'I Can Donate', style: 'default', onPress: async () => {
          try {
            const { phone } = await commitToDonate(r.id);
            Alert.alert('Phone Number', `Call the requester at:\n\n📞 ${phone}\n\nThank you for saving a life! ❤️`);
          } catch (e: any) {
            Alert.alert('Error', e.message || 'Something went wrong');
          }
        }},
      ]
    );
  };

  const filtered = filter ? requests.filter(r => r.blood_group === filter) : requests;

  if (loading) return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC', justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" color="#CC2936" />
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <View style={s.h}>
        <View><Text style={s.ht}>Blood Requests</Text><Text style={{ fontSize: 14, color: '#94A3B8', marginTop: 2 }}>{filtered.length} request{filtered.length !== 1 ? 's' : ''} near you</Text></View>
        <TouchableOpacity style={s.fi} activeOpacity={0.7} onPress={() => setFilter(null)}><Feather name="sliders" size={20} color="#1A3A5C" /></TouchableOpacity>
      </View>
      <View style={s.fb}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {bloodTypes.map(b => (
            <TouchableOpacity key={b} style={[s.chip, filter === b && s.chipA]} onPress={() => setFilter(filter === b ? null : b)} activeOpacity={0.7}>
              <Text style={[s.ct, filter === b && s.cta]}>{b}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, gap: 10, paddingBottom: 30 }}>
        {filtered.length === 0 ? (
          <View style={{ alignItems: 'center', paddingVertical: 60 }}>
            <Feather name="inbox" size={48} color="#CBD5E1" />
            <Text style={{ fontSize: 15, color: '#94A3B8', marginTop: 12 }}>No {filter ? `type ${filter}` : ''} requests right now</Text>
          </View>
        ) : filtered.map(r => (
          <TouchableOpacity key={r.id} style={s.card} activeOpacity={0.7} onPress={() => setSel(r)}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <View style={s.bb}><Text style={{ fontSize: 15, fontWeight: '800', color: '#CC2936' }}>{r.blood_group}</Text></View>
              <View style={{ flex: 1, gap: 5 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Text style={{ fontSize: 16, fontWeight: '600', color: '#1A3A5C' }}>{r.patient_name}</Text>
                  <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: uc[r.urgency] }} />
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                  <Feather name="map-pin" size={12} color="#94A3B8" />
                  <Text style={{ fontSize: 13, color: '#94A3B8', flex: 1 }} numberOfLines={1}>{r.location}</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}><Feather name="clock" size={11} color="#94A3B8" /><Text style={{ fontSize: 11, color: '#94A3B8' }}>{new Date(r.created_at).toLocaleDateString()}</Text></View>
                  <View style={{ width: 3, height: 3, borderRadius: 2, backgroundColor: '#CBD5E1', marginHorizontal: 4 }} />
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}><Feather name="droplet" size={11} color="#CC2936" /><Text style={{ fontSize: 11, color: '#94A3B8' }}>{r.units} unit{r.units > 1 ? 's' : ''}</Text></View>
                </View>
              </View>
              <View style={{ alignItems: 'flex-end', gap: 8 }}>
                <View style={{ paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, backgroundColor: ub[r.urgency] }}>
                  <Text style={{ fontSize: 10, fontWeight: '700', color: uc[r.urgency] }}>{r.urgency}</Text>
                </View>
                <Feather name="chevron-right" size={18} color="#CBD5E1" />
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Modal visible={!!sel} transparent animationType="fade" onRequestClose={() => setSel(null)}>
        <TouchableOpacity style={s.ol} activeOpacity={1} onPress={() => setSel(null)}>
          <TouchableOpacity activeOpacity={1} onPress={() => {}} style={s.sh}>
            <View style={{ width: 36, height: 4, borderRadius: 2, backgroundColor: '#E2E8F0', alignSelf: 'center', marginBottom: 20 }} />
            {sel && <>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#CC2936', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 30 }}>
                  <Feather name="droplet" size={22} color="#FFF" /><Text style={{ color: '#FFF', fontSize: 16, fontWeight: '800' }}>{sel.blood_group}</Text>
                </View>
                <TouchableOpacity onPress={() => setSel(null)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}><Feather name="x" size={22} color="#94A3B8" /></TouchableOpacity>
              </View>
              <Text style={{ fontSize: 22, fontWeight: '700', color: '#1A3A5C', marginBottom: 4 }}>{sel.patient_name}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                <Feather name="map-pin" size={12} color="#94A3B8" /><Text style={{ fontSize: 14, color: '#64748B' }}>{sel.location}</Text>
              </View>
              <View style={{ alignSelf: 'flex-start', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 16, backgroundColor: ub[sel.urgency], marginBottom: 20 }}>
                <Text style={{ fontSize: 12, fontWeight: '700', color: uc[sel.urgency] }}>{sel.urgency}</Text>
              </View>
              <View style={{ gap: 8, marginBottom: 24 }}>
                {[{ icon: 'home' as const, color: '#3B82F6', label: 'Hospital', val: sel.hospital },
                  { icon: 'alert-circle' as const, color: '#F59E0B', label: 'Reason', val: sel.reason || 'N/A' },
                  { icon: 'droplet' as const, color: '#CC2936', label: 'Units Required', val: `${sel.units} unit${sel.units > 1 ? 's' : ''}` }
                ].map((inf, i) => (
                  <View key={i} style={{ flexDirection: 'row', gap: 10, backgroundColor: '#F8FAFC', padding: 12, borderRadius: 12, alignItems: 'flex-start' }}>
                    <Feather name={inf.icon} size={14} color={inf.color} />
                    <View style={{ flex: 1 }}><Text style={{ fontSize: 11, color: '#94A3B8', fontWeight: '500', marginBottom: 1 }}>{inf.label}</Text><Text style={{ fontSize: 13, color: '#1A3A5C', fontWeight: '500', lineHeight: 17 }}>{inf.val}</Text></View>
                  </View>
                ))}
              </View>

              {/* Phone is NOT shown — only revealed after commit */}
              <TouchableOpacity style={s.dBtn} activeOpacity={0.85} onPress={() => handleCommit(sel)}>
                <Feather name="droplet" size={16} color="#FFF" />
                <Text style={{ color: '#FFF', fontSize: 16, fontWeight: '700' }}>I Can Donate — Reveal Phone</Text>
              </TouchableOpacity>
              <Text style={{ textAlign: 'center', color: '#94A3B8', fontSize: 12, marginTop: 8 }}>
                You must commit to donate before seeing the phone number
              </Text>
              <TouchableOpacity style={s.sBtn} activeOpacity={0.7}>
                <Feather name="share-2" size={16} color="#CC2936" />
                <Text style={{ color: '#CC2936', fontSize: 15, fontWeight: '600' }}>Share Request</Text>
              </TouchableOpacity>
            </>}
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  h: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingTop: 60, paddingBottom: 16, backgroundColor: '#FFF' },
  ht: { fontSize: 24, fontWeight: '700', color: '#1A3A5C' },
  fi: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#F8FAFC', justifyContent: 'center', alignItems: 'center' },
  fb: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', paddingLeft: 20, paddingRight: 12, paddingBottom: 16, gap: 10 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 8, backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0' },
  chipA: { backgroundColor: '#FFF1F0', borderColor: '#CC2936' },
  ct: { fontSize: 13, fontWeight: '600', color: '#64748B', letterSpacing: 0.3 },
  cta: { color: '#CC2936' },
  card: { backgroundColor: '#FFF', borderRadius: 16, padding: 14, borderWidth: 1, borderColor: '#F1F5F9', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.03, shadowRadius: 4, elevation: 1 },
  bb: { width: 48, height: 48, borderRadius: 14, backgroundColor: '#FFF1F0', justifyContent: 'center', alignItems: 'center' },
  ol: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  sh: { backgroundColor: '#FFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: 24, paddingBottom: 40, paddingTop: 12, maxHeight: height * 0.85 },
  dBtn: { flexDirection: 'row', backgroundColor: '#CC2936', paddingVertical: 15, borderRadius: 14, alignItems: 'center', justifyContent: 'center', gap: 8, shadowColor: '#CC2936', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 10, elevation: 5 },
  sBtn: { flexDirection: 'row', backgroundColor: '#FFF', marginTop: 10, paddingVertical: 14, borderRadius: 14, alignItems: 'center', justifyContent: 'center', gap: 8, borderWidth: 1.5, borderColor: '#FECACA' },
});
