import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Header({
  title,
  showBack = false,
  onBack,
  rightLabel,
  onRightPress,
}) {
  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <View style={styles.bar}>
        <View style={styles.side}>
          {showBack ? (
            <Pressable
              onPress={onBack}
              hitSlop={10}
              android_ripple={{ color: 'rgba(255,255,255,0.2)' }}
            >
              <Text style={styles.back}>{'\u2190'}</Text>
            </Pressable>
          ) : (
            <View style={{ width: 24 }} />
          )}
        </View>

        <Text style={styles.title}>{title}</Text>

        <View style={[styles.side, { alignItems: 'flex-end' }]}>
          {!!rightLabel && (
            <Pressable
              onPress={onRightPress}
              hitSlop={10}
              android_ripple={{ color: 'rgba(255,255,255,0.2)' }}
            >
              <Text style={styles.rightLabel}>{rightLabel}</Text>
            </Pressable>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const PURPLE = '#673ab7';

const styles = StyleSheet.create({
  safe: {
    backgroundColor: PURPLE,
  },
  bar: {
    height: 56,
    backgroundColor: PURPLE,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  side: {
    width: 64,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  back: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },
  title: {
    flex: 1,
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
  },
  rightLabel: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
