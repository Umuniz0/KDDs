import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Colors } from '@/constants/Colors';

const PLATFORMS = ['Todos', 'TikTok', 'YouTube Shorts', 'Instagram Reels', 'Facebook Reels'] as const;

type Props = {
  platform: typeof PLATFORMS[number] | 'Todos';
  setPlatform: (p: typeof PLATFORMS[number] | 'Todos') => void;
  country: string | 'Todos';
  setCountry: (c: string | 'Todos') => void;
  language: string | 'Todos';
  setLanguage: (l: string | 'Todos') => void;
  order: 'likes' | 'trend';
  setOrder: (o: 'likes' | 'trend') => void;
  countries: string[];
  languages: string[];
};

export function FilterBar(props: Props) {
  const { platform, setPlatform, country, setCountry, language, setLanguage, order, setOrder, countries, languages } = props;

  const cycle = (list: string[], current: string, setter: (v: string) => void) => {
    const idx = list.indexOf(current);
    const next = list[(idx + 1) % list.length];
    setter(next);
  };

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.platformRow}>
        {PLATFORMS.map(p => (
          <Chip key={p} label={p} active={platform === p} onPress={() => setPlatform(p)} />
        ))}
      </ScrollView>

      <View style={styles.row}>
        <Text style={styles.label}>País</Text>
        <Pressable onPress={() => cycle(countries, country, v => setCountry(v as any))}>
          <Text style={styles.value}>{country}</Text>
        </Pressable>
        <Text style={[styles.label, { marginLeft: 16 }]}>Idioma</Text>
        <Pressable onPress={() => cycle(languages, language, v => setLanguage(v as any))}>
          <Text style={styles.value}>{language}</Text>
        </Pressable>
      </View>

      <View style={styles.segment}>
        <SegmentButton label="Tendencia" active={order === 'trend'} onPress={() => setOrder('trend')} />
        <SegmentButton label="Likes" active={order === 'likes'} onPress={() => setOrder('likes')} />
      </View>
    </View>
  );
}

function Chip({ label, active, onPress }: { label: string; active?: boolean; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, active ? styles.chipActive : undefined]}>
      <Text style={[styles.chipText, active ? styles.chipTextActive : undefined]}>{label}</Text>
    </Pressable>
  );
}

function SegmentButton({ label, active, onPress }: { label: string; active?: boolean; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} style={[styles.segmentBtn, active ? styles.segmentBtnActive : undefined]}>
      <Text style={[styles.segmentText, active ? styles.segmentTextActive : undefined]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: Colors.dark.surface,
    borderBottomWidth: 1,
    borderBottomColor: '#1E1E1E',
  },
  platformRow: {
    gap: 8,
    alignItems: 'center',
    paddingBottom: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  label: {
    color: Colors.dark.textLow,
    fontFamily: 'Poppins_400Regular',
    marginRight: 6,
  },
  value: {
    color: Colors.dark.text,
    fontFamily: 'Poppins_600SemiBold',
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1E1E1E',
    backgroundColor: '#0F0F10',
  },
  chipActive: {
    borderColor: Colors.dark.primary,
    backgroundColor: '#0C1A1B',
  },
  chipText: {
    color: Colors.dark.textLow,
    fontFamily: 'Poppins_400Regular',
  },
  chipTextActive: {
    color: Colors.dark.primary,
  },
  segment: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 8,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#0F0F10',
    borderWidth: 1,
    borderColor: '#1E1E1E',
    alignItems: 'center',
  },
  segmentBtnActive: {
    borderColor: Colors.dark.secondary,
    backgroundColor: '#1a0b14',
  },
  segmentText: {
    color: Colors.dark.textLow,
    fontFamily: 'Poppins_400Regular',
  },
  segmentTextActive: {
    color: Colors.dark.secondary,
    fontFamily: 'Poppins_600SemiBold',
  },
});