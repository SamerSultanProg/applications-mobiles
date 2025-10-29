import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, PHONE_MAX_W } from '../theme';
import Header from '../components/Header';
import { useRecipes } from '../data/recipeStore';

function formatDuration(h = 0, m = 0) {
  const mm = String(m ?? 0).padStart(2, '0');
  return `${h ?? 0}h${mm}`;
}

function CategoryIcon({ cat }) {
  const icon = cat === 1 ? '☕' : cat === 2 ? '🍔' : '🍽️';
  return <Text style={styles.icon}>{icon}</Text>;
}

function Item({ item, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      android_ripple={{ color: 'rgba(255,255,255,0.2)' }}
      style={({ pressed }) => [
        styles.itemRow,
        pressed && Platform.OS !== 'android' && styles.itemPressed,
      ]}
    >
      <CategoryIcon cat={item.category} />

      <View style={styles.itemTexts}>
        <Text style={styles.itemDuration}>{formatDuration(item.durationHours, item.durationMinutes)}</Text>
        <Text style={styles.itemTitle}>{item.name}</Text>
        <Text style={styles.itemDesc} numberOfLines={1}>{item.description}</Text>
      </View>
    </Pressable>
  );
}

export default function RecipesScreen({ onOpenAdd, onOpenDetail, onLogout }) {
  const { recipes } = useRecipes();

  return (
    <SafeAreaView style={styles.safe}>
      <Header title="Recipes" rightLabel="Log out" onRightPress={onLogout} />

      <View style={styles.wrap}>
        <FlatList
          data={recipes}
          keyExtractor={(r, i) => String(r.id ?? i)}
          contentContainerStyle={recipes.length === 0 && styles.emptyContainer}
          renderItem={({ item }) => (
            <Item item={item} onPress={() => onOpenDetail(item)} />
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={<Text style={styles.emptyText}>No recipes yet...</Text>}
        />

        <Pressable
          onPress={onOpenAdd}
          android_ripple={{ color: 'rgba(0,0,0,0.1)', borderless: true }}
          style={styles.fab}
        >
          <Text style={styles.fabPlus}>+</Text>
        </Pressable>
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
    paddingTop: 8,
    paddingBottom: 24,
  },

  // ---- Item
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 8,
    backgroundColor: 'transparent',
  },
  itemPressed: {
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  icon: { fontSize: 28, marginRight: 16 },
  itemTexts: { flex: 1 },
  itemDuration: { color: COLORS.white, opacity: 0.9, fontWeight: '700' },
  itemTitle: { color: COLORS.white, fontSize: 18, fontWeight: '700', marginTop: 2 },
  itemDesc: { color: COLORS.hint, marginTop: 2 },

  separator: {
    height: 1,
    backgroundColor: COLORS.outline,
    marginLeft: 8,
    marginRight: 8,
  },
  emptyContainer: { flexGrow: 1, justifyContent: 'center' },
  emptyText: {
    textAlign: 'center',
    color: COLORS.white,
    opacity: 0.9,
    fontSize: 22,
    fontWeight: '700',
  },

  // ---- FAB
  fab: {
    position: 'absolute',
    right: 14,
    bottom: 14,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#ffb703',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  fabPlus: { color: '#1f2a2a', fontSize: 24, fontWeight: '700' },
});
