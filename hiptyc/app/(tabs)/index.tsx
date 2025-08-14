import React, { useEffect, useMemo, useState } from 'react';
import { View, FlatList, StyleSheet, ActivityIndicator, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { VideoCard } from '@/components/VideoCard';
import { FilterBar } from '@/components/FilterBar';
import { useFavorites } from '@/hooks/useFavorites';
import { useAppSettings } from '@/context/AppSettingsContext';

type VideoItem = {
  id: string;
  title: string;
  thumbnail: string;
  likes: number;
  hashtags: string[];
  platform: 'TikTok' | 'YouTube Shorts' | 'Instagram Reels' | 'Facebook Reels';
  country: string;
  language: string;
  trend: number;
  videoUrl: string;
};

const ALL = 'Todos';

export default function FeedScreen() {
  const [data, setData] = useState<VideoItem[] | null>(null);
  const [platform, setPlatform] = useState<typeof ALL | VideoItem['platform']>(ALL);
  const [country, setCountry] = useState<string | typeof ALL>(ALL);
  const [language, setLanguage] = useState<string | typeof ALL>(ALL);
  const [order, setOrder] = useState<'likes' | 'trend'>('trend');
  const { favorites, toggleFavorite } = useFavorites();
  const router = useRouter();
  const { isPremium, alertsEnabled } = useAppSettings();

  useEffect(() => {
    const dataset: VideoItem[] = require('@/assets/data/videos.json');
    setData(dataset);
  }, []);

  const filtered = useMemo(() => {
    if (!data) return [];
    let list = data;
    if (platform !== ALL) list = list.filter(v => v.platform === platform);
    if (country !== ALL) list = list.filter(v => v.country === country);
    if (language !== ALL) list = list.filter(v => v.language === language);
    list = [...list].sort((a, b) => (order === 'likes' ? b.likes - a.likes : b.trend - a.trend));
    return list;
  }, [data, platform, country, language, order]);

  const countries = useMemo(() => [ALL, ...Array.from(new Set((data ?? []).map(v => v.country)))], [data]);
  const languages = useMemo(() => [ALL, ...Array.from(new Set((data ?? []).map(v => v.language)))], [data]);

  if (!data) {
    return (
      <View style={styles.center}> 
        <ActivityIndicator color={Colors.dark.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {isPremium && alertsEnabled ? (
        <View style={styles.banner}><Text style={styles.bannerText}>Alertas activas para usuarios Premium</Text></View>
      ) : null}
      <FilterBar
        platform={platform}
        setPlatform={setPlatform}
        country={country}
        setCountry={setCountry}
        language={language}
        setLanguage={setLanguage}
        order={order}
        setOrder={setOrder}
        countries={countries}
        languages={languages}
      />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        renderItem={({ item }) => (
          <VideoCard
            item={item}
            isFavorite={favorites.has(item.id)}
            onToggleFavorite={() => toggleFavorite(item.id)}
            onPress={() => router.push({ pathname: '/video/[id]', params: { id: item.id } })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.dark.background,
  },
  banner: {
    backgroundColor: '#111922',
    borderBottomWidth: 1,
    borderColor: Colors.dark.surface,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  bannerText: {
    color: Colors.dark.primary,
    fontFamily: 'Poppins_600SemiBold',
    textAlign: 'center',
  },
});
