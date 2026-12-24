import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { auth } from '../../firebaseConfig';
import { ChatMessage, sendMessage, subscribeToMessages } from '../services/chatService';

export default function ChatRoomScreen({ route, navigation }: any) {
  const { chatId, peerName = 'Chat' } = route.params || { chatId: 'general' };
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const currentUserId = auth.currentUser?.uid;

  useEffect(() => {
    if (!currentUserId) {
      navigation?.replace?.('Login');
      return;
    }
    const unsubscribe = subscribeToMessages(chatId, setMessages);
    return () => unsubscribe();
  }, [chatId, currentUserId, navigation]);

  const handleSend = async () => {
    if (!input.trim() || !currentUserId || sending) return;
    const textToSend = input.trim();
    setInput('');
    setSending(true);
    try {
      await sendMessage(chatId, currentUserId, textToSend);
    } catch (error) {
      setInput(textToSend);
      Alert.alert('அனுப்ப முடியவில்லை', 'உங்கள் இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.');
    } finally {
      setSending(false);
    }
  };

  const handleReportBlock = () => {
    Alert.alert(
      'பயனரைப் புகாரளிக்க / தடுக்க',
      `${peerName} மீது நடவடிக்கை எடுக்க விரும்புகிறீர்களா?`,
      [
        { text: 'ரத்து செய்', style: 'cancel' },
        { text: 'Report', onPress: () => Alert.alert('நன்றி', 'உங்கள் புகார் பதிவு செய்யப்பட்டது.') },
        { text: 'Block', style: 'destructive', onPress: () => Alert.alert('தடுக்கப்பட்டது', `${peerName} தடுக்கப்பட்டார்.`) },
      ]
    );
  };

  if (!currentUserId) return null;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{peerName}</Text>
        <TouchableOpacity onPress={handleReportBlock} style={styles.reportBtn}>
          <Text style={styles.reportText}>Report / Block</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={messages}
        inverted
        windowSize={10}
        removeClippedSubviews={true}
        initialNumToRender={20}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingVertical: 8 }}
        renderItem={({ item }) => {
          const isMe = item.senderId === currentUserId;
          return (
            <View style={[styles.bubble, isMe ? styles.myBubble : styles.otherBubble]}>
              <Text style={isMe ? styles.myText : styles.otherText}>{item.text}</Text>
            </View>
          );
        }}
      />

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="மெசேஜ் தட்டச்சு செய்க..."
          placeholderTextColor="#6B7280"
          maxLength={1000}
        />
        <TouchableOpacity
          style={[styles.sendBtn, sending && { opacity: 0.6 }]}
          onPress={handleSend}
          disabled={sending}
        >
          <Text style={styles.sendBtnText}>{sending ? '...' : 'Send'}</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F2F7' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderColor: '#E5E7EB',
  },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#111827' },
  reportBtn: { paddingHorizontal: 10, paddingVertical: 6 },
  reportText: { color: '#DC2626', fontSize: 13, fontWeight: '600' },
  bubble: {
    maxWidth: '78%',
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginVertical: 4,
    marginHorizontal: 12,
    borderRadius: 16,
  },
  myBubble: { alignSelf: 'flex-end', backgroundColor: '#007AFF' },
  otherBubble: { alignSelf: 'flex-start', backgroundColor: '#FFFFFF' },
  myText: { color: '#FFFFFF', fontSize: 15 },
  otherText: { color: '#111827', fontSize: 15 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderColor: '#E5E7EB',
  },
  input: {
    flex: 1,
    minHeight: 44,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 22,
    paddingHorizontal: 16,
    marginRight: 8,
    color: '#111827',
  },
  sendBtn: {
    minHeight: 44,
    minWidth: 68,
    backgroundColor: '#007AFF',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
});
