import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { Play, Clock, Tag } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { videos } from '@/mocks/videos';

export default function VideoDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const video = videos.find(v => v.id === id);

  if (!video) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ title: 'Video' }} />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Video bulunamadı</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: video.title }} />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.videoContainer}>
          <Image
            source={{ uri: video.thumbnail }}
            style={styles.videoImage}
            resizeMode="cover"
          />
          <View style={styles.playOverlay}>
            <TouchableOpacity style={styles.playBtn} activeOpacity={0.8}>
              <Play size={32} color={Colors.white} fill={Colors.white} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.title}>{video.title}</Text>

          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Clock size={14} color={Colors.textSecondary} />
              <Text style={styles.metaText}>{video.duration}</Text>
            </View>
            <View style={styles.metaItem}>
              <Tag size={14} color={Colors.textSecondary} />
              <Text style={styles.metaText}>{video.category}</Text>
            </View>
          </View>

          <View style={styles.descCard}>
            <Text style={styles.descTitle}>Açıklama</Text>
            <Text style={styles.descText}>{video.description}</Text>
          </View>

          <View style={styles.noteCard}>
            <Text style={styles.noteText}>
              Bu eğitici video, doktorunuz tarafından önerilen kateterizasyon tekniklerini
              desteklemek amacıyla hazırlanmıştır. Herhangi bir sorunuz varsa lütfen sağlık
              ekibinize danışın.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  videoContainer: {
    width: '100%',
    height: 240,
    position: 'relative' as const,
    backgroundColor: '#1A1428',
  },
  videoImage: {
    width: '100%',
    height: '100%',
  },
  playOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  playBtn: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(180, 142, 173, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 4,
  },
  infoSection: {
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 20,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  descCard: {
    backgroundColor: Colors.surfaceGlass,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    marginBottom: 16,
  },
  descTitle: {
    fontSize: 15,
    fontWeight: '600' as const,
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  descText: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  noteCard: {
    backgroundColor: Colors.primarySoft,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  noteText: {
    fontSize: 13,
    color: Colors.primaryDark,
    lineHeight: 20,
  },
});
