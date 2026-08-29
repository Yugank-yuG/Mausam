import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { DEFAULT_SAVED_DESTINATIONS, loadSavedDestinations, saveSavedDestinations, type SavedDestination } from "@/lib/mausam";

const COLORS = {
  background: "#F8FBFC",
  white: "#FFFFFF",
  text: "#10212E",
  muted: "#61727C",
  border: "#D8E4E8",
  sky: "#123A5A",
  teal: "#2B6F8A",
  cloud: "#EAF3F7",
  coral: "#D96C5F",
};

export default function SavedScreen() {
  const router = useRouter();
  const [destinations, setDestinations] = useState<SavedDestination[]>(DEFAULT_SAVED_DESTINATIONS);

  const load = useCallback(async () => {
    setDestinations(await loadSavedDestinations());
  }, []);

  useFocusEffect(useCallback(() => {
    load();
  }, [load]));

  const removeDestination = (destination: SavedDestination) => {
    Alert.alert("Remove saved place?", `${destination.city} will be removed from this device.`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove",
        style: "destructive",
        onPress: async () => {
          const next = destinations.filter((item) => item.id !== destination.id);
          setDestinations(next);
          await saveSavedDestinations(next);
        },
      },
    ]);
  };

  const addDestination = async () => {
    const newPlace: SavedDestination = { id: "mumbai", city: "Mumbai", region: "Maharashtra, India", temperature: "28°", condition: "Humid", icon: "cloud" };
    if (destinations.some((item) => item.id === newPlace.id)) return;
    const next = [...destinations, newPlace];
    setDestinations(next);
    await saveSavedDestinations(next);
  };

  return (
    <ScreenContainer containerClassName="bg-[#F8FBFC]" className="p-5">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.topBar}>
          <View><Text style={styles.kicker}>Plan ahead</Text><Text style={styles.title}>Saved places</Text></View>
          <Pressable accessibilityRole="button" accessibilityLabel="Back to home" onPress={() => router.push("/")} style={({ pressed }) => [styles.closeButton, pressed && styles.pressed]}><IconSymbol name="close" size={20} color={COLORS.muted} /></Pressable>
        </View>
        <Text style={styles.subtitle}>Keep an eye on the places that shape your day.</Text>

        <View style={styles.activeLocationCard}>
          <View style={styles.activeIcon}><IconSymbol name="location-on" size={22} color={COLORS.teal} /></View>
          <View style={styles.activeCopy}><Text style={styles.activeLabel}>Current location</Text><Text style={styles.activeTitle}>Bengaluru</Text><Text style={styles.activeBody}>Updates your Home dashboard</Text></View>
          <View style={styles.activePill}><Text style={styles.activePillText}>Active</Text></View>
        </View>

        <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>Your places</Text><Text style={styles.count}>{destinations.length} saved</Text></View>
        <View style={styles.list}>
          {destinations.length === 0 ? (
            <View style={styles.emptyCard}><View style={styles.emptyIcon}><IconSymbol name="add-location" size={22} color={COLORS.sky} /></View><Text style={styles.emptyTitle}>No saved places yet</Text><Text style={styles.emptyBody}>Add a destination to see its weather at a glance.</Text></View>
          ) : destinations.map((destination) => (
            <View key={destination.id} style={styles.placeRow}>
              <View style={styles.placeIcon}><IconSymbol name={destination.icon} size={21} color={COLORS.sky} /></View>
              <Pressable accessibilityRole="button" accessibilityLabel={`Select ${destination.city}`} onPress={() => router.push("/")} style={({ pressed }) => [styles.placeCopy, pressed && styles.pressed]}><Text style={styles.placeCity}>{destination.city}</Text><Text style={styles.placeRegion}>{destination.region}</Text><Text style={styles.placeCondition}>{destination.temperature}  ·  {destination.condition}</Text></Pressable>
              <Pressable accessibilityRole="button" accessibilityLabel={`Remove ${destination.city}`} onPress={() => removeDestination(destination)} style={({ pressed }) => [styles.removeButton, pressed && styles.pressed]}><IconSymbol name="remove-circle-outline" size={22} color={COLORS.coral} /></Pressable>
            </View>
          ))}
        </View>

        <Pressable accessibilityRole="button" accessibilityLabel="Add Mumbai to saved places" onPress={addDestination} style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}><IconSymbol name="add" size={19} color={COLORS.sky} /><Text style={styles.addText}>Add a place</Text><Text style={styles.addHint}>Try Mumbai</Text></Pressable>
        <View style={styles.note}><IconSymbol name="lock-outline" size={16} color={COLORS.muted} /><Text style={styles.noteText}>Saved places stay on this device in this prototype.</Text></View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 120, gap: 17 },
  topBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingTop: 3 },
  kicker: { color: COLORS.muted, fontSize: 13, fontWeight: "700", letterSpacing: 0.3 },
  title: { color: COLORS.text, fontSize: 30, lineHeight: 35, fontWeight: "800", letterSpacing: -0.8 },
  subtitle: { color: COLORS.muted, fontSize: 14, lineHeight: 20, marginTop: -7 },
  closeButton: { width: 42, height: 42, borderRadius: 21, alignItems: "center", justifyContent: "center", backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border },
  activeLocationCard: { flexDirection: "row", alignItems: "center", gap: 12, padding: 16, borderRadius: 20, backgroundColor: COLORS.cloud, borderWidth: 1, borderColor: "#CDE2EA" },
  activeIcon: { width: 45, height: 45, borderRadius: 16, backgroundColor: COLORS.white, alignItems: "center", justifyContent: "center" },
  activeCopy: { flex: 1, gap: 2 },
  activeLabel: { color: COLORS.teal, fontSize: 10, fontWeight: "800", textTransform: "uppercase", letterSpacing: 0.8 },
  activeTitle: { color: COLORS.text, fontSize: 17, fontWeight: "800" },
  activeBody: { color: COLORS.muted, fontSize: 11 },
  activePill: { paddingHorizontal: 8, paddingVertical: 5, borderRadius: 9, backgroundColor: "#D9EEE4" },
  activePillText: { color: "#2F7C58", fontSize: 10, fontWeight: "800" },
  sectionHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 3 },
  sectionTitle: { color: COLORS.text, fontSize: 19, fontWeight: "800" },
  count: { color: COLORS.muted, fontSize: 12, fontWeight: "700" },
  list: { gap: 9 },
  placeRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 13, borderRadius: 18, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, minHeight: 80 },
  placeIcon: { width: 40, height: 40, borderRadius: 14, backgroundColor: COLORS.cloud, alignItems: "center", justifyContent: "center" },
  placeCopy: { flex: 1, gap: 2 },
  placeCity: { color: COLORS.text, fontSize: 15, fontWeight: "800" },
  placeRegion: { color: COLORS.muted, fontSize: 10 },
  placeCondition: { color: COLORS.teal, fontSize: 11, fontWeight: "700", marginTop: 2 },
  removeButton: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  emptyCard: { padding: 24, borderRadius: 20, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, alignItems: "center" },
  emptyIcon: { width: 44, height: 44, borderRadius: 15, alignItems: "center", justifyContent: "center", backgroundColor: COLORS.cloud },
  emptyTitle: { color: COLORS.text, fontSize: 16, fontWeight: "800", marginTop: 10 },
  emptyBody: { color: COLORS.muted, fontSize: 12, lineHeight: 18, textAlign: "center", marginTop: 4 },
  addButton: { flexDirection: "row", alignItems: "center", gap: 8, minHeight: 51, paddingHorizontal: 16, borderRadius: 17, backgroundColor: COLORS.cloud, borderWidth: 1, borderColor: "#CDE2EA" },
  addText: { color: COLORS.sky, fontSize: 14, fontWeight: "800" },
  addHint: { color: COLORS.muted, fontSize: 11, marginLeft: "auto" },
  note: { flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 6, paddingVertical: 3 },
  noteText: { color: COLORS.muted, fontSize: 11, fontWeight: "600" },
  pressed: { opacity: 0.72 },
});
