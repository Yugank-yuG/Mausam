import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { ActivityIndicator, Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import {
  DEFAULT_PROFILE,
  DEFAULT_SAVED_DESTINATIONS,
  getProfile,
  loadPrimaryProfile,
  loadSavedDestinations,
  type Metric,
  type ProfileId,
  type SavedDestination,
  WEATHER_SNAPSHOT,
} from "@/lib/mausam";

const COLORS = {
  midnight: "#0B1F33",
  sky: "#123A5A",
  teal: "#2B6F8A",
  mist: "#F8FBFC",
  cloud: "#E9F2F4",
  text: "#10212E",
  muted: "#61727C",
  border: "#D8E4E8",
  amber: "#F3B562",
  coral: "#D96C5F",
  green: "#55A77B",
  white: "#FFFFFF",
};

const TONE_COLORS: Record<Metric["tone"], { background: string; icon: string; accent: string }> = {
  blue: { background: "#EAF3F7", icon: COLORS.sky, accent: COLORS.sky },
  teal: { background: "#E6F4F2", icon: COLORS.teal, accent: COLORS.teal },
  amber: { background: "#FFF3DF", icon: "#B96F16", accent: COLORS.amber },
  green: { background: "#E8F4EC", icon: "#2F7C58", accent: COLORS.green },
  coral: { background: "#FBEAE7", icon: "#B75046", accent: COLORS.coral },
};

type Detail = { title: string; eyebrow: string; body: string; icon: Metric["icon"]; tone: Metric["tone"] } | null;

function IconButton({ name, label, onPress, badge }: { name: string; label: string; onPress: () => void; badge?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
    >
      <IconSymbol name={name} size={21} color={COLORS.text} />
      {badge ? <View style={styles.badgeDot} /> : null}
    </Pressable>
  );
}

function MetricCard({ metric, onPress }: { metric: Metric; onPress: (metric: Metric) => void }) {
  const tone = TONE_COLORS[metric.tone];
  const unavailable = metric.value === "—" || metric.value.toLowerCase() === "unavailable";
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${metric.label}, ${metric.value}. ${metric.detail}`}
      onPress={() => onPress(metric)}
      style={({ pressed }) => [styles.metricCard, { backgroundColor: tone.background }, pressed && styles.pressed]}
    >
      <View style={[styles.metricIcon, { backgroundColor: COLORS.white }]}>
        <IconSymbol name={metric.icon} size={17} color={tone.icon} />
      </View>
      <Text style={styles.metricLabel}>{metric.label}</Text>
      <Text style={[styles.metricValue, unavailable && styles.metricUnavailable]}>{unavailable ? "Not available" : metric.value}</Text>
      <Text style={styles.metricDetail} numberOfLines={1}>{metric.detail}</Text>
    </Pressable>
  );
}

function SectionHeading({ title, action, onPress }: { title: string; action?: string; onPress?: () => void }) {
  return (
    <View style={styles.sectionHeading}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action && onPress ? (
        <Pressable accessibilityRole="button" accessibilityLabel={action} onPress={onPress} style={({ pressed }) => pressed && styles.pressed}>
          <Text style={styles.sectionAction}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

function DestinationCard({ destination, active, onPress }: { destination: SavedDestination; active: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${destination.city}, ${destination.temperature}, ${destination.condition}`}
      onPress={onPress}
      style={({ pressed }) => [styles.destinationCard, active && styles.destinationActive, pressed && styles.pressed]}
    >
      <View style={styles.destinationTopLine}>
        <Text style={styles.destinationCity}>{destination.city}</Text>
        {active ? <View style={styles.activePill}><Text style={styles.activePillText}>Active</Text></View> : null}
      </View>
      <Text style={styles.destinationRegion}>{destination.region}</Text>
      <View style={styles.destinationWeather}>
        <IconSymbol name={destination.icon} size={22} color={COLORS.sky} />
        <Text style={styles.destinationTemperature}>{destination.temperature}</Text>
      </View>
      <Text style={styles.destinationCondition}>{destination.condition}</Text>
      {destination.alert ? <Text style={styles.destinationAlert}>{destination.alert}</Text> : null}
    </Pressable>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const [profile, setProfile] = useState<ProfileId>(DEFAULT_PROFILE);
  const [destinations, setDestinations] = useState<SavedDestination[]>(DEFAULT_SAVED_DESTINATIONS);
  const [isLoading, setIsLoading] = useState(true);
  const [detail, setDetail] = useState<Detail>(null);

  const refreshPreferences = useCallback(async () => {
    setIsLoading(true);
    try {
      const [storedProfile, storedDestinations] = await Promise.all([loadPrimaryProfile(), loadSavedDestinations()]);
      setProfile(storedProfile);
      setDestinations(storedDestinations);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useFocusEffect(useCallback(() => {
    refreshPreferences();
  }, [refreshPreferences]));

  const activeProfile = useMemo(() => getProfile(profile), [profile]);
  const profileMetrics = WEATHER_SNAPSHOT.profileMetrics[profile];
  const profileInsight = WEATHER_SNAPSHOT.profileInsights[profile];
  const activeDestination = destinations.find((destination) => destination.city === WEATHER_SNAPSHOT.location);

  const showMetricDetail = (metric: Metric) => {
    setDetail({
      title: `${metric.label}: ${metric.value}`,
      eyebrow: metric.detail,
      body: `This insight is prioritized for your ${activeProfile.label.toLowerCase()} profile. Open the detailed forecast or provider data later for a location-specific breakdown.`,
      icon: metric.icon,
      tone: metric.tone,
    });
  };

  if (isLoading) {
    return (
      <ScreenContainer containerClassName="bg-[#F8FBFC]" className="p-5">
        <View style={styles.loadingState}>
          <View style={styles.loadingIcon}><IconSymbol name="partly-cloudy-day" size={30} color={COLORS.sky} /></View>
          <Text style={styles.loadingTitle}>Reading your sky</Text>
          <Text style={styles.loadingBody}>Bringing your focus and saved places together.</Text>
          <ActivityIndicator color={COLORS.teal} style={styles.loadingSpinner} />
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer containerClassName="bg-[#F8FBFC]" className="p-5">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View>
            <Text style={styles.kicker}>Good morning</Text>
            <Text style={styles.brand}>Mausam</Text>
          </View>
          <View style={styles.headerActions}>
            <IconButton name="notifications" label="Open weather alerts" badge={Boolean(WEATHER_SNAPSHOT.alert)} onPress={() => setDetail(WEATHER_SNAPSHOT.alert ? {
              title: WEATHER_SNAPSHOT.alert.title,
              eyebrow: WEATHER_SNAPSHOT.alert.timing,
              body: WEATHER_SNAPSHOT.alert.body,
              icon: "grain",
              tone: "coral",
            } : null)} />
            <IconButton name="tune" label="Open personalization preferences" onPress={() => router.push("/preferences")} />
          </View>
        </View>

        <Pressable accessibilityRole="button" accessibilityLabel={`Change location. Current location ${WEATHER_SNAPSHOT.location}`} onPress={() => router.push("/saved")} style={({ pressed }) => [styles.locationRow, pressed && styles.pressed]}>
          <IconSymbol name="location-on" size={17} color={COLORS.teal} />
          <Text style={styles.locationText}>{WEATHER_SNAPSHOT.location}</Text>
          <Text style={styles.locationRegion}>{WEATHER_SNAPSHOT.region}</Text>
          <IconSymbol name="chevron-right" size={18} color={COLORS.muted} />
        </Pressable>

        {WEATHER_SNAPSHOT.alert ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${WEATHER_SNAPSHOT.alert.title}. ${WEATHER_SNAPSHOT.alert.timing}`}
            onPress={() => setDetail({ title: WEATHER_SNAPSHOT.alert!.title, eyebrow: WEATHER_SNAPSHOT.alert!.timing, body: WEATHER_SNAPSHOT.alert!.body, icon: "grain", tone: "coral" })}
            style={({ pressed }) => [styles.alertBanner, pressed && styles.pressed]}
          >
            <View style={styles.alertIcon}><IconSymbol name="grain" size={19} color={COLORS.coral} /></View>
            <View style={styles.alertCopy}>
              <View style={styles.alertTitleRow}><Text style={styles.alertTitle}>{WEATHER_SNAPSHOT.alert.title}</Text><Text style={styles.alertTiming}>{WEATHER_SNAPSHOT.alert.timing}</Text></View>
              <Text style={styles.alertBody} numberOfLines={2}>Plan around heavy rain and gusty winds.</Text>
            </View>
            <IconSymbol name="chevron-right" size={19} color={COLORS.coral} />
          </Pressable>
        ) : null}

        <View style={styles.heroCard}>
          <View style={styles.heroGlowOne} />
          <View style={styles.heroGlowTwo} />
          <View style={styles.heroTopLine}>
            <View>
              <Text style={styles.heroEyebrow}>Right now in {WEATHER_SNAPSHOT.location}</Text>
              <Text style={styles.heroCondition}>{WEATHER_SNAPSHOT.condition}</Text>
            </View>
            <View style={styles.heroIconWrap}><IconSymbol name="partly-cloudy-day" size={45} color={COLORS.amber} /></View>
          </View>
          <View style={styles.temperatureRow}>
            <Text style={styles.temperature}>{WEATHER_SNAPSHOT.temperature}</Text>
            <View style={styles.temperatureMeta}>
              <Text style={styles.feelsLike}>{WEATHER_SNAPSHOT.feelsLike}</Text>
              <Text style={styles.highLow}>H {WEATHER_SNAPSHOT.high}  ·  L {WEATHER_SNAPSHOT.low}</Text>
            </View>
          </View>
          <Text style={styles.heroSummary}>{WEATHER_SNAPSHOT.summary}</Text>
          <View style={styles.heroFooter}><Text style={styles.updated}>{WEATHER_SNAPSHOT.updatedAt}</Text><Text style={styles.demoLabel}>Demo conditions</Text></View>
        </View>

        <View style={styles.profileBar}>
          <View style={styles.profileBarCopy}>
            <Text style={styles.profileBarLabel}>Your focus</Text>
            <Text style={styles.profileBarValue}>{activeProfile.label}</Text>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Change your weather focus" onPress={() => router.push("/preferences")} style={({ pressed }) => [styles.changeFocusButton, pressed && styles.pressed]}>
            <Text style={styles.changeFocusText}>Change</Text>
            <IconSymbol name="chevron-right" size={16} color={COLORS.sky} />
          </Pressable>
        </View>

        <SectionHeading title="Your conditions" action="See all" onPress={() => router.push("/preferences")} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.metricRow}>
          {profileMetrics.map((metric) => <MetricCard key={metric.label} metric={metric} onPress={showMetricDetail} />)}
        </ScrollView>

        <Pressable accessibilityRole="button" accessibilityLabel={`${profileInsight.title}. ${profileInsight.body}`} onPress={() => setDetail({ title: profileInsight.title, eyebrow: profileInsight.eyebrow, body: profileInsight.body, icon: profileInsight.icon, tone: profileInsight.tone })} style={({ pressed }) => [styles.recommendationCard, pressed && styles.pressed]}>
          <View style={[styles.recommendationIcon, { backgroundColor: TONE_COLORS[profileInsight.tone].background }]}><IconSymbol name={profileInsight.icon} size={22} color={TONE_COLORS[profileInsight.tone].icon} /></View>
          <View style={styles.recommendationCopy}>
            <Text style={styles.recommendationEyebrow}>{profileInsight.eyebrow}</Text>
            <Text style={styles.recommendationTitle}>{profileInsight.title}</Text>
            <Text style={styles.recommendationBody} numberOfLines={2}>{profileInsight.body}</Text>
            <View style={styles.detailsLink}><Text style={styles.detailsLinkText}>View details</Text><IconSymbol name="arrow-forward" size={16} color={COLORS.sky} /></View>
          </View>
        </Pressable>

        <SectionHeading title="Today" action="Full forecast" onPress={() => setDetail({ title: "Today’s forecast", eyebrow: "Hourly and daily outlook", body: "The full forecast view will connect to a live weather provider in the next phase. For now, use the hourly strip and five-day preview to plan your day.", icon: "wb-sunny", tone: "blue" })} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hourlyRow}>
          {WEATHER_SNAPSHOT.hourly.map((point) => (
            <View key={point.time} style={[styles.hourCard, point.time === "Now" && styles.hourCardActive]}>
              <Text style={[styles.hourTime, point.time === "Now" && styles.hourTimeActive]}>{point.time}</Text>
              <IconSymbol name={point.icon} size={22} color={point.time === "Now" ? COLORS.white : COLORS.sky} />
              <Text style={[styles.hourTemp, point.time === "Now" && styles.hourTempActive]}>{point.temperature}</Text>
              <Text style={[styles.hourRain, point.time === "Now" && styles.hourRainActive]}>{point.precipitation}</Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.dailyCard}>
          {WEATHER_SNAPSHOT.daily.map((day, index) => (
            <View key={day.day} style={[styles.dailyRow, index < WEATHER_SNAPSHOT.daily.length - 1 && styles.dailyDivider]}>
              <Text style={styles.dailyDay}>{day.day}</Text>
              <IconSymbol name={day.icon} size={20} color={day.day === "Today" ? COLORS.amber : COLORS.sky} />
              <Text style={styles.dailyPrecipitation}>{day.precipitation} rain</Text>
              <Text style={styles.dailyHigh}>{day.high}</Text>
              <Text style={styles.dailyLow}>{day.low}</Text>
            </View>
          ))}
        </View>

        <SectionHeading title="Saved places" action="Manage" onPress={() => router.push("/saved")} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.destinationsRow}>
          {destinations.map((destination) => <DestinationCard key={destination.id} destination={destination} active={destination.city === WEATHER_SNAPSHOT.location || destination.id === activeDestination?.id} onPress={() => router.push("/saved")} />)}
          <Pressable accessibilityRole="button" accessibilityLabel="Add a saved place" onPress={() => router.push("/saved")} style={({ pressed }) => [styles.addDestination, pressed && styles.pressed]}>
            <View style={styles.addIcon}><IconSymbol name="add" size={21} color={COLORS.sky} /></View>
            <Text style={styles.addTitle}>Add place</Text>
            <Text style={styles.addBody}>Plan for somewhere new</Text>
          </Pressable>
        </ScrollView>
      </ScrollView>

      <Modal visible={Boolean(detail)} transparent animationType="fade" onRequestClose={() => setDetail(null)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            {detail ? (
              <>
                <View style={styles.modalHeader}>
                  <View style={[styles.modalIcon, { backgroundColor: TONE_COLORS[detail.tone].background }]}><IconSymbol name={detail.icon} size={23} color={TONE_COLORS[detail.tone].icon} /></View>
                  <Pressable accessibilityRole="button" accessibilityLabel="Close detail" onPress={() => setDetail(null)} style={({ pressed }) => [styles.closeButton, pressed && styles.pressed]}><IconSymbol name="close" size={22} color={COLORS.muted} /></Pressable>
                </View>
                <Text style={styles.modalEyebrow}>{detail.eyebrow}</Text>
                <Text style={styles.modalTitle}>{detail.title}</Text>
                <Text style={styles.modalBody}>{detail.body}</Text>
                <Pressable accessibilityRole="button" accessibilityLabel="Close detail" onPress={() => setDetail(null)} style={({ pressed }) => [styles.modalDone, pressed && styles.pressed]}><Text style={styles.modalDoneText}>Got it</Text></Pressable>
              </>
            ) : null}
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: { paddingBottom: 120, gap: 18 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingTop: 3 },
  kicker: { color: COLORS.muted, fontSize: 13, fontWeight: "600", letterSpacing: 0.3 },
  brand: { color: COLORS.text, fontSize: 30, lineHeight: 34, fontWeight: "800", letterSpacing: -0.8 },
  headerActions: { flexDirection: "row", gap: 9 },
  iconButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: COLORS.white, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: COLORS.border, position: "relative" },
  badgeDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.coral, position: "absolute", right: 8, top: 7, borderWidth: 1.5, borderColor: COLORS.white },
  locationRow: { flexDirection: "row", alignItems: "center", gap: 7, minHeight: 30 },
  locationText: { color: COLORS.text, fontSize: 15, fontWeight: "700" },
  locationRegion: { color: COLORS.muted, fontSize: 13, flex: 1 },
  alertBanner: { flexDirection: "row", alignItems: "center", gap: 11, padding: 13, backgroundColor: "#FBEAE7", borderColor: "#F2C9C3", borderWidth: 1, borderRadius: 16 },
  alertIcon: { width: 33, height: 33, borderRadius: 11, backgroundColor: COLORS.white, alignItems: "center", justifyContent: "center" },
  alertCopy: { flex: 1, gap: 3 },
  alertTitleRow: { flexDirection: "row", alignItems: "center", gap: 7, flexWrap: "wrap" },
  alertTitle: { color: "#943F38", fontSize: 14, fontWeight: "800" },
  alertTiming: { color: "#A6655F", fontSize: 11, fontWeight: "600" },
  alertBody: { color: "#9C5750", fontSize: 12, lineHeight: 17 },
  heroCard: { minHeight: 212, overflow: "hidden", borderRadius: 25, padding: 20, backgroundColor: COLORS.midnight },
  heroGlowOne: { position: "absolute", width: 220, height: 220, borderRadius: 110, backgroundColor: "#1F5674", opacity: 0.55, right: -62, top: -78 },
  heroGlowTwo: { position: "absolute", width: 140, height: 140, borderRadius: 70, backgroundColor: "#8C6A3A", opacity: 0.28, right: 50, bottom: -93 },
  heroTopLine: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  heroEyebrow: { color: "#B9D0DA", fontSize: 12, fontWeight: "600", letterSpacing: 0.3 },
  heroCondition: { color: COLORS.white, fontSize: 17, fontWeight: "700", marginTop: 5 },
  heroIconWrap: { width: 58, height: 58, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.12)", alignItems: "center", justifyContent: "center" },
  temperatureRow: { flexDirection: "row", alignItems: "flex-end", gap: 14, marginTop: 8 },
  temperature: { color: COLORS.white, fontSize: 64, lineHeight: 70, fontWeight: "800", letterSpacing: -2.8 },
  temperatureMeta: { paddingBottom: 8, gap: 4 },
  feelsLike: { color: "#D7E6EB", fontSize: 13, fontWeight: "600" },
  highLow: { color: "#9CB8C5", fontSize: 12, fontWeight: "600" },
  heroSummary: { color: "#D7E6EB", fontSize: 13, lineHeight: 19, marginTop: 3, maxWidth: 300 },
  heroFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 15 },
  updated: { color: "#8CAAB8", fontSize: 11, fontWeight: "600" },
  demoLabel: { color: "#7FA1B0", fontSize: 10, fontWeight: "700", textTransform: "uppercase", letterSpacing: 0.7 },
  profileBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 4 },
  profileBarCopy: { gap: 2 },
  profileBarLabel: { color: COLORS.muted, fontSize: 11, fontWeight: "700", textTransform: "uppercase", letterSpacing: 0.8 },
  profileBarValue: { color: COLORS.text, fontSize: 16, fontWeight: "800" },
  changeFocusButton: { flexDirection: "row", alignItems: "center", gap: 3, paddingHorizontal: 11, paddingVertical: 8, borderRadius: 14, backgroundColor: "#EAF3F7" },
  changeFocusText: { color: COLORS.sky, fontSize: 12, fontWeight: "800" },
  sectionHeading: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 2 },
  sectionTitle: { color: COLORS.text, fontSize: 19, lineHeight: 24, fontWeight: "800", letterSpacing: -0.3 },
  sectionAction: { color: COLORS.sky, fontSize: 12, fontWeight: "800" },
  metricRow: { gap: 10, paddingRight: 5 },
  metricCard: { width: 128, minHeight: 143, borderRadius: 18, padding: 13, justifyContent: "space-between" },
  metricIcon: { width: 32, height: 32, borderRadius: 11, alignItems: "center", justifyContent: "center", marginBottom: 7 },
  metricLabel: { color: COLORS.muted, fontSize: 11, fontWeight: "700" },
  metricValue: { color: COLORS.text, fontSize: 18, lineHeight: 22, fontWeight: "800", marginTop: 2 },
  metricDetail: { color: COLORS.muted, fontSize: 11, lineHeight: 15, marginTop: 2 },
  recommendationCard: { flexDirection: "row", gap: 13, padding: 16, borderRadius: 21, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border },
  recommendationIcon: { width: 42, height: 42, borderRadius: 15, alignItems: "center", justifyContent: "center" },
  recommendationCopy: { flex: 1, gap: 3 },
  recommendationEyebrow: { color: COLORS.teal, fontSize: 11, fontWeight: "800", textTransform: "uppercase", letterSpacing: 0.7 },
  recommendationTitle: { color: COLORS.text, fontSize: 17, fontWeight: "800", lineHeight: 22 },
  recommendationBody: { color: COLORS.muted, fontSize: 12, lineHeight: 18, marginTop: 2 },
  detailsLink: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 5 },
  detailsLinkText: { color: COLORS.sky, fontSize: 12, fontWeight: "800" },
  hourlyRow: { gap: 8, paddingRight: 4 },
  hourCard: { width: 65, minHeight: 108, borderRadius: 18, paddingVertical: 12, alignItems: "center", justifyContent: "space-between", backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border },
  hourCardActive: { backgroundColor: COLORS.sky, borderColor: COLORS.sky },
  hourTime: { color: COLORS.muted, fontSize: 11, fontWeight: "700" },
  hourTimeActive: { color: "#B8D9E5" },
  hourTemp: { color: COLORS.text, fontSize: 15, fontWeight: "800" },
  hourTempActive: { color: COLORS.white },
  hourRain: { color: COLORS.teal, fontSize: 11, fontWeight: "800" },
  hourRainActive: { color: COLORS.amber },
  dailyCard: { paddingHorizontal: 15, borderRadius: 20, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border },
  dailyRow: { flexDirection: "row", alignItems: "center", minHeight: 47, gap: 10 },
  dailyDivider: { borderBottomWidth: 1, borderBottomColor: "#EEF3F5" },
  dailyDay: { color: COLORS.text, width: 43, fontSize: 13, fontWeight: "800" },
  dailyPrecipitation: { color: COLORS.muted, flex: 1, fontSize: 11, fontWeight: "600" },
  dailyHigh: { color: COLORS.text, width: 30, textAlign: "right", fontSize: 13, fontWeight: "800" },
  dailyLow: { color: COLORS.muted, width: 30, textAlign: "right", fontSize: 13, fontWeight: "700" },
  destinationsRow: { gap: 10, paddingRight: 5 },
  destinationCard: { width: 158, minHeight: 144, padding: 14, borderRadius: 18, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border },
  destinationActive: { borderColor: "#A9C8D5", backgroundColor: "#F1F8FA" },
  destinationTopLine: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  destinationCity: { color: COLORS.text, fontSize: 15, fontWeight: "800" },
  activePill: { backgroundColor: "#D9EEE4", borderRadius: 8, paddingHorizontal: 6, paddingVertical: 3 },
  activePillText: { color: "#2F7C58", fontSize: 9, fontWeight: "800" },
  destinationRegion: { color: COLORS.muted, fontSize: 10, marginTop: 3 },
  destinationWeather: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 13 },
  destinationTemperature: { color: COLORS.text, fontSize: 22, fontWeight: "800" },
  destinationCondition: { color: COLORS.muted, fontSize: 12, fontWeight: "600", marginTop: 1 },
  destinationAlert: { color: "#B75046", fontSize: 10, fontWeight: "800", marginTop: 7 },
  addDestination: { width: 142, minHeight: 144, padding: 14, borderRadius: 18, borderWidth: 1.5, borderStyle: "dashed", borderColor: "#A9C8D5", backgroundColor: "#F1F8FA", justifyContent: "center" },
  addIcon: { width: 34, height: 34, borderRadius: 12, alignItems: "center", justifyContent: "center", backgroundColor: COLORS.white, marginBottom: 10 },
  addTitle: { color: COLORS.sky, fontSize: 14, fontWeight: "800" },
  addBody: { color: COLORS.muted, fontSize: 11, lineHeight: 16, marginTop: 3 },
  pressed: { opacity: 0.72 },
  metricUnavailable: { fontSize: 13 },
  loadingState: { flex: 1, alignItems: "center", justifyContent: "center", paddingBottom: 90 },
  loadingIcon: { width: 68, height: 68, borderRadius: 23, backgroundColor: "#EAF3F7", alignItems: "center", justifyContent: "center" },
  loadingTitle: { color: COLORS.text, fontSize: 20, fontWeight: "800", marginTop: 18 },
  loadingBody: { color: COLORS.muted, fontSize: 13, lineHeight: 19, textAlign: "center", maxWidth: 240, marginTop: 5 },
  loadingSpinner: { marginTop: 18 },
  modalBackdrop: { flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(11,31,51,0.42)" },
  modalCard: { backgroundColor: COLORS.mist, borderTopLeftRadius: 26, borderTopRightRadius: 26, padding: 22, paddingBottom: 34, minHeight: 275 },
  modalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  modalIcon: { width: 48, height: 48, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  closeButton: { width: 38, height: 38, borderRadius: 19, backgroundColor: COLORS.white, alignItems: "center", justifyContent: "center" },
  modalEyebrow: { color: COLORS.teal, fontSize: 11, textTransform: "uppercase", letterSpacing: 0.8, fontWeight: "800", marginTop: 21 },
  modalTitle: { color: COLORS.text, fontSize: 24, lineHeight: 29, fontWeight: "800", marginTop: 5 },
  modalBody: { color: COLORS.muted, fontSize: 14, lineHeight: 21, marginTop: 9 },
  modalDone: { backgroundColor: COLORS.sky, borderRadius: 16, minHeight: 48, alignItems: "center", justifyContent: "center", marginTop: 22 },
  modalDoneText: { color: COLORS.white, fontSize: 14, fontWeight: "800" },
});
