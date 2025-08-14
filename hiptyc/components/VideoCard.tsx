import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';

export type VideoItem = {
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

type Props = {
  item: VideoItem;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onPress: () => void;
};

const platformIcon: Record<VideoItem['platform'], keyof typeof Ionicons.glyphMap> = {
  'TikTok': 'logo-tiktok',
  'YouTube Shorts': 'logo-youtube',
  'Instagram Reels': 'logo-instagram',
  'Facebook Reels': 'logo-facebook',
};

export function VideoCard({ item, isFavorite, onToggleFavorite, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.card} android_ripple={{ color: '#111' }}>
      <Image source={{ uri: item.thumbnail }} style={styles.thumb} />
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text numberOfLines={2} style={styles.title}>{item.title}</Text>
          <Pressable onPress={onToggleFavorite} hitSlop={12}>
            <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={22} color={isFavorite ? Colors.dark.secondary : Colors.dark.textLow} />
          </Pressable>
        </View>
        <View style={styles.metaRow}>
          <View style={styles.metaLeft}>
            <Ionicons name={platformIcon[item.platform]} size={18} color={Colors.dark.primary} />
            <Text style={styles.metaText}>{item.platform}</Text>
          </View>
          <View style={styles.metaRight}>
            <Ionicons name="flame" size={16} color={Colors.dark.secondary} />
            <Text style={[styles.metaText, { marginLeft: 4 }]}>{item.trend}</Text>
            <Ionicons name="heart" size={16} color={Colors.dark.secondary} style={{ marginLeft: 12 }} />
            <Text style={[styles.metaText, { marginLeft: 4 }]}>{item.likes}</Text>
          </View>
        </View>
        <Text numberOfLines={1} style={styles.tags}>{item.hashtags.join(' ')}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.dark.surface,
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#1E1E1E',
  },
  thumb: {
    width: '100%',
    height: 180,
    backgroundColor: '#0F0F10',
  },
  content: {
    padding: 12,
    gap: 8,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  title: {
    color: Colors.dark.text,
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 16,
    flex: 1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metaLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    color: Colors.dark.textLow,
    fontFamily: 'Poppins_400Regular',
  },
  tags: {
    color: Colors.dark.textLow,
    fontFamily: 'Poppins_400Regular',
    fontSize: 12,
  },
});