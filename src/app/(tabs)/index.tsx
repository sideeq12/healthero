import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Modal, Dimensions, ActivityIndicator } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { getBloodRequests } from '../../api/requests';
import { getProfile } from '../../api/profile';
import type { BloodRequest, Profile } from '../../types';

const { height } = Dimensions.get('window');
const uc: Record<string, string> = { Critical: '#DC2626', Urgent: '#EA580C', Moderate: '#CA8A04' };

export default function HomeScreen() {
  const [requests, setRequests] = useState<BloodRequest[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [sel, setSel] = useState<BloodRequest | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getBloodRequests(), getProfile().catch(() => null)])
      .then(([reqs, prof]) => { setRequests(reqs); setProfile(prof); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC', justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" color="#CC2936" />
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={s.h}>
          <View><Text style={{ fontSize: 15, color: '#94A3B8' }}>Hello,</Text><Text style={{ fontSize: 24, fontWeight: '700', color: '#1A3A5C', marginTop: 2 }}>{profile?.first_name || 'Good Samaritan'}</Text></View>
          <TouchableOpacity style={s.nb} activeOpacity={0.7}><Feather name="bell" size={20} color="#1A3A5C" /><View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#CC2936', position: 'absolute', top: 8, right: 8, borderWidth: 1.5, borderColor: '#FFF' }} /></TouchableOpacity>
        </View>
        <Image source={require('../../../assets/donation.png')} style={{ width: '100%', height: 180 }} resizeMode="cover" />
        <View style={{ flexDirection: 'row', paddingHorizontal: 16, marginTop: -24, gap: 10 }}>
          {[{ icon: 'heart', label: 'Lives Saved' }, { icon: 'droplet', label: 'My Donations' }, { icon: 'activity', label: 'Requests' }].map((st, i) => (
            <View key={i} style={s.sc}><Feather name={st.icon as any} size={20} color="#CC2936" /><Text style={s.sn}>0</Text><Text style={s.sl}>{st.label}</Text></View>
          ))}
        </View>
        {requests.length > 0 && (
          <View style={s.uc}>
            <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
              <Feather name="alert-triangle" size={22} color="#FFF" />
              <View style={{ flex: 1 }}><Text style={s.ut}>Urgent Need</Text><Text style={s.us}>Type {requests[0].blood_group} needed at {requests[0].hospital}</Text></View>
            </View>
          </View>
        )}
        <View style={{ paddingTop: 24, paddingBottom: 8 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, marginBottom: 16 }}>
            <Text style={{ fontSize: 18, fontWeight: '700', color: '#1A3A5C' }}>Nearby Requests</Text>
          </View>
          {requests.length === 0 ? (
            <View style={{ alignItems: 'center', paddingVertical: 40 }}>
              <Feather name="inbox" size={48} color="#CBD5E1" />
              <Text style={{ fontSize: 15, color: '#94A3B8', marginTop: 12 }}>No active requests right now</Text>
            </View>
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}>
              {requests.map(r => (
                <TouchableOpacity key={r.id} style={s.rc} activeOpacity={0.8} onPress={() => setSel(r)}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                    <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: uc[r.urgency] }} />
                    <Text style={{ fontSize: 18, fontWeight: '800', color: '#1A3A5C' }}>{r.blood_group}</Text>
                  </View>
                  <Text style={{ fontSize: 15, fontWeight: '600', color: '#1A3A5C', marginBottom: 6 }}>{r.patient_name}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 10 }}>
                    <Feather name="map-pin" size={11} color="#94A3B8" />
                    <Text style={{ fontSize: 12, color: '#94A3B8', flex: 1 }} numberOfLines={1}>{r.location}</Text>
                  </View>
                  <View style={{ flexDirection: 'row', gap: 12, marginBottom: 12 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}><Feather name="droplet" size={11} color="#CC2936" /><Text style={{ fontSize: 11, color: '#94A3B8' }}>{r.units} unit{r.units > 1 ? 's' : ''}</Text></View>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, borderTopWidth: 1, borderTopColor: '#F8FAFC' }}>
                    <Text style={{ fontSize: 12, fontWeight: '600', color: '#CC2936' }}>{r.urgency}</Text>
                    <Feather name="chevron-right" size={14} color="#CC2936" />
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </View>
        <View style={{ height: 30 }} />
      </ScrollView>

      <Modal visible={!!sel} transparent animationType="fade" onRequestClose={() => setSel(null)}>
        <TouchableOpacity style={s.ol} activeOpacity={1} onPress={() => setSel(null)}>
          <TouchableOpacity activeOpacity={1} onPress={() => {}} style={s.sh}>
            <View style={{ width: 36, height: 4, borderRadius: 2, backgroundColor: '#E2E8F0', alignSelf: 'center', marginBottom: 16 }} />
            {sel && <>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#CC2936', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 30 }}>
                  <Feather name="droplet" size={20} color="#FFF" /><Text style={{ color: '#FFF', fontSize: 15, fontWeight: '800' }}>{sel.blood_group}</Text>
                </View>
                <TouchableOpacity onPress={() => setSel(null)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}><Feather name="x" size={22} color="#94A3B8" /></TouchableOpacity>
              </View>
              <Text style={{ fontSize: 22, fontWeight: '700', color: '#1A3A5C', marginBottom: 4 }}>{sel.patient_name}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                <Feather name="map-pin" size={13} color="#94A3B8" /><Text style={{ fontSize: 14, color: '#64748B' }}>{sel.location}</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <View style={{ paddingHorizontal: 10, paddingVertical: 3, borderRadius: 6, backgroundColor: uc[sel.urgency] + '18' }}>
                  <Text style={{ fontSize: 11, fontWeight: '700', color: uc[sel.urgency] }}>{sel.urgency}</Text>
                </View>
              </View>
              <View style={s.mm}>
                <Feather name="map" size={28} color="#CC2936" />
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#1A3A5C', marginTop: 8 }}>{sel.hospital}</Text>
                <Text style={{ fontSize: 12, color: '#94A3B8', marginTop: 2, marginBottom: 16 }}>{sel.location}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', width: '100%', marginBottom: 16 }}>
                  <View style={{ width: 40, height: 3, backgroundColor: '#CBD5E1', borderRadius: 2 }} />
                  <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: '#1A3A5C', justifyContent: 'center', alignItems: 'center', marginHorizontal: 4 }}>
                    <Feather name="navigation" size={12} color="#FFF" />
                  </View>
                  <View style={{ flex: 1, height: 2, borderStyle: 'dashed', borderWidth: 1.5, borderColor: '#94A3B8', maxWidth: 60 }} />
                  <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: '#CC2936', justifyContent: 'center', alignItems: 'center', marginHorizontal: 4 }}>
                    <Feather name="map-pin" size={12} color="#FFF" />
                  </View>
                  <View style={{ width: 40, height: 3, backgroundColor: '#CBD5E1', borderRadius: 2 }} />
                </View>
                <TouchableOpacity style={{ flexDirection: 'row', backgroundColor: '#CC2936', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 10, alignItems: 'center', gap: 6 }} activeOpacity={0.85}>
                  <Feather name="navigation" size={14} color="#FFF" /><Text style={{ color: '#FFF', fontSize: 14, fontWeight: '700' }}>Get Directions</Text>
                </TouchableOpacity>
                <Text style={{ fontSize: 12, color: '#64748B', fontWeight: '500', marginTop: 6 }}>~12 min drive</Text>
              </View>
              <View style={{ gap: 8, marginBottom: 20 }}>
                {[{ icon: 'alert-circle' as const, color: '#F59E0B', label: 'Reason', val: sel.reason },
                  { icon: 'droplet' as const, color: '#CC2936', label: 'Units Required', val: `${sel.units} unit${sel.units > 1 ? 's' : ''}` }
                ].map((inf, i) => (
                  <View key={i} style={{ flexDirection: 'row', gap: 10, backgroundColor: '#F8FAFC', padding: 12, borderRadius: 12, alignItems: 'flex-start' }}>
                    <Feather name={inf.icon} size={14} color={inf.color} />
                    <View style={{ flex: 1 }}><Text style={{ fontSize: 11, color: '#94A3B8', fontWeight: '500', marginBottom: 1 }}>{inf.label}</Text><Text style={{ fontSize: 13, color: '#1A3A5C', fontWeight: '500', lineHeight: 17 }}>{inf.val}</Text></View>
                  </View>
                ))}
              </View>
              {sel.contact && <Text style={{ textAlign: 'center', color: '#94A3B8', fontSize: 13 }}>Contact: {sel.contact}</Text>}
            </>}
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  h: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingTop: 60, paddingBottom: 16, backgroundColor: '#FFF' },
  nb: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#F8FAFC', justifyContent: 'center', alignItems: 'center', position: 'relative' },
  sc: { flex: 1, backgroundColor: '#FFF', borderRadius: 14, paddingVertical: 14, alignItems: 'center', gap: 6, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.06, shadowRadius: 10, elevation: 3 },
  sn: { fontSize: 22, fontWeight: '700', color: '#1A3A5C' },
  sl: { fontSize: 11, color: '#94A3B8', fontWeight: '500' },
  uc: { backgroundColor: '#CC2936', marginHorizontal: 20, marginTop: 20, borderRadius: 16, padding: 16, shadowColor: '#CC2936', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 14, elevation: 6 },
  ut: { fontSize: 16, fontWeight: '700', color: '#FFF', marginBottom: 4 },
  us: { fontSize: 13, color: 'rgba(255,255,255,0.85)', lineHeight: 18 },
  rc: { width: 200, backgroundColor: '#FFF', borderRadius: 16, padding: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 8, elevation: 2, borderWidth: 1, borderColor: '#F1F5F9' },
  ol: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  sh: { backgroundColor: '#FFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: 24, paddingBottom: 40, paddingTop: 12, maxHeight: height * 0.9 },
  mm: { backgroundColor: '#F1F5F9', borderRadius: 16, padding: 20, alignItems: 'center', marginBottom: 20, borderWidth: 1, borderColor: '#E2E8F0' },
});
