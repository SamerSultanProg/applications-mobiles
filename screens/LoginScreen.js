import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, StyleSheet, Pressable, Text } from 'react-native';
import TextField from '../components/TextField';
import PrimaryButton from '../components/PrimaryButton';
import { COLORS, PHONE_MAX_W } from '../theme';
import { useRecipes } from '../data/recipeStore';

export default function LoginScreen({ goSignup, goList }) {
  const { login } = useRecipes();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const onLogin = async () => {
    const ok = await login(username.trim(), password);
    if (ok) goList();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.wrap}>
        <TextField placeholder="Username" value={username} onChangeText={setUsername} />
        <TextField placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
        <PrimaryButton title="Login" onPress={onLogin} />

        <Pressable onPress={goSignup} hitSlop={8} style={styles.link}>
          <Text style={styles.linkText}>Sign up!</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const PURPLE = '#673ab7';

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.teal },
  wrap: {
    flex: 1,
    width: '92%',
    maxWidth: PHONE_MAX_W,
    alignSelf: 'center',
    padding: 16,
    gap: 12,
    justifyContent: 'center',
  },
  link: { alignSelf: 'center', marginTop: 8 },
  linkText: { color: PURPLE, fontSize: 14, fontWeight: '600' },
});
