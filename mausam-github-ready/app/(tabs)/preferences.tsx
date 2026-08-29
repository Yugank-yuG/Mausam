import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { loadPrimaryProfile, PROFILE_OPTIONS, savePrimaryProfile, type ProfileId } from "@/lib/mausam";

const COLORS = {
  background: "#F8FBFC",
  white: "#FFFFFF",
  text: "#10212E",
  muted: "#61727C",
  border: "#D8E4E8",
  sky: "#123A5A",
  teal: "#2B6F8A",
  cloud: "#EAF3F7",
  green: "#55A77B",
};

export default function PreferencesScreen() {
  const router = useRouter();
  const [profile, setProfile] = useState<ProfileId>("fitness");
  const [saved, setSaved] = useState(false);

  const load = useCallback(async () => {
    setProfile(await loadPrimaryProfile());
  }, []);

  useFocusEffect(useCallback(() => {
    load();
  }, [load]));

  const chooseProfile = async (next: ProfileId) => {
    setProfile(next);
    setSaved(false);
    await savePrimaryProfile(next);
    setSaved(true);
  };

  return (
    <ScreenContainer containerClassName="bg-[#F8FBFC]" className="p-5">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.topBar}>
          <View>
            <Text style={styles.kicker}>Make it yours</Text>
            <Text style={styles.title}>Preferences</Text>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Back to home" onPress={() => router.push("/")} style={({ pressed }) => [styles.closeButton, pressed && styles.pressed]}>
            <IconSymbol name="close" size={20} color={COLORS.muted} />
          </Pressable>
        </View>

        <View style={styles.introCard}>
          <View style={styles.introIcon}><IconSymbol name="tune" size={23} color={COLORS.teal} /></View>
          <View style={styles.introCopy}>
            <Text style={styles.introTitle}>Choose what matters most</Text>
            <Text style={styles.introBody}>Mausam will put the insights you care about first on Home.</Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>Primary focus</Text>
        <View style={styles.profileList}>
          {PROFILE_OPTIONS.map((option) => {
            const selected = profile === option.id;
            return (
              <Pressable
                key={option.id}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                accessibilityLabel={`${option.label}. ${option.description}`}
                onPress={() => chooseProfile(option.id)}
                style={({ pressed }) => [styles.profileRow, selected && styles.profileRowSelected, pressed && styles.pressed]}
              >
                <View style={[styles.profileIcon, selected && styles.profileIconSelected]}><IconSymbol name={option.icon} size={20} color={selected ? COLORS.white : COLORS.sky} /></View>
                <View style={styles.profileCopy}>
                  <Text style={styles.profileLabel}>{option.label}</Text>
                  <Text style={styles.profileDescription}>{option.description}</Text>
                </View>
                <View style={[styles.radio, selected && styles.radioSelected]}>{selected ? <View style={styles.radioDot} /> : null}</View>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.savedNote}>
          <IconSymbol name={saved ? "check-circle" : "lock-outline"} size={17} color={COLORS.green} />
          <Text style={styles.savedNoteText}>{saved ? "Saved locally — your Home is updated." : "Your preference stays on this device."}</Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 120, gap: 18 },
  topBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingTop: 3 },
  kicker: { color: COLORS.muted, fontSize: 13, fontWeight: "700", letterSpacing: 0.3 },
  title: { color: COLORS.text, fontSize: 30, lineHeight: 35, fontWeight: "800", letterSpacing: -0.8 },
  closeButton: { width: 42, height: 42, borderRadius: 21, alignItems: "center", justifyContent: "center", backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border },
  introCard: { flexDirection: "row", alignItems: "center", gap: 13, padding: 16, borderRadius: 20, backgroundColor: COLORS.cloud, borderWidth: 1, borderColor: "#CDE2EA" },
  introIcon: { width: 43, height: 43, borderRadius: 15, alignItems: "center", justifyContent: "center", backgroundColor: COLORS.white },
  introCopy: { flex: 1, gap: 3 },
  introTitle: { color: COLORS.text, fontSize: 15, fontWeight: "800" },
  introBody: { color: COLORS.muted, fontSize: 12, lineHeight: 17 },
  sectionLabel: { color: COLORS.text, fontSize: 18, fontWeight: "800", marginTop: 3 },
  profileList: { gap: 9 },
  profileRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 12, borderRadius: 18, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, minHeight: 72 },
  profileRowSelected: { backgroundColor: "#F0F7F9", borderColor: "#8FBCCB" },
  profileIcon: { width: 39, height: 39, borderRadius: 13, alignItems: "center", justifyContent: "center", backgroundColor: COLORS.cloud },
  profileIconSelected: { backgroundColor: COLORS.sky },
  profileCopy: { flex: 1, gap: 2 },
  profileLabel: { color: COLORS.text, fontSize: 14, fontWeight: "800" },
  profileDescription: { color: COLORS.muted, fontSize: 11, lineHeight: 16 },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, borderColor: "#ABC0C8", alignItems: "center", justifyContent: "center" },
  radioSelected: { borderColor: COLORS.teal },
  radioDot: { width: 11, height: 11, borderRadius: 6, backgroundColor: COLORS.teal },
  savedNote: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 6 },
  savedNoteText: { color: COLORS.muted, fontSize: 11, fontWeight: "600" },
  pressed: { opacity: 0.72 },
});
