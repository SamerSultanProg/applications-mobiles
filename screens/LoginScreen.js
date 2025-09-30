import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, PHONE_MAX_W } from '../theme';
import TextField from '../components/TextField';
import PrimaryButton from '../components/PrimaryButton';
import { useRecipes } from '../data/recipeStore';
import { Toast } from 'toastify-react-native';

export default function LoginScreen({ goSignup, goList }) {
  const { validateLogin } = useRecipes();
  const [u, setU] = useState('');
  const [p, setP] = useState('');

  const onLogin = () => {
    if (!u || !p) return Toast.info('Username or password empty');
    if (!validateLogin(u, p)) return Toast.info('Invalid username or password');
    goList();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.center}>
        <View style={styles.card}>
          <TextField placeholder="Username" value={u} onChangeText={setU} />
          <View style={{ height: 14 }} />
          <TextField placeholder="Password" secureTextEntry value={p} onChangeText={setP} />
          <View style={{ height: 16 }} />
          <PrimaryButton title="Log in" onPress={onLogin} />
          <View style={{ height: 16 }} />
          <Text onPress={goSignup} style={styles.link}>Sign up!</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.teal },
  center: { flex: 1, justifyContent: 'center' },
  card: { width: '86%', maxWidth: PHONE_MAX_W, alignSelf: 'center' },
  link: { color: '#2E1CD5', textAlign: 'center' },
});
