import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from 'firebase/auth';
import { auth } from '../../firebaseConfig';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const [busy, setBusy] = useState(false);

  const handleAuth = async () => {
    if (!email.trim() || password.length < 6) {
      Alert.alert('தகவல் தேவை', 'சரியான மின்னஞ்சல் மற்றும் குறைந்தது 6 எழுத்துகள் கொண்ட கடவுச்சொல்லை உள்ளிடவும்.');
      return;
    }

    setBusy(true);
    try {
      if (isSignup) {
        await createUserWithEmailAndPassword(auth, email.trim(), password);
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
    } catch (err: any) {
      Alert.alert('பிழை', err?.message || 'உள்நுழைய முடியவில்லை. மீண்டும் முயற்சிக்கவும்.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>VibeChat</Text>
      <Text style={styles.subtitle}>பாதுகாப்பான & வேகமான அரட்டை</Text>

      <TextInput
        style={styles.input}
        placeholder="மின்னஞ்சல் (Email)"
        placeholderTextColor="#94A3B8"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="கடவுச்சொல் (Password)"
        placeholderTextColor="#94A3B8"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.btn} onPress={handleAuth} disabled={busy}>
        {busy ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.btnText}>
            {isSignup ? 'புதிய கணக்கு தொடங்குக' : 'உள்நுழைக (Login)'}
          </Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setIsSignup(!isSignup)} style={styles.switchBtn}>
        <Text style={styles.switchText}>
          {isSignup
            ? 'ஏற்கனவே கணக்கு உள்ளதா? உள்நுழைக'
            : 'புதிய பயனரா? கணக்கு உருவாக்கவும்'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A', justifyContent: 'center', padding: 24 },
  logo: { color: '#14B8A6', fontSize: 36, fontWeight: '800', textAlign: 'center' },
  subtitle: { color: '#94A3B8', fontSize: 15, textAlign: 'center', marginBottom: 32 },
  input: {
    backgroundColor: '#1E293B',
    color: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#334155',
  },
  btn: {
    backgroundColor: '#6366F1',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  switchBtn: { marginTop: 20, alignItems: 'center' },
  switchText: { color: '#14B8A6', fontSize: 14, fontWeight: '600' },
});
