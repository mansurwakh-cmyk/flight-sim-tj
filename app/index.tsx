import { useCallback, useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import * as db from '../src/db';
import { isScheduled, key, streak } from '../src/logic';
import { reschedule } from '../src/notify';
import { Lang, strings, useTheme } from '../src/ui';
export default function Home() {
  const c = useTheme();
  const [lang, setL] = useState(db.getLang() as Lang | undefined);
  const [, setTick] = useState(0);
  const refresh = () => setTick(n => n + 1);
  useFocusEffect(useCallback(() => { refresh(); reschedule().catch(console.warn); }, []));
  const choose = (l: Lang) => { db.setLang(l); setL(l); };
  const langs = <View style={{ flexDirection: 'row', gap: 8 }}>{([['tg', 'Тоҷикӣ'], ['ru', 'Русский'], ['en', 'English']] as const).map(([l, n]) =>
    <Pressable key={l} accessibilityRole="button" onPress={() => choose(l)} style={{ flex: 1, padding: 14, borderRadius: 16, backgroundColor: l === lang ? c.primary : c.card }}>
      <Text style={{ textAlign: 'center', color: l === lang ? '#fff' : c.text }}>{n}</Text></Pressable>)}</View>;
  if (!lang) return <SafeAreaView style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 24, backgroundColor: c.bg }}>
    <Text style={{ fontSize: 40, fontWeight: '800', textAlign: 'center', color: c.text }}>MyLife</Text>{langs}</SafeAreaView>;
  const t = strings[lang], today = key(new Date());
  const list = db.goals().filter(g => isScheduled(g, today)).map(g => { const set = db.doneDates(g.id); return { g, done: set.has(today), s: streak(g, set, today) }; });
  const count = list.filter(x => x.done).length, pct = list.length ? Math.round(count / list.length * 100) : 0;
  return <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }}><ScrollView contentContainerStyle={{ padding: 24, gap: 16 }}>
    {langs}
    <Text style={{ fontSize: 32, fontWeight: '800', color: c.text }}>{t.today}</Text>
    <View style={{ padding: 24, borderRadius: 24, backgroundColor: c.card, gap: 12 }}>
      <Text style={{ fontSize: 40, fontWeight: '800', color: c.text }}>{pct}%</Text>
      <View style={{ height: 8, borderRadius: 4, backgroundColor: c.bg }}><View style={{ height: 8, borderRadius: 4, width: `${pct}%`, backgroundColor: c.primary }} /></View>
      <Text style={{ color: c.sub }}>{t.done}: {count}/{list.length}</Text></View>
    {!list.length && <Text style={{ color: c.sub, fontSize: 16 }}>{t.empty}</Text>}
    {list.map(({ g, done, s }) => <Pressable key={g.id} onLongPress={() => Alert.alert(g.title, undefined, [{ text: t.cancel, style: 'cancel' },
        { text: t.del, style: 'destructive', onPress: () => { db.removeGoal(g.id); refresh(); reschedule().catch(console.warn); } }])}
      style={{ padding: 16, borderRadius: 24, backgroundColor: c.card, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <View style={{ flex: 1 }}><Text style={{ fontSize: 18, fontWeight: '600', color: c.text }}>{g.title}</Text><Text style={{ color: c.sub }}>{g.time} · {t.streak}: {s}</Text></View>
      <Pressable accessibilityRole="button" onPress={() => { db.toggle(g.id, today, done); refresh(); }} style={{ padding: 12, borderRadius: 16, backgroundColor: done ? '#1F7A4D' : c.primary }}>
        <Text style={{ color: '#fff', fontWeight: '600' }}>{done ? '✓ ' + t.done : t.mark}</Text></Pressable></Pressable>)}
    <Pressable accessibilityRole="button" onPress={() => router.push('/add')} style={{ padding: 16, borderRadius: 16, backgroundColor: c.primary }}>
      <Text style={{ textAlign: 'center', color: '#fff', fontWeight: '600', fontSize: 16 }}>{t.add}</Text></Pressable>
  </ScrollView></SafeAreaView>;
}
