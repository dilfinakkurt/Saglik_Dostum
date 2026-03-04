import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  User,
  Phone,
  Mail,
  Calendar,
  Settings,
  Bell,
  Info,
  Edit3,
  Check,
  X,
  Heart,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import Colors from '@/constants/colors';
import { usePatient } from '@/providers/PatientProvider';

export default function ProfileScreen() {
  const { patient, savePatient } = usePatient();
  const [isEditing, setIsEditing] = useState(false);
  const [editFirst, setEditFirst] = useState('');
  const [editLast, setEditLast] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editBirth, setEditBirth] = useState('');
  const [reminders, setReminders] = useState(true);

  const startEditing = () => {
    if (!patient) return;
    setEditFirst(patient.firstName);
    setEditLast(patient.lastName);
    setEditPhone(patient.phone);
    setEditEmail(patient.email);
    setEditBirth(patient.birthDate);
    setIsEditing(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const cancelEditing = () => {
    setIsEditing(false);
  };

  const saveEditing = () => {
    if (!patient) return;
    if (!editFirst.trim() || !editLast.trim()) {
      Alert.alert('Hata', 'Ad ve soyad alanları zorunludur.');
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    savePatient({
      ...patient,
      firstName: editFirst.trim(),
      lastName: editLast.trim(),
      phone: editPhone.trim(),
      email: editEmail.trim(),
      birthDate: editBirth.trim(),
    });
    setIsEditing(false);
  };

  if (!patient) {
    return (
      <View style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Profil bilgisi bulunamadı</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerCard}>
          <LinearGradient
            colors={[Colors.primaryGradientStart, Colors.primaryGradientEnd]}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <LinearGradient
            colors={[Colors.primary, Colors.rose]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.avatarCircle}
          >
            <Text style={styles.avatarText}>
              {patient.firstName.charAt(0)}{patient.lastName.charAt(0)}
            </Text>
          </LinearGradient>
          <Text style={styles.profileName}>{patient.firstName} {patient.lastName}</Text>
          {patient.catheterType ? (
            <View style={styles.catTypeBadge}>
              <Text style={styles.catTypeText}>{patient.catheterType} Kateter</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Kişisel Bilgiler</Text>
            {!isEditing ? (
              <TouchableOpacity onPress={startEditing} style={styles.editBtn} activeOpacity={0.7}>
                <Edit3 size={16} color={Colors.primary} />
                <Text style={styles.editBtnText}>Düzenle</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.editActions}>
                <TouchableOpacity onPress={cancelEditing} style={styles.cancelBtn} activeOpacity={0.7}>
                  <X size={16} color={Colors.error} />
                </TouchableOpacity>
                <TouchableOpacity onPress={saveEditing} style={styles.saveBtn} activeOpacity={0.7}>
                  <Check size={16} color={Colors.white} />
                </TouchableOpacity>
              </View>
            )}
          </View>

          <View style={styles.infoCard}>
            {isEditing ? (
              <>
                <EditRow label="Ad" value={editFirst} onChangeText={setEditFirst} icon={<User size={16} color={Colors.primary} />} />
                <EditRow label="Soyad" value={editLast} onChangeText={setEditLast} icon={<User size={16} color={Colors.primary} />} />
                <EditRow label="Doğum Tarihi" value={editBirth} onChangeText={setEditBirth} icon={<Calendar size={16} color={Colors.primary} />} />
                <EditRow label="Telefon" value={editPhone} onChangeText={setEditPhone} icon={<Phone size={16} color={Colors.primary} />} keyboardType="phone-pad" />
                <EditRow label="E-posta" value={editEmail} onChangeText={setEditEmail} icon={<Mail size={16} color={Colors.primary} />} keyboardType="email-address" />
              </>
            ) : (
              <>
                <InfoRow icon={<User size={16} color={Colors.primary} />} label="Ad Soyad" value={`${patient.firstName} ${patient.lastName}`} />
                <InfoRow icon={<Calendar size={16} color={Colors.primary} />} label="Doğum Tarihi" value={patient.birthDate || 'Belirtilmemiş'} />
                <InfoRow icon={<Phone size={16} color={Colors.primary} />} label="Telefon" value={patient.phone || 'Belirtilmemiş'} />
                <InfoRow icon={<Mail size={16} color={Colors.primary} />} label="E-posta" value={patient.email || 'Belirtilmemiş'} />
              </>
            )}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Kateter Bilgileri</Text>
          <View style={styles.infoCard}>
            <InfoRow icon={<Heart size={16} color={Colors.rose} />} label="Kateter Tipi" value={patient.catheterType || 'Belirtilmemiş'} />
            <InfoRow icon={<Settings size={16} color={Colors.accent} />} label="Kullanım Sıklığı" value={patient.frequency || 'Belirtilmemiş'} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ayarlar</Text>
          <View style={styles.infoCard}>
            <View style={styles.settingsRow}>
              <View style={styles.settingsLeft}>
                <View style={styles.settingsIconBg}>
                  <Bell size={16} color={Colors.warning} />
                </View>
                <Text style={styles.settingsLabel}>Hatırlatma Bildirimleri</Text>
              </View>
              <Switch
                value={reminders}
                onValueChange={(v) => {
                  Haptics.selectionAsync();
                  setReminders(v);
                }}
                trackColor={{ false: Colors.borderLight, true: Colors.primaryLight }}
                thumbColor={reminders ? Colors.primary : Colors.textMuted}
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.aboutCard}>
            <Info size={16} color={Colors.textMuted} />
            <Text style={styles.aboutText}>Sağlık Dostum v1.0 - Sağlığınız için güvenilir yardımcınız</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoRowIcon}>{icon}</View>
      <View style={styles.infoRowContent}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

function EditRow({ label, value, onChangeText, icon, keyboardType }: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  icon: React.ReactNode;
  keyboardType?: TextInput['props']['keyboardType'];
}) {
  return (
    <View style={styles.editRow}>
      <View style={styles.infoRowIcon}>{icon}</View>
      <View style={styles.editRowContent}>
        <Text style={styles.editLabel}>{label}</Text>
        <TextInput
          style={styles.editInput}
          value={value}
          onChangeText={onChangeText}
          placeholder={label}
          placeholderTextColor={Colors.textMuted}
          keyboardType={keyboardType}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  headerCard: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: 'hidden',
  },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    ...Colors.cardShadow,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: Colors.white,
  },
  profileName: {
    fontSize: 22,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  catTypeBadge: {
    backgroundColor: Colors.white,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  catTypeText: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.primary,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: Colors.primarySoft,
    borderRadius: 10,
  },
  editBtnText: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.primary,
  },
  editActions: {
    flexDirection: 'row',
    gap: 8,
  },
  cancelBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.error + '15',
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoCard: {
    backgroundColor: Colors.surfaceGlass,
    borderRadius: 22,
    padding: 4,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Colors.cardShadowLight,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  infoRowIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: Colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  infoRowContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: Colors.textMuted,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 15,
    color: Colors.textPrimary,
    fontWeight: '500' as const,
  },
  editRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  editRowContent: {
    flex: 1,
  },
  editLabel: {
    fontSize: 12,
    color: Colors.textMuted,
    marginBottom: 2,
  },
  editInput: {
    fontSize: 15,
    color: Colors.textPrimary,
    fontWeight: '500' as const,
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: Colors.primary + '40',
  },
  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  settingsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingsIconBg: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: Colors.warning + '18',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsLabel: {
    fontSize: 15,
    color: Colors.textPrimary,
    fontWeight: '500' as const,
  },
  aboutCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: Colors.surfaceGlass,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  aboutText: {
    flex: 1,
    fontSize: 13,
    color: Colors.textMuted,
  },
});
