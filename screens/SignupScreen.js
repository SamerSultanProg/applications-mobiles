import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, StyleSheet } from 'react-native';
import { COLORS, PHONE_MAX_W } from '../theme';
import TextField from '../components/TextField';
import PrimaryButton from '../components/PrimaryButton';
import { useRecipes } from '../data/recipeStore';
import { Toast } from 'toastify-react-native';

export default function SignupScreen({ goList }) {
  const { userExists, signup } = useRecipes();
  const [u, setU] = useState('');
  const [p1, setP1] = useState('');
  const [p2, setP2] = useState('');

  const onCreate = () => {
    if (!u || !p1 || !p2 || p1 !== p2) return Toast.info('Empty fields or passwords mismatch');
    if (userExists(u)) return Toast.info('User already exists');
    signup(u, p1);
    goList();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.center}>
        <View style={styles.card}>
          <TextField placeholder="Username" value={u} onChangeText={setU} />
          <View style={{ height: 14 }} />
          <TextField placeholder="Password" secureTextEntry value={p1} onChangeText={setP1} />
          <View style={{ height: 14 }} />
          <TextField placeholder="Password confirmation" secureTextEntry value={p2} onChangeText={setP2} />
          <View style={{ height: 16 }} />
          <PrimaryButton title="Create my account" onPress={onCreate} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.teal },
  center: { flex: 1, justifyContent: 'center' },
  card: { width: '86%', maxWidth: PHONE_MAX_W, alignSelf: 'center' },
});
