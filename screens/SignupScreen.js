import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, StyleSheet } from 'react-native';
import TextField from '../components/TextField';
import PrimaryButton from '../components/PrimaryButton';
import { COLORS, PHONE_MAX_W } from '../theme';
import { useRecipes } from '../data/recipeStore';
import { Toast } from 'toastify-react-native';

export default function SignupScreen({ goList }) {
  const { signup } = useRecipes();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm]   = useState('');

  const onSignup = async () => {
    if (password !== confirm) {
      Toast.info('Passwords do not match.');
      return;
    }
    const ok = await signup(username.trim(), password);
    if (ok) goList();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.wrap}>
        <View style={{ height: 24 }} />
        <TextField placeholder="Username" value={username} onChangeText={setUsername} />
        <TextField placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
        <TextField placeholder="Confirm password" value={confirm} onChangeText={setConfirm} secureTextEntry />
        <PrimaryButton title="Create account" onPress={onSignup} />
        <View style={{ height: 24 }} />
      </View>
    </SafeAreaView>
  );
}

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
});
