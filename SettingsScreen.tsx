import React from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { deleteUser, signOut } from 'firebase/auth';
import { auth } from '../../firebaseConfig';

export default function SettingsScreen({ navigation }: any) {
  const handleDeleteAccount = () => {
    Alert.alert(
      'கணக்கை நீக்க வேண்டுமா?',
      'உங்கள் அனைத்துத் தரவுகளும் நிரந்தரமாக அழிக்கப்படும்.',
      [
        { text: 'ரத்து செய்', style: 'cancel' },
        {
          text: 'நீக்கு (Delete)',
          style: 'destructive',
          onPress: async () => {
            try {
              if (!auth.currentUser) return;
              await deleteUser(auth.currentUser);
              Alert.alert('நீக்கப்பட்டது', 'உங்கள் கணக்கு நிரந்தரமாக நீக்கப்பட்டது.');
            } catch (err: any) {
              if (err?.code === 'auth/requires-recent-login') {
                Alert.alert(
                  'மீண்டும் உள்நுழையவும்',
                  'பாதுகாப்பு காரணங்களுக்காக, கணக்கை நீக்க மீண்டும் ஒருமுறை லாகின் செய்யவும்.',
                  [{ text: 'சரி', onPress: () => signOut(auth) }]
                );
              } else {
                Alert.alert('பிழை', 'கணக்கை நீக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.');
              }
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>அமைப்புகள் (Settings)</Text>
      <TouchableOpacity style={styles.logoutBtn} onPress={() => signOut(auth)}>
        <Text style={styles.logoutText}>வெளியேறு (Logout)</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.deleteBtn} onPress={handleDeleteAccount}>
        <Text style={styles.deleteText}>கணக்கை நிரந்தரமாக நீக்கு (Delete Account)</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A', padding: 20, justifyContent: 'center' },
  title: { color: '#FFFFFF', fontSize: 22, fontWeight: '700', marginBottom: 24, textAlign: 'center' },
  logoutBtn: { backgroundColor: '#1E293B', padding: 14, borderRadius: 12, marginBottom: 14, alignItems: 'center' },
  logoutText: { color: '#E2E8F0', fontSize: 16, fontWeight: '600' },
  deleteBtn: { backgroundColor: '#DC2626', padding: 14, borderRadius: 12, alignItems: 'center' },
  deleteText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});
