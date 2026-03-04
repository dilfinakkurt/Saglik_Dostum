import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Plus,
  Droplets,
  FileText,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import Colors from '@/constants/colors';
import { usePatient } from '@/providers/PatientProvider';
import { CathRecord, WaterRecord } from '@/types';

const waterAmounts = [100, 200, 250, 330, 500];

export default function TrackingScreen() {
  const { records, waterRecords, addRecord, addWater, getTodayWater } = usePatient();
  const [showCathModal, setShowCathModal] = useState(false);
  const [showWaterModal, setShowWaterModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const [cathTime, setCathTime] = useState('');
  const [cathVolume, setCathVolume] = useState('');
  const [cathNotes, setCathNotes] = useState('');

  const [waterAmount, setWaterAmount] = useState('');

  const todayWater = getTodayWater();
  const waterGoal = 2000;
  const waterProgress = Math.min(todayWater / waterGoal, 1);

  const getDateRecords = useCallback(() => {
    return records.filter(r => r.date === selectedDate);
  }, [records, selectedDate]);

  const getDateWater = useCallback(() => {
    return waterRecords.filter(r => r.date === selectedDate).reduce((sum, r) => sum + r.amount, 0);
  }, [waterRecords, selectedDate]);

  const dateRecords = getDateRecords();
  const dateWater = getDateWater();

  const navigateDate = (dir: number) => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + dir);
    setSelectedDate(d.toISOString().split('T')[0]);
    Haptics.selectionAsync();
  };

  const formatDateDisplay = (dateStr: string) => {
    const today = new Date().toISOString().split('T')[0];
    if (dateStr === today) return 'Bugün';
    const d = new Date(dateStr);
    const months = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
    return `${d.getDate()} ${months[d.getMonth()]}`;
  };

  const handleAddCath = () => {
    if (!cathTime.trim()) return;
    const record: CathRecord = {
      id: Date.now().toString(),
      date: selectedDate,
      time: cathTime.trim(),
      volume: parseInt(cathVolume) || 0,
      notes: cathNotes.trim(),
      createdAt: new Date().toISOString(),
    };
    addRecord(record);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setShowCathModal(false);
    setCathTime('');
    setCathVolume('');
    setCathNotes('');
  };

  const handleAddWater = (amount: number) => {
    const record: WaterRecord = {
      id: Date.now().toString(),
      date: selectedDate,
      amount,
      createdAt: new Date().toISOString(),
    };
    addWater(record);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleCustomWater = () => {
    const amount = parseInt(waterAmount);
    if (!amount || amount <= 0) return;
    handleAddWater(amount);
    setShowWaterModal(false);
    setWaterAmount('');
  };

  const renderCathRecord = ({ item }: { item: CathRecord }) => (
    <View style={styles.recordItem}>
      <View style={styles.recordTimeContainer}>
        <View style={styles.recordTimeDot} />
        <Text style={styles.recordTime}>{item.time}</Text>
      </View>
      <View style={styles.recordDetails}>
        {item.volume > 0 && (
          <View style={styles.recordVolumeBadge}>
            <Text style={styles.recordVolume}>{item.volume} ml</Text>
          </View>
        )}
        {item.notes ? (
          <Text style={styles.recordNotes} numberOfLines={1}>{item.notes}</Text>
        ) : null}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.dateNav}>
          <TouchableOpacity onPress={() => navigateDate(-1)} style={styles.dateArrow}>
            <ChevronLeft size={20} color={Colors.primary} />
          </TouchableOpacity>
          <Text style={styles.dateText}>{formatDateDisplay(selectedDate)}</Text>
          <TouchableOpacity onPress={() => navigateDate(1)} style={styles.dateArrow}>
            <ChevronRight size={20} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        <View style={styles.waterCard}>
          <LinearGradient
            colors={[Colors.accentSoft, '#EDF7FC']}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <View style={styles.waterHeader}>
            <View style={styles.waterIconRow}>
              <View style={styles.waterIconCircle}>
                <Droplets size={18} color={Colors.accent} />
              </View>
              <Text style={styles.waterTitle}>Su Tüketimi</Text>
            </View>
            <Text style={styles.waterAmount}>{dateWater} / {waterGoal} ml</Text>
          </View>
          <View style={styles.progressBar}>
            <LinearGradient
              colors={[Colors.accent, Colors.accentLight]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.progressFill, { width: `${waterProgress * 100}%` }]}
            />
          </View>
          <View style={styles.waterButtons}>
            {waterAmounts.map(amount => (
              <TouchableOpacity
                key={amount}
                style={styles.waterBtn}
                onPress={() => handleAddWater(amount)}
                activeOpacity={0.7}
              >
                <Text style={styles.waterBtnText}>+{amount}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={[styles.waterBtn, styles.waterBtnCustom]}
              onPress={() => setShowWaterModal(true)}
              activeOpacity={0.7}
            >
              <Text style={styles.waterBtnTextCustom}>Diğer</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.cathSection}>
          <View style={styles.cathHeader}>
            <Text style={styles.sectionTitle}>Kateterizasyon Kayıtları</Text>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                const now = new Date();
                setCathTime(`${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`);
                setShowCathModal(true);
              }}
              activeOpacity={0.7}
            >
              <LinearGradient
                colors={[Colors.primary, Colors.rose]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.addButtonGradient}
              >
                <Plus size={16} color={Colors.white} />
                <Text style={styles.addButtonText}>Ekle</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {dateRecords.length === 0 ? (
            <View style={styles.emptyState}>
              <FileText size={40} color={Colors.borderLight} />
              <Text style={styles.emptyText}>Bu tarihte kayıt bulunmuyor</Text>
              <Text style={styles.emptySubtext}>Yeni kayıt eklemek için Ekle butonuna dokunun</Text>
            </View>
          ) : (
            <FlatList
              data={dateRecords}
              renderItem={renderCathRecord}
              keyExtractor={item => item.id}
              scrollEnabled={false}
            />
          )}
        </View>
      </ScrollView>

      <Modal visible={showCathModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Yeni Kayıt</Text>
              <TouchableOpacity onPress={() => setShowCathModal(false)} style={styles.modalClose}>
                <X size={20} color={Colors.textMuted} />
              </TouchableOpacity>
            </View>

            <View style={styles.modalInputGroup}>
              <Text style={styles.modalLabel}>Saat *</Text>
              <TextInput
                style={styles.modalInput}
                value={cathTime}
                onChangeText={setCathTime}
                placeholder="ÖR: 08:30"
                placeholderTextColor={Colors.textMuted}
              />
            </View>

            <View style={styles.modalInputGroup}>
              <Text style={styles.modalLabel}>Miktar (ml)</Text>
              <TextInput
                style={styles.modalInput}
                value={cathVolume}
                onChangeText={setCathVolume}
                placeholder="ÖR: 350"
                placeholderTextColor={Colors.textMuted}
                keyboardType="numeric"
              />
            </View>

            <View style={styles.modalInputGroup}>
              <Text style={styles.modalLabel}>Notlar</Text>
              <TextInput
                style={[styles.modalInput, styles.modalTextarea]}
                value={cathNotes}
                onChangeText={setCathNotes}
                placeholder="İsteğe bağlı notlar..."
                placeholderTextColor={Colors.textMuted}
                multiline
                numberOfLines={3}
              />
            </View>

            <TouchableOpacity style={styles.modalSaveBtn} onPress={handleAddCath} activeOpacity={0.85}>
              <LinearGradient
                colors={[Colors.primary, Colors.rose]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.modalSaveGradient}
              >
                <Text style={styles.modalSaveBtnText}>Kaydet</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={showWaterModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Su Miktarı (ml)</Text>
              <TouchableOpacity onPress={() => setShowWaterModal(false)} style={styles.modalClose}>
                <X size={20} color={Colors.textMuted} />
              </TouchableOpacity>
            </View>
            <TextInput
              style={styles.modalInput}
              value={waterAmount}
              onChangeText={setWaterAmount}
              placeholder="Miktar girin (ml)"
              placeholderTextColor={Colors.textMuted}
              keyboardType="numeric"
            />
            <TouchableOpacity style={styles.modalSaveBtn} onPress={handleCustomWater} activeOpacity={0.85}>
              <LinearGradient
                colors={[Colors.accent, Colors.accentLight]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.modalSaveGradient}
              >
                <Text style={styles.modalSaveBtnText}>Ekle</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    paddingBottom: 100,
    paddingTop: 8,
  },
  dateNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    gap: 20,
  },
  dateArrow: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceGlass,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  dateText: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    minWidth: 80,
    textAlign: 'center' as const,
  },
  waterCard: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  waterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  waterIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  waterIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.accent + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  waterTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.textPrimary,
  },
  waterAmount: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.accent,
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.white,
    borderRadius: 4,
    marginBottom: 16,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  waterButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  waterBtn: {
    backgroundColor: Colors.white,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  waterBtnCustom: {
    backgroundColor: Colors.accent + '10',
    borderColor: Colors.accent + '30',
  },
  waterBtnText: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.accent,
  },
  waterBtnTextCustom: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.accent,
  },
  cathSection: {
    marginBottom: 20,
  },
  cathHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
  },
  addButton: {
    borderRadius: 14,
    overflow: 'hidden',
  },
  addButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
    gap: 6,
  },
  addButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600' as const,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: Colors.surfaceGlass,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  emptyText: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 12,
    fontWeight: '500' as const,
  },
  emptySubtext: {
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 4,
  },
  recordItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceGlass,
    borderRadius: 18,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  recordTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minWidth: 70,
  },
  recordTimeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  recordTime: {
    fontSize: 15,
    fontWeight: '600' as const,
    color: Colors.textPrimary,
  },
  recordDetails: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginLeft: 12,
  },
  recordVolumeBadge: {
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  recordVolume: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600' as const,
  },
  recordNotes: {
    flex: 1,
    fontSize: 13,
    color: Colors.textSecondary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
    paddingBottom: 40,
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.border,
    alignSelf: 'center',
    marginBottom: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
  },
  modalClose: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalInputGroup: {
    marginBottom: 16,
  },
  modalLabel: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  modalInput: {
    backgroundColor: Colors.background,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: Colors.textPrimary,
  },
  modalTextarea: {
    minHeight: 80,
    textAlignVertical: 'top' as const,
  },
  modalSaveBtn: {
    marginTop: 8,
    borderRadius: 18,
    overflow: 'hidden',
  },
  modalSaveGradient: {
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 18,
  },
  modalSaveBtnText: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.white,
  },
});
