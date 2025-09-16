// App.js
import React, { useMemo, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  Platform,
} from "react-native";
import RadioGroup from "react-native-radio-buttons-group";
import { Picker } from "@react-native-picker/picker";

const COLORS = {
  teal: "#2F7C7B",
  outline: "rgba(255,255,255,0.75)",
  hint: "rgba(255,255,255,0.6)",
  white: "#fff",
  link: "#2E1CD5",
  orange: "#F6AE2D",
};
const PHONE_MAX_W = 360;

function LoginScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.center}>
        <View style={styles.card}>
          <TextInput
            placeholder="Username"
            placeholderTextColor={COLORS.hint}
            style={styles.input}
          />
          <View style={{ height: 14 }} />
          <TextInput
            placeholder="Password"
            placeholderTextColor={COLORS.hint}
            secureTextEntry
            style={styles.input}
          />
          <View style={{ height: 16 }} />
          <Pressable style={styles.btn}>
            <Text style={styles.btnText}>Login</Text>
          </Pressable>
          <View style={{ height: 16 }} />
          <Text style={{ color: COLORS.link, textAlign: "center" }}>Sign up!</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}


function SignupScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.center}>
        <View style={styles.card}>
          <TextInput
            placeholder="Username"
            placeholderTextColor={COLORS.hint}
            style={styles.input}
          />
          <View style={{ height: 14 }} />
          <TextInput
            placeholder="Password"
            placeholderTextColor={COLORS.hint}
            secureTextEntry
            style={styles.input}
          />
          <View style={{ height: 14 }} />
          <TextInput
            placeholder="Password confirmation"
            placeholderTextColor={COLORS.hint}
            secureTextEntry
            style={styles.input}
          />
          <View style={{ height: 16 }} />
          <Pressable style={styles.btn}>
            <Text style={styles.btnText}>Create my account</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}


function RecipeFormScreen() {
  const isWeb = Platform.OS === "web";
  const radios = useMemo(
    () => [
      { id: "1", label: "Breakfast", value: "breakfast" },
      { id: "2", label: "Lunch", value: "lunch" },
      { id: "3", label: "Dinner", value: "dinner" },
    ],
    []
  );


  const [hours, setHours] = useState(0);
  const [mins, setMins] = useState(0);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.wrapper}>
        <RadioGroup
          radioButtons={radios}
          layout="row"
          containerStyle={styles.radios}
        />

        <TextInput
          placeholder="Name"
          placeholderTextColor={COLORS.hint}
          style={styles.input}
        />

        <Text style={styles.label}>Duration</Text>
        <View style={styles.durationRow}>
          <Picker
            selectedValue={hours}
            onValueChange={setHours}
            style={[styles.picker, isWeb ? { color: "#000" } : { color: "#fff" }]}
            dropdownIconColor={isWeb ? undefined : "#fff"}
          >
            {Array.from({ length: 13 }).map((_, i) => (
              <Picker.Item key={i} label={`${i} h`} value={i} />
            ))}
          </Picker>

          <Text style={styles.colon}>:</Text>

          <Picker
            selectedValue={mins}
            onValueChange={setMins}
            style={[styles.picker, isWeb ? { color: "#000" } : { color: "#fff" }]}
            dropdownIconColor={isWeb ? undefined : "#fff"}
          >
            {[0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55].map((m) => (
              <Picker.Item key={m} label={`${m} mins`} value={m} />
            ))}
          </Picker>
        </View>

        <TextInput
          placeholder="Description"
          placeholderTextColor={COLORS.hint}
          style={[styles.input, styles.textArea]}
          multiline
        />

        <View style={styles.btn}>
          <Text style={styles.btnText}>Save</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}


export default function App() {
  return <LoginScreen />;
  // return <SignupScreen />;
  // return <RecipeFormScreen />;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.teal },

  center: { flex: 1, justifyContent: "center" },
  card: {
    width: "86%",
    maxWidth: PHONE_MAX_W,
    alignSelf: "center",
  },

  wrapper: {
    paddingTop: 12,
    paddingHorizontal: 16,
    gap: 12,
    width: "92%",
    maxWidth: PHONE_MAX_W,
    alignSelf: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: 6,
    color: COLORS.white,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },


  radios: {
    justifyContent: "space-between",
    paddingHorizontal: 6,
    marginBottom: 4,
  },
  label: { color: COLORS.hint, marginTop: 4, marginBottom: 6 },
  durationRow: { flexDirection: "row", alignItems: "center", marginBottom: 4 },
  picker: {
    width: 120,
    height: 40,
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: 6,
    paddingHorizontal: 8,
  },
  colon: { color: COLORS.white, marginHorizontal: 10, fontSize: 16 },
  textArea: {
    height: 400,
    textAlignVertical: "top",
    marginTop: 6,
  },

  btn: {
    alignSelf: "center",
    marginTop: 18,
    backgroundColor: COLORS.orange,
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 8,
  },
  btnText: { color: COLORS.white, fontWeight: "600" },
});
