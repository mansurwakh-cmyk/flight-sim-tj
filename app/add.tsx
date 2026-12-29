import { useState } from 'react';
import { Alert, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { addGoal, getLang } from '../src/db';
import { key } from '../src/logic';
import { Lang, strings, useTheme } from '../src/ui';
export default function Add() {
  const c = useTheme(), t = strings[(getLang() ?? 'en') as Lang];
  const [title, setTitle] = useState(''), [time, setTime] = useState('20:00'), [dur, setDur] = useState('30'), [days, setDays] = useState('0123456');
  const field = (label: string, value: string, set: (v: string) => void) => <View style={{ gap: 8 }}><Text style={{ color: c.sub }}>{label}</Text>
    <TextInput accessibilityLabel={label} value={value} onChangeText={set} style={{ padding: 16, borderRadius: 16, backgroundColor: c.card, color: c.text, fontSize: 16 }} /></View>;
  const save = () => {
    const duration = Number(dur);
    if (!title.trim() || !days || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time) || !Number.isInteger(duration) || duration < 1 || duration > 3650) return Alert.alert(t.invalid);
    addGoal({ title: title.trim(), time, days, duration, start: key(new Date()) }); router.back();
  };
  return <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }}><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 24, gap: 16 }}>
    <Text style={{ fontSize: 28, fontWeight: '800', color: c.text }}>{t.add}</Text>
    {field(t.title, title, setTitle)}{field(t.time, time, setTime)}{field(t.duration, dur, setDur)}
    <View style={{ flexDirection: 'row', gap: 6 }}>{t.week.split(' ').map((n, i) => { const on = days.includes(String(i));
      return <Pressable key={n} accessibilityRole="button" accessibilityState={{ selected: on }} onPress={() => setDays(on ? days.replace(String(i), '') : days + i)}
        style={{ flex: 1, height: 44, justifyContent: 'center', borderRadius: 12, backgroundColor: on ? c.primary : c.card }}><Text style={{ textAlign: 'center', color: on ? '#fff' : c.text }}>{n}</Text></Pressable>; })}</View>
    <Pressable accessibilityRole="button" onPress={save} style={{ padding: 16, borderRadius: 16, backgroundColor: c.primary }}><Text style={{ textAlign: 'center', color: '#fff', fontWeight: '600' }}>{t.save}</Text></Pressable>
    <Pressable accessibilityRole="button" onPress={() => router.back()} style={{ padding: 12 }}><Text style={{ textAlign: 'center', color: c.sub }}>{t.cancel}</Text></Pressable>
  </ScrollView></SafeAreaView>;
}
