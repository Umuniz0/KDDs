import React, { useMemo } from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import { Colors } from '@/constants/Colors';
import { VideoCard, VideoItem } from '@/components/VideoCard';
import { useFavorites } from '@/hooks/useFavorites';
import { useRouter } from 'expo-router';

const dataset: VideoItem[] = require('@/assets/data/videos.json');

export default function FavoritesScreen() {
  const { favorites, toggleFavorite } = useFavorites();
  const router = useRouter();

  const items = useMemo(() => dataset.filter(v => favorites.has(v.id)), [favorites]);

  return (
    <View style={styles.container}>
      {items.length === 0 ? (
        <View style={styles.empty}><Text style={styles.emptyText}>Aún no tienes favoritos</Text></View>
      ) : (
        <FlatList
          data={items}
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
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.dark.background },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { color: Colors.dark.textLow, fontFamily: 'Poppins_400Regular' },
});