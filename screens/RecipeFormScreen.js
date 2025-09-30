import React, { useMemo, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import RadioGroup from 'react-native-radio-buttons-group';
import { COLORS, PHONE_MAX_W } from '../theme';
import TextField from '../components/TextField';
import PrimaryButton from '../components/PrimaryButton';
import Header from '../components/Header';
import { useRecipes } from '../data/recipeStore';
import { validateRecipeDraft } from '../utils/validators';
import { Toast } from 'toastify-react-native';

export default function RecipeFormScreen({ mode, initialRecipe, onBackToList }) {
  const isWeb = Platform.OS === 'web';
  const { addRecipe } = useRecipes();

  const radios = useMemo(
    () => [
      { id: '1', label: 'Breakfast', value: '1', color: COLORS.white, labelStyle: { color: COLORS.white } },
      { id: '2', label: 'Lunch',     value: '2', color: COLORS.white, labelStyle: { color: COLORS.white } },
      { id: '3', label: 'Dinner',    value: '3', color: COLORS.white, labelStyle: { color: COLORS.white } },
    ],
    []
  );

  const [selectedId, setSelectedId] = useState(initialRecipe ? String(initialRecipe.category) : undefined);
  const [name, setName] = useState(initialRecipe?.name ?? '');
  const [hours, setHours] = useState(initialRecipe?.durationHours ?? 0);
  const [mins, setMins] = useState(initialRecipe?.durationMinutes ?? 0);
  const [desc, setDesc] = useState(initialRecipe?.description ?? '');

  const pickerBoxStyle = isWeb ? { width: 120 } : { flex: 1 };

  const onSave = () => {
    const draft = {
      category: selectedId ? Number(selectedId) : null,
      name,
      durationHours: Number(hours),
      durationMinutes: Number(mins),
      description: desc,
    };
    const err = validateRecipeDraft(draft);
    if (err) return Toast.info(err);

    addRecipe(draft);
    Toast.success('Recipe added');
    onBackToList();
  };

  const onDelete = () => {
    Toast.info('Back to list');
    onBackToList();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <Header
        title={mode === 'add' ? 'Add recipe' : 'Edit recipe'}
        showBack
        onBack={onBackToList}
      />

      <View style={styles.wrapper}>
        <RadioGroup
          radioButtons={radios}
          selectedId={selectedId}
          onPress={setSelectedId}
          layout="row"
          containerStyle={styles.radios}
        />

        <TextField placeholder="Name" value={name} onChangeText={setName} />

        <Text style={styles.label}>Duration</Text>
        <View style={styles.durationRow}>
          <View style={[styles.pickerBox, pickerBoxStyle]}>
            <Picker
              selectedValue={hours}
              onValueChange={setHours}
              style={[styles.picker, isWeb ? { color: '#000' } : { color: '#fff' }]}
              dropdownIconColor={isWeb ? undefined : '#fff'}
              itemStyle={Platform.OS === 'ios' ? { fontSize: 16 } : undefined}
            >
              {Array.from({ length: 13 }).map((_, i) => (
                <Picker.Item key={i} label={`${i} h`} value={i} />
              ))}
            </Picker>
          </View>

          <Text style={styles.colon}>:</Text>

          <View style={[styles.pickerBox, pickerBoxStyle]}>
            <Picker
              selectedValue={mins}
              onValueChange={setMins}
              style={[styles.picker, isWeb ? { color: '#000' } : { color: '#fff' }]}
              dropdownIconColor={isWeb ? undefined : '#fff'}
              itemStyle={Platform.OS === 'ios' ? { fontSize: 16 } : undefined}
            >
              {Array.from({ length: 60 }).map((_, i) => (
                <Picker.Item key={i} label={`${i} mins`} value={i} />
              ))}
            </Picker>
          </View>
        </View>

        <TextField
          placeholder="Description"
          value={desc}
          onChangeText={setDesc}
          multiline
          style={styles.textArea}
        />

        {mode === 'add'
          ? <PrimaryButton title="Save" onPress={onSave} />
          : <PrimaryButton title="Delete" onPress={onDelete} />}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.teal },
  wrapper: { width: '92%', maxWidth: PHONE_MAX_W, alignSelf: 'center', padding: 16, gap: 12 },

  radios: { justifyContent: 'space-between', paddingHorizontal: 6, marginBottom: 4 },

  label: { color: COLORS.hint, marginTop: 4, marginBottom: 6 },

  durationRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },

  // More vertical room + center content to avoid clipping (Android)
  pickerBox: {
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: 6,
    overflow: 'hidden',
    height: Platform.select({ android: 52, default: 44 }),
    justifyContent: 'center',
  },

  // Match inner picker height to wrapper height
  picker: {
    height: Platform.select({ android: 52, default: 44 }),
    backgroundColor: 'transparent',
  },

  colon: { color: COLORS.white, marginHorizontal: 10, fontSize: 16 },

  textArea: { height: 260, textAlignVertical: 'top', marginTop: 6 },
});
