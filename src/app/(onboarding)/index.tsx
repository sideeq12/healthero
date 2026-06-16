import { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions, TouchableOpacity, StatusBar, ImageBackground } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const slides = [
  { id: '1', image: require('../../../assets/donation.png'), title: 'One donation can\nsave three lives.', subtitle: 'Your blood type is needed right now.\nJoin heroes saving lives everyday.' },
  { id: '2', image: require('../../../assets/donate.png'), title: 'Find a center\nnear you.', subtitle: 'Locate nearby blood banks with\nreal-time availability and wait times.' },
  { id: '3', image: require('../../../assets/help.png'), title: 'Be the reason\nsomeone lives.', subtitle: 'Get alerted when your blood type\nis urgently needed in your area.' },
];

export default function OnboardingScreen() {
  const [i, setI] = useState(0);
  const ref = useRef<FlatList>(null);
  const timer = useRef<ReturnType<typeof setInterval>>(null);

  const stop = () => { if (timer.current) { clearInterval(timer.current); timer.current = null; } };

  useEffect(() => {
    stop();
    timer.current = setInterval(() => setI(p => { const n = p + 1; if (n >= slides.length) { stop(); return p; } ref.current?.scrollToIndex({ index: n, animated: true }); return n; }), 4000);
    return stop;
  }, []);

  return (
    <View style={styles.c}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <FlatList
        ref={ref}
        data={slides}
        renderItem={({ item }) => (
          <ImageBackground source={item.image} style={styles.slide} resizeMode="cover">
            <LinearGradient colors={['transparent', 'rgba(0,0,0,0.4)']} locations={[0.7, 1]} style={styles.g}>
              <View style={styles.tc}>
                <Text style={styles.t}>{item.title}</Text>
                <Text style={styles.st}>{item.subtitle}</Text>
              </View>
            </LinearGradient>
          </ImageBackground>
        )}
        keyExtractor={s => s.id}
        horizontal pagingEnabled showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={e => { setI(Math.round(e.nativeEvent.contentOffset.x / width)); stop(); timer.current = setInterval(() => setI(p => { const nxt = p + 1; if (nxt >= slides.length) { stop(); return p; } ref.current?.scrollToIndex({ index: nxt, animated: true }); return nxt; }), 4000); }}
        scrollEventThrottle={16} bounces={false}
      />
      <View style={styles.dc}>
        {slides.map((_, idx) => <View key={idx} style={[styles.d, i === idx && styles.ad]} />)}
      </View>
      <View style={styles.f}>
        <TouchableOpacity onPress={() => router.push('/(auth)/signup')} activeOpacity={0.6} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Text style={styles.sk}>Skip</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => { stop(); if (i < slides.length - 1) { ref.current?.scrollToIndex({ index: i + 1, animated: true }); setI(i + 1); setTimeout(() => { stop(); timer.current = setInterval(() => setI(p => { const nxt = p + 1; if (nxt >= slides.length) { stop(); return p; } ref.current?.scrollToIndex({ index: nxt, animated: true }); return nxt; }), 4000); }, 300); } else router.push('/(auth)/signup'); }} activeOpacity={0.6} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} style={styles.nb}>
          <Text style={styles.nbt}>{i === slides.length - 1 ? 'Get Started' : 'Next'}</Text>
          <Feather name="arrow-right" size={18} color="#E53935" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  c: { flex: 1, backgroundColor: '#000' },
  slide: { width, height: '100%' },
  g: { flex: 1, justifyContent: 'flex-end', paddingBottom: 140, paddingHorizontal: 32 },
  tc: { gap: 12 },
  t: { fontSize: 34, fontWeight: '800', color: '#FFF', lineHeight: 42, letterSpacing: -0.5 },
  st: { fontSize: 16, color: 'rgba(255,255,255,0.85)', lineHeight: 24 },
  dc: { position: 'absolute', bottom: 110, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', gap: 6 },
  d: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.35)' },
  ad: { width: 28, backgroundColor: '#FFF' },
  f: { position: 'absolute', bottom: 50, left: 0, right: 0, paddingHorizontal: 32, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sk: { color: 'rgba(255,255,255,0.5)', fontSize: 15, fontWeight: '500' },
  nb: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  nbt: { color: '#E53935', fontSize: 16, fontWeight: '700', letterSpacing: 0.5 },
});
