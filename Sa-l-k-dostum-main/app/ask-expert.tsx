import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Send, Bot, UserCircle } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import Colors from '@/constants/colors';
import { usePatient } from '@/providers/PatientProvider';
import { ExpertMessage } from '@/types';

const autoReplies = [
  'Mesajınız alındı. Uzman ekibimiz en kısa sürede size dönüş yapacaktır.',
  'Sorununuz ile ilgileniyoruz. Lütfen bekleyin, size yardımcı olacağız.',
  'Teşekkür ederiz. Sağlık ekibimiz mesajınızı inceliyor.',
];

export default function AskExpertScreen() {
  const insets = useSafeAreaInsets();
  const { messages, addMessage } = usePatient();
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef<FlatList<ExpertMessage>>(null);

  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages.length]);

  const handleSend = () => {
    const text = inputText.trim();
    if (!text) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    const userMsg: ExpertMessage = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date().toISOString(),
    };
    addMessage(userMsg);
    setInputText('');

    setTimeout(() => {
      const replyText = autoReplies[Math.floor(Math.random() * autoReplies.length)];
      const expertMsg: ExpertMessage = {
        id: (Date.now() + 1).toString(),
        text: replyText,
        sender: 'expert',
        timestamp: new Date().toISOString(),
      };
      addMessage(expertMsg);
    }, 1500);
  };

  const formatTime = (ts: string) => {
    const d = new Date(ts);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  const renderMessage = ({ item }: { item: ExpertMessage }) => {
    const isUser = item.sender === 'user';
    return (
      <View style={[styles.msgRow, isUser ? styles.msgRowUser : styles.msgRowExpert]}>
        {!isUser && (
          <View style={styles.avatarContainer}>
            <Bot size={18} color={Colors.primary} />
          </View>
        )}
        <View style={[styles.msgBubble, isUser ? styles.msgBubbleUser : styles.msgBubbleExpert]}>
          {isUser && (
            <LinearGradient
              colors={[Colors.primary, Colors.rose]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFill}
            />
          )}
          <Text style={[styles.msgText, isUser ? styles.msgTextUser : styles.msgTextExpert]}>
            {item.text}
          </Text>
          <Text style={[styles.msgTime, isUser ? styles.msgTimeUser : styles.msgTimeExpert]}>
            {formatTime(item.timestamp)}
          </Text>
        </View>
        {isUser && (
          <LinearGradient
            colors={[Colors.primary, Colors.rose]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.avatarContainerUser}
          >
            <UserCircle size={18} color={Colors.white} />
          </LinearGradient>
        )}
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
    >
      <View style={styles.infoBar}>
        <LinearGradient
          colors={[Colors.primarySoft, Colors.roseSoft]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />
        <Text style={styles.infoText}>
          Sağlık uzmanlarımız mesajınıza en kısa sürede yanıt verecektir
        </Text>
      </View>

      {messages.length === 0 ? (
        <View style={styles.emptyState}>
          <View style={styles.emptyIconCircle}>
            <Bot size={36} color={Colors.primary} />
          </View>
          <Text style={styles.emptyTitle}>Uzmana Sorun</Text>
          <Text style={styles.emptySubtext}>
            Kateterizasyon ile ilgili sorularınızı buradan sağlık uzmanına iletebilirsiniz
          </Text>
        </View>
      ) : (
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.messageList}
          showsVerticalScrollIndicator={false}
        />
      )}

      <View style={[styles.inputBar, { paddingBottom: Math.max(insets.bottom, 8) }]}>
        <TextInput
          style={styles.textInput}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Mesajınızı yazın..."
          placeholderTextColor={Colors.textMuted}
          multiline
          maxLength={500}
        />
        <TouchableOpacity
          style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
          onPress={handleSend}
          disabled={!inputText.trim()}
          activeOpacity={0.7}
        >
          {inputText.trim() ? (
            <LinearGradient
              colors={[Colors.primary, Colors.rose]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.sendButtonGradient}
            >
              <Send size={18} color={Colors.white} />
            </LinearGradient>
          ) : (
            <Send size={18} color={Colors.textMuted} />
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  infoBar: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
    overflow: 'hidden',
  },
  infoText: {
    fontSize: 12,
    color: Colors.primary,
    textAlign: 'center' as const,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyIconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center' as const,
    lineHeight: 20,
  },
  messageList: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  msgRow: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'flex-end',
  },
  msgRowUser: {
    justifyContent: 'flex-end',
  },
  msgRowExpert: {
    justifyContent: 'flex-start',
  },
  avatarContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  avatarContainerUser: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  msgBubble: {
    maxWidth: '70%',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    overflow: 'hidden',
  },
  msgBubbleUser: {
    borderBottomRightRadius: 6,
  },
  msgBubbleExpert: {
    backgroundColor: Colors.white,
    borderBottomLeftRadius: 6,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  msgText: {
    fontSize: 15,
    lineHeight: 21,
  },
  msgTextUser: {
    color: Colors.white,
  },
  msgTextExpert: {
    color: Colors.textPrimary,
  },
  msgTime: {
    fontSize: 11,
    marginTop: 4,
  },
  msgTimeUser: {
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'right' as const,
  },
  msgTimeExpert: {
    color: Colors.textMuted,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    gap: 10,
  },
  textInput: {
    flex: 1,
    backgroundColor: Colors.background,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    color: Colors.textPrimary,
    maxHeight: 100,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
    backgroundColor: Colors.borderLight,
    overflow: 'hidden',
  },
  sendButtonDisabled: {
    backgroundColor: Colors.borderLight,
  },
  sendButtonGradient: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
