import React from 'react';
import { TextInput, StyleSheet } from 'react-native';
import { COLORS } from '../theme';

export default function TextField(props) {
  const { style, multiline, ...rest } = props;
  return (
    <TextInput
      placeholderTextColor={COLORS.hint}
      style={[styles.input, multiline && styles.multi, style]}
      multiline={multiline}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: 6,
    color: COLORS.white,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  multi: { minHeight: 180, textAlignVertical: 'top' },
});
