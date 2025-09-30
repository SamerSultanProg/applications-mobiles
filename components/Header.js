// components/Header.js
import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { COLORS } from '../theme';

export default function Header({
  title,
  rightLabel,
  onRightPress,
  showBack = false,
  onBack,
}) {
  return (
    <View style={styles.header}>
      {showBack ? (
        <Pressable onPress={onBack} hitSlop={10} style={styles.back}>
          <Text style={styles.backIcon}>{'\u2190'}</Text>
        </Pressable>
      ) : (
        <View style={{ width: 34 }} />
      )}

      <Text style={styles.title}>{title}</Text>

      {rightLabel ? (
        <Pressable onPress={onRightPress} hitSlop={10}>
          <Text style={styles.action}>{rightLabel}</Text>
        </Pressable>
      ) : (
        <View style={{ width: 60 }} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 48,
    paddingHorizontal: 12,
    backgroundColor: COLORS.teal,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  back: { width: 34, alignItems: 'flex-start' },
  backIcon: { color: COLORS.white, fontSize: 20, fontWeight: '600' },
  title: { color: COLORS.white, fontSize: 18, fontWeight: '600' },
  action: { color: COLORS.white, fontWeight: '600' },
});
