import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";

const COLORS = {
  background: "#F8FBFC",
  white: "#FFFFFF",
  text: "#10212E",
  muted: "#61727C",
  border: "#D8E4E8",
  sky: "#123A5A",
  teal: "#2B6F8A",
  cloud: "#EAF3F7",
  amber: "#F3B562",
};

export default function ExploreScreen() {
  const router = useRouter();
  return (
    <ScreenContainer containerClassName="bg-[#F8FBFC]" className="p-5">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.topBar}>
          <View><Text style={styles.kicker}>Discover the day</Text><Text style={styles.title}>Explore</Text></View>
          <Pressable accessibilityRole="button" accessibilityLabel="Back to home" onPress={() => router.push("/")} style={({ pressed }) => [styles.closeButton, pressed && styles.pressed]}><IconSymbol name="close" size={20} color={COLORS.muted} /></Pressable>
        </View>
        <View style={styles.mapCard}>
          <View style={styles.mapCircleOne} /><View style={styles.mapCircleTwo} />
          <View style={styles.mapContent}><View style={styles.mapPin}><IconSymbol name="location-on" size={24} color={COLORS.sky} /></View><Text style={styles.mapTitle}>Weather around you</Text><Text style={styles.mapBody}>Search for a place or browse conditions nearby.</Text><Pressable accessibilityRole="button" accessibilityLabel="Open saved places" onPress={() => router.push("/saved")} style={({ pressed }) => [styles.mapButton, pressed && styles.pressed]}><Text style={styles.mapButtonText}>Browse saved places</Text><IconSymbol name="arrow-forward" size={16} color={COLORS.white} /></Pressable></View>
        </View>
        <Text style={styles.sectionTitle}>What you can explore</Text>
        {[
          { icon: "waves", title: "Coastal conditions", body: "Tides, swell and water temperatures for your next beach day." },
          { icon: "flight-takeoff", title: "Travel outlooks", body: "Compare saved destinations before you pack or depart." },
          { icon: "yard", title: "Garden guidance", body: "Seasonal planting cues when you add a growing location." },
        ].map((item) => (
          <View key={item.title} style={styles.exploreRow}><View style={styles.exploreIcon}><IconSymbol name={item.icon} size={21} color={COLORS.teal} /></View><View style={styles.exploreCopy}><Text style={styles.exploreTitle}>{item.title}</Text><Text style={styles.exploreBody}>{item.body}</Text></View><IconSymbol name="chevron-right" size={18} color={COLORS.muted} /></View>
        ))}
        <View style={styles.note}><IconSymbol name="info-outline" size={16} color={COLORS.amber} /><Text style={styles.noteText}>Live maps and place search connect in the next data phase.</Text></View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 120, gap: 14 },
  topBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingTop: 3, marginBottom: 5 },
  kicker: { color: COLORS.muted, fontSize: 13, fontWeight: "700", letterSpacing: 0.3 },
  title: { color: COLORS.text, fontSize: 30, lineHeight: 35, fontWeight: "800", letterSpacing: -0.8 },
  closeButton: { width: 42, height: 42, borderRadius: 21, alignItems: "center", justifyContent: "center", backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border },
  mapCard: { overflow: "hidden", minHeight: 280, borderRadius: 25, backgroundColor: "#DDEEF0", padding: 21, justifyContent: "center" },
  mapCircleOne: { position: "absolute", width: 260, height: 260, borderRadius: 130, backgroundColor: "#C5E3E1", right: -72, top: -95 },
  mapCircleTwo: { position: "absolute", width: 170, height: 170, borderRadius: 85, backgroundColor: "#F1E4C8", left: -62, bottom: -92 },
  mapContent: { alignItems: "flex-start", maxWidth: 280 },
  mapPin: { width: 51, height: 51, borderRadius: 18, backgroundColor: COLORS.white, alignItems: "center", justifyContent: "center", marginBottom: 14 },
  mapTitle: { color: COLORS.text, fontSize: 22, lineHeight: 27, fontWeight: "800" },
  mapBody: { color: COLORS.muted, fontSize: 13, lineHeight: 19, marginTop: 5 },
  mapButton: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: COLORS.sky, borderRadius: 14, paddingHorizontal: 13, paddingVertical: 11, marginTop: 18 },
  mapButtonText: { color: COLORS.white, fontSize: 12, fontWeight: "800" },
  sectionTitle: { color: COLORS.text, fontSize: 19, fontWeight: "800", marginTop: 9 },
  exploreRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, minHeight: 72, borderRadius: 18, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border },
  exploreIcon: { width: 39, height: 39, borderRadius: 14, backgroundColor: COLORS.cloud, alignItems: "center", justifyContent: "center" },
  exploreCopy: { flex: 1, gap: 2 },
  exploreTitle: { color: COLORS.text, fontSize: 14, fontWeight: "800" },
  exploreBody: { color: COLORS.muted, fontSize: 11, lineHeight: 16 },
  note: { flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 6, paddingVertical: 7 },
  noteText: { color: COLORS.muted, fontSize: 11, fontWeight: "600" },
  pressed: { opacity: 0.72 },
});
