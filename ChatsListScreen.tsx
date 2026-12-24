import React, { useLayoutEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const SAMPLE_CHATS = [
  { id: 'chat_arun', name: 'அருண் (Arun)', lastMsg: 'இன்னைக்கு மீட்டிங் எப்போ?', time: '2m' },
  { id: 'chat_priya', name: 'பிரியா (Priya)', lastMsg: '🔥 Snap அனுப்பியுள்ளார்', time: '10m' },
  { id: 'chat_team', name: 'VibeChat Team', lastMsg: 'ஆப் வெளியீட்டிற்குத் தயார்!', time: '1h' },
];

export default function ChatsListScreen({ navigation }: any) {
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          onPress={() => navigation.navigate('Settings')}
          style={{ paddingHorizontal: 8 }}
        >
          <Text style={{ color: '#14B8A6', fontWeight: '700', fontSize: 14 }}>
            அமைப்புகள்
          </Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <FlatList
        data={SAMPLE_CHATS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.chatRow}
            onPress={() =>
              navigation.navigate('ChatRoom', {
                chatId: item.id,
                peerName: item.name,
              })
            }
          >
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
            </View>
            <View style={styles.chatInfo}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.lastMsg}>{item.lastMsg}</Text>
            </View>
            <Text style={styles.time}>{item.time}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  chatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderColor: '#1E293B',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#6366F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  avatarText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  chatInfo: { flex: 1 },
  name: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  lastMsg: { color: '#94A3B8', fontSize: 14, marginTop: 2 },
  time: { color: '#14B8A6', fontSize: 12, fontWeight: '600' },
});
