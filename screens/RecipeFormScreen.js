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
  const { addRecipe, updateRecipe, deleteRecipe } = useRecipes();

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

  const onSave = async () => {
    const draft = {
      id: initialRecipe?.id,
      category: selectedId ? Number(selectedId) : null,
      name,
      durationHours: Number(hours),
      durationMinutes: Number(mins),
      description: desc,
    };
    const err = validateRecipeDraft(draft);
    if (err) return Toast.info(err);

    if (mode === 'edit') {
      await updateRecipe(draft);
    } else {
      await addRecipe(draft);
    }
    onBackToList();
  };

  const onDelete = async () => {
    if (!initialRecipe?.id) return onBackToList();
    await deleteRecipe(initialRecipe.id);
    onBackToList();
  };

  // Collapsed picker text stays white; dropdown items black on Android/Web
  const itemColor = Platform.select({ ios: '#fff', android: '#000', web: '#000' });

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
          <View style={styles.pickerBox}>
            <Picker
              selectedValue={hours}
              onValueChange={setHours}
              style={[styles.picker, { color: '#fff' }]}
              dropdownIconColor="#fff"
              itemStyle={Platform.OS === 'ios' ? { fontSize: 16 } : undefined}
            >
              {Array.from({ length: 13 }).map((_, i) => (
                <Picker.Item key={i} label={`${i} h`} value={i} color={itemColor} />
              ))}
            </Picker>
          </View>

          <Text style={styles.colon}>:</Text>

          <View style={styles.pickerBox}>
            <Picker
              selectedValue={mins}
              onValueChange={setMins}
              style={[styles.picker, { color: '#fff' }]}
              dropdownIconColor="#fff"
              itemStyle={Platform.OS === 'ios' ? { fontSize: 16 } : undefined}
            >
              {Array.from({ length: 60 }).map((_, i) => (
                <Picker.Item key={i} label={`${i} mins`} value={i} color={itemColor} />
              ))}
            </Picker>
          </View>
        </View>

        <TextField
          placeholder="Description"
          value={desc}
          onChangeText={setDesc}
          multiline
          style={[styles.textArea, styles.textAreaFill]}
        />

        {mode === 'add' ? (
          <PrimaryButton title="Save" onPress={onSave} />
        ) : (
          <View style={{ gap: 10 }}>
            <PrimaryButton title="Save" onPress={onSave} />
            <PrimaryButton title="Delete" onPress={onDelete} />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.teal },

  wrapper: { flex: 1, width: '92%', maxWidth: PHONE_MAX_W, alignSelf: 'center', padding: 16, gap: 12 },

  radios: { justifyContent: 'space-between', paddingHorizontal: 6, marginBottom: 4 },

  label: { color: COLORS.hint, marginTop: 4, marginBottom: 6 },

  durationRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },

  pickerBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: 6,
    overflow: 'hidden',
    height: Platform.select({ android: 52, default: 44 }),
    justifyContent: 'center',
  },

  picker: {
    height: Platform.select({ android: 52, default: 44 }),
    backgroundColor: 'transparent',
  },

  colon: { color: COLORS.white, marginHorizontal: 10, fontSize: 16 },

  textArea: { textAlignVertical: 'top', marginTop: 6 },
  textAreaFill: { flex: 1, minHeight: 260, height: undefined },
});
