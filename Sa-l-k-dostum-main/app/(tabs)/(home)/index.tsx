import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Play,
  HelpCircle,
  Activity,
  MessageCircle,
  Droplets,
  Heart,
  ChevronRight,
  Clock,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import Colors from '@/constants/colors';
import { usePatient } from '@/providers/PatientProvider';

interface DashCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  gradientColors: readonly [string, string, ...string[]];
  onPress: () => void;
  delay: number;
}

function DashCard({ title, description, icon, gradientColors, onPress, delay }: DashCardProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        delay,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View
      style={[
        styles.dashCardWrapper,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
        },
      ]}
    >
      <TouchableOpacity
        style={styles.dashCard}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          onPress();
        }}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={1}
      >
        <LinearGradient
          colors={gradientColors}
          style={styles.dashCardIconBg}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {icon}
        </LinearGradient>
        <View style={styles.dashCardContent}>
          <Text style={styles.dashCardTitle}>{title}</Text>
          <Text style={styles.dashCardDesc} numberOfLines={2}>{description}</Text>
        </View>
        <View style={styles.dashCardArrow}>
          <ChevronRight size={16} color={Colors.textMuted} />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function DashboardScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { patient, getTodayRecords, getTodayWater, isLoading } = usePatient();

  useEffect(() => {
    if (!isLoading && !patient) {
      router.replace('/register');
    }
  }, [isLoading, patient]);

  const todayRecords = getTodayRecords();
  const todayWater = getTodayWater();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Günaydın';
    if (hour < 18) return 'İyi günler';
    return 'İyi akşamlar';
  };

  const getTodayDateStr = () => {
    const days = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
    const months = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
    const d = new Date();
    return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`;
  };

  if (isLoading || !patient) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Yükleniyor...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[Colors.primaryGradientStart, Colors.primaryGradientEnd, Colors.background]}
        style={[StyleSheet.absoluteFill, { height: 300 }]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerSection}>
          <View style={styles.headerRow}>
            <View style={styles.headerLeft}>
              <Text style={styles.greeting}>{getGreeting()},</Text>
              <Text style={styles.userName}>{patient.firstName} 👋</Text>
            </View>
            <View style={styles.headerLogo}>
              <Heart size={24} color={Colors.primary} strokeWidth={1.8} />
            </View>
          </View>
          <Text style={styles.dateText}>{getTodayDateStr()}</Text>
        </View>

        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <LinearGradient
              colors={[Colors.primarySoft, '#F8F0FF']}
              style={StyleSheet.absoluteFill}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            />
            <View style={[styles.summaryIcon, { backgroundColor: Colors.primary + '20' }]}>
              <Clock size={18} color={Colors.primary} />
            </View>
            <Text style={styles.summaryValue}>{todayRecords.length}</Text>
            <Text style={styles.summaryLabel}>Bugünkü TAK</Text>
          </View>

          <View style={styles.summaryCard}>
            <LinearGradient
              colors={[Colors.accentSoft, '#EDF7FC']}
              style={StyleSheet.absoluteFill}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            />
            <View style={[styles.summaryIcon, { backgroundColor: Colors.accent + '20' }]}>
              <Droplets size={18} color={Colors.accent} />
            </View>
            <Text style={styles.summaryValue}>{todayWater} ml</Text>
            <Text style={styles.summaryLabel}>Su Tüketimi</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Hızlı Erişim</Text>

        <DashCard
          title="Video Rehberleri"
          description="Eğitici videolarla doğru kateterizasyon tekniklerini öğrenin"
          icon={<Play size={20} color={Colors.white} />}
          gradientColors={[Colors.accent, Colors.accentLight]}
          onPress={() => router.push('/(tabs)/videos')}
          delay={100}
        />

        <DashCard
          title="Sıkça Sorulan Sorular"
          description="Merak ettiğiniz soruların yanıtlarını bulun"
          icon={<HelpCircle size={20} color={Colors.white} />}
          gradientColors={[Colors.warning, '#F0D48A']}
          onPress={() => router.push('/faq')}
          delay={200}
        />

        <DashCard
          title="Günlük Takip"
          description="Kateterizasyon ve su tüketimi kayıtlarınızı takip edin"
          icon={<Activity size={20} color={Colors.white} />}
          gradientColors={[Colors.success, '#8ED4A6']}
          onPress={() => router.push('/(tabs)/tracking')}
          delay={300}
        />

        <DashCard
          title="Uzmana Sor"
          description="Sorularınızı sağlık uzmanına iletin"
          icon={<MessageCircle size={20} color={Colors.white} />}
          gradientColors={[Colors.rose, Colors.roseLight]}
          onPress={() => router.push('/ask-expert')}
          delay={400}
        />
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
    paddingHorizontal: 20,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  headerSection: {
    marginBottom: 24,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerLeft: {
    flex: 1,
  },
  headerLogo: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.surfaceGlass,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Colors.cardShadowLight,
  },
  greeting: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  userName: {
    fontSize: 26,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
  },
  dateText: {
    fontSize: 14,
    color: Colors.textMuted,
    marginTop: 4,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 28,
  },
  summaryCard: {
    flex: 1,
    borderRadius: 24,
    padding: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.borderLight,
    overflow: 'hidden',
    ...Colors.cardShadowLight,
  },
  summaryIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  summaryValue: {
    fontSize: 22,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  summaryLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500' as const,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    marginBottom: 14,
  },
  dashCardWrapper: {
    marginBottom: 12,
  },
  dashCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceGlass,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Colors.cardShadowLight,
  },
  dashCardIconBg: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  dashCardContent: {
    flex: 1,
    marginRight: 8,
  },
  dashCardTitle: {
    fontSize: 15,
    fontWeight: '600' as const,
    color: Colors.textPrimary,
    marginBottom: 3,
  },
  dashCardDesc: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 17,
  },
  dashCardArrow: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
