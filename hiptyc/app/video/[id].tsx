import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { WebView } from 'react-native-webview';
import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { useFavorites } from '@/hooks/useFavorites';

import type { VideoItem } from '@/components/VideoCard';

const dataset: VideoItem[] = require('@/assets/data/videos.json');

export default function VideoDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { favorites, toggleFavorite } = useFavorites();

  const item = useMemo(() => dataset.find(v => v.id === id), [id]);

  if (!item) {
    return (
      <View style={styles.center}><Text style={styles.info}>Video no encontrado</Text></View>
    );
  }

  const isFav = favorites.has(item.id);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={12}><Ionicons name="chevron-back" size={24} color={Colors.dark.text} /></Pressable>
        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
        <Pressable onPress={() => toggleFavorite(item.id)} hitSlop={12}>
          <Ionicons name={isFav ? 'heart' : 'heart-outline'} size={22} color={isFav ? Colors.dark.secondary : Colors.dark.textLow} />
        </Pressable>
      </View>
      <WebView source={{ uri: item.videoUrl }} style={styles.webview} />
      <View style={styles.infoBox}>
        <Text style={styles.info}>Plataforma: {item.platform}</Text>
        <Text style={styles.info}>Likes: {item.likes} · Trend: {item.trend}</Text>
        <Text style={styles.tags}>{item.hashtags.join(' ')}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.dark.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: '#1E1E1E',
    backgroundColor: Colors.dark.surface,
  },
  title: { color: Colors.dark.text, fontFamily: 'Poppins_600SemiBold', fontSize: 16, flex: 1, marginHorizontal: 8 },
  webview: { flex: 1 },
  infoBox: { padding: 12, gap: 6, backgroundColor: Colors.dark.surface, borderTopWidth: 1, borderColor: '#1E1E1E' },
  info: { color: Colors.dark.text, fontFamily: 'Poppins_400Regular' },
  tags: { color: Colors.dark.textLow, fontFamily: 'Poppins_400Regular' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.dark.background },
});