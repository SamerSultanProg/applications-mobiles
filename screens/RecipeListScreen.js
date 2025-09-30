import React, { useMemo } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { COLORS, PHONE_MAX_W } from '../theme';
import PrimaryButton from '../components/PrimaryButton';
import Header from '../components/Header';
import { useRecipes } from '../data/recipeStore';

export default function RecipeListScreen({ goAdd, goEdit, onLogout }) {
  const { recipes } = useRecipes();
  const sorted = useMemo(() => [...recipes].sort((a, b) => a.name.localeCompare(b.name)), [recipes]);

  const viewRandom = () => {
    if (!sorted.length) return;
    const r = sorted[Math.floor(Math.random() * sorted.length)];
    goEdit(r);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <Header title="Recipes" rightLabel="Log out" onRightPress={onLogout} />
      <View style={styles.wrapper}>
        <PrimaryButton title="View (random)" onPress={viewRandom} />
        <View style={{ height: 10 }} />
        <PrimaryButton title="Add" onPress={goAdd} />
        <View style={{ height: 20 }} />
        <Text style={styles.label}>Raw list (sorted by name)</Text>
        <ScrollView style={styles.box}>
          <Text style={styles.json}>{JSON.stringify(sorted, null, 2)}</Text>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.teal },
  wrapper: { width: '92%', maxWidth: PHONE_MAX_W, alignSelf: 'center', padding: 16, gap: 12 },
  label: { color: COLORS.hint, marginBottom: 6 },
  box: { borderWidth: 1, borderColor: COLORS.outline, borderRadius: 6, padding: 10, maxHeight: 320 },
  json: { color: COLORS.white, fontFamily: 'monospace' },
});
