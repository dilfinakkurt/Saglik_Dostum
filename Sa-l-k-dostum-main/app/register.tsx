import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Heart, User, Phone, Mail, Calendar, ChevronDown } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import Colors from '@/constants/colors';
import { usePatient } from '@/providers/PatientProvider';
import { Patient } from '@/types';

const catheterTypes = ['Hidrofilik', 'Jelli', 'Kuru', 'Kompakt', 'Diğer'];
const frequencies = ['Günde 3 kez', 'Günde 4 kez', 'Günde 5 kez', 'Günde 6 kez', 'Diğer'];

export default function RegisterScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { savePatient } = usePatient();
  const buttonScale = useRef(new Animated.Value(1)).current;

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [catheterType, setCatheterType] = useState('');
  const [frequency, setFrequency] = useState('');
  const [showCatheterPicker, setShowCatheterPicker] = useState(false);
  const [showFrequencyPicker, setShowFrequencyPicker] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!firstName.trim()) newErrors.firstName = 'Ad gereklidir';
    if (!lastName.trim()) newErrors.lastName = 'Soyad gereklidir';
    if (!phone.trim()) newErrors.phone = 'Telefon gereklidir';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = () => {
    if (!validate()) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    const patient: Patient = {
      id: Date.now().toString(),
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      birthDate: birthDate.trim(),
      phone: phone.trim(),
      email: email.trim(),
      catheterType,
      frequency,
      createdAt: new Date().toISOString(),
    };

    savePatient(patient);

    Animated.sequence([
      Animated.timing(buttonScale, { toValue: 0.95, duration: 100, useNativeDriver: true }),
      Animated.timing(buttonScale, { toValue: 1, duration: 100, useNativeDriver: true }),
    ]).start(() => {
      router.replace('/');
    });
  };

  const renderInput = (
    label: string,
    value: string,
    onChangeText: (t: string) => void,
    icon: React.ReactNode,
    options?: {
      placeholder?: string;
      keyboardType?: TextInput['props']['keyboardType'];
      error?: string;
    }
  ) => (
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={[styles.inputContainer, options?.error ? styles.inputError : null]}>
        <View style={styles.inputIcon}>{icon}</View>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={options?.placeholder ?? label}
          placeholderTextColor={Colors.textMuted}
          keyboardType={options?.keyboardType}
        />
      </View>
      {options?.error ? <Text style={styles.errorText}>{options.error}</Text> : null}
    </View>
  );

  const renderPicker = (
    label: string,
    value: string,
    items: string[],
    show: boolean,
    setShow: (v: boolean) => void,
    onSelect: (v: string) => void,
  ) => (
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TouchableOpacity
        style={styles.pickerButton}
        onPress={() => {
          Haptics.selectionAsync();
          setShow(!show);
        }}
        activeOpacity={0.7}
      >
        <Text style={[styles.pickerText, !value && styles.pickerPlaceholder]}>
          {value || `${label} seçin`}
        </Text>
        <ChevronDown size={18} color={Colors.textMuted} />
      </TouchableOpacity>
      {show && (
        <View style={styles.pickerList}>
          {items.map(item => (
            <TouchableOpacity
              key={item}
              style={[styles.pickerItem, value === item && styles.pickerItemSelected]}
              onPress={() => {
                Haptics.selectionAsync();
                onSelect(item);
                setShow(false);
              }}
            >
              <Text style={[styles.pickerItemText, value === item && styles.pickerItemTextSelected]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={[Colors.primaryGradientStart, Colors.primaryGradientEnd, Colors.background]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 30 },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <LinearGradient
              colors={[Colors.primary, Colors.rose]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.logoContainer}
            >
              <Heart size={36} color={Colors.white} strokeWidth={1.5} />
            </LinearGradient>
            <Text style={styles.title}>Sağlık Dostum</Text>
            <Text style={styles.subtitle}>Güvenli ve kişisel sağlık takibiniz</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Hasta Kaydı</Text>
            <Text style={styles.cardSubtitle}>
              Bilgilerinizi girerek kişisel takibinize başlayın
            </Text>

            <View style={styles.row}>
              <View style={styles.halfInput}>
                {renderInput('Ad', firstName, setFirstName, <User size={18} color={Colors.primary} />, {
                  error: errors.firstName,
                })}
              </View>
              <View style={styles.halfInput}>
                {renderInput('Soyad', lastName, setLastName, <User size={18} color={Colors.primary} />, {
                  error: errors.lastName,
                })}
              </View>
            </View>

            {renderInput('Doğum Tarihi', birthDate, setBirthDate, <Calendar size={18} color={Colors.primary} />, {
              placeholder: 'GG/AA/YYYY',
            })}

            {renderInput('Telefon', phone, setPhone, <Phone size={18} color={Colors.primary} />, {
              placeholder: '05XX XXX XX XX',
              keyboardType: 'phone-pad',
              error: errors.phone,
            })}

            {renderInput('E-posta', email, setEmail, <Mail size={18} color={Colors.primary} />, {
              placeholder: 'ornek@email.com',
              keyboardType: 'email-address',
            })}

            {renderPicker('Kateter Tipi', catheterType, catheterTypes, showCatheterPicker, setShowCatheterPicker, setCatheterType)}
            {renderPicker('Kullanım Sıklığı', frequency, frequencies, showFrequencyPicker, setShowFrequencyPicker, setFrequency)}

            <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
              <TouchableOpacity
                style={styles.registerButton}
                onPress={handleRegister}
                activeOpacity={0.85}
                testID="register-button"
              >
                <LinearGradient
                  colors={[Colors.primary, Colors.rose]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.registerGradient}
                >
                  <Text style={styles.registerButtonText}>Kayıt Oluştur</Text>
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 28,
  },
  logoContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    ...Colors.cardShadow,
  },
  title: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  card: {
    backgroundColor: Colors.surfaceGlass,
    borderRadius: 28,
    padding: 24,
    ...Colors.cardShadow,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfInput: {
    flex: 1,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    height: 52,
  },
  inputError: {
    borderColor: Colors.error,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: Colors.textPrimary,
  },
  errorText: {
    fontSize: 12,
    color: Colors.error,
    marginTop: 4,
    marginLeft: 4,
  },
  pickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 16,
    height: 52,
  },
  pickerText: {
    fontSize: 15,
    color: Colors.textPrimary,
  },
  pickerPlaceholder: {
    color: Colors.textMuted,
  },
  pickerList: {
    marginTop: 8,
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    overflow: 'hidden',
  },
  pickerItem: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  pickerItemSelected: {
    backgroundColor: Colors.primarySoft,
  },
  pickerItemText: {
    fontSize: 15,
    color: Colors.textPrimary,
  },
  pickerItemTextSelected: {
    color: Colors.primary,
    fontWeight: '600' as const,
  },
  registerButton: {
    marginTop: 8,
    borderRadius: 20,
    overflow: 'hidden',
  },
  registerGradient: {
    paddingVertical: 18,
    alignItems: 'center',
    borderRadius: 20,
  },
  registerButtonText: {
    fontSize: 17,
    fontWeight: '700' as const,
    color: Colors.white,
    letterSpacing: 0.3,
  },
});
