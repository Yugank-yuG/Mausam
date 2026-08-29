import AsyncStorage from "@react-native-async-storage/async-storage";

export type ProfileId =
  | "health"
  | "fitness"
  | "beach"
  | "travel"
  | "family"
  | "garden"
  | "commute"
  | "events";

export type WeatherIcon =
  | "wb-sunny"
  | "partly-cloudy-day"
  | "cloud"
  | "grain"
  | "ac-unit"
  | "waves"
  | "air"
  | "visibility"
  | "water-drop"
  | "directions-run"
  | "flight-takeoff"
  | "family-restroom"
  | "yard"
  | "directions-car"
  | "celebration";

export type Metric = {
  label: string;
  value: string;
  detail: string;
  icon: WeatherIcon;
  tone: "blue" | "teal" | "amber" | "green" | "coral";
};

export type HourlyPoint = {
  time: string;
  icon: WeatherIcon;
  temperature: string;
  precipitation: string;
};

export type DailyPoint = {
  day: string;
  icon: WeatherIcon;
  high: string;
  low: string;
  precipitation: string;
};

export type Alert = {
  severity: "watch" | "warning";
  title: string;
  timing: string;
  body: string;
  action: string;
};

export type SavedDestination = {
  id: string;
  city: string;
  region: string;
  temperature: string;
  condition: string;
  icon: WeatherIcon;
  alert?: string;
};

export type WeatherSnapshot = {
  location: string;
  region: string;
  updatedAt: string;
  temperature: string;
  condition: string;
  feelsLike: string;
  high: string;
  low: string;
  summary: string;
  alert?: Alert;
  hourly: HourlyPoint[];
  daily: DailyPoint[];
  baseMetrics: Metric[];
  profileMetrics: Record<ProfileId, Metric[]>;
  profileInsights: Record<ProfileId, { eyebrow: string; title: string; body: string; icon: WeatherIcon; tone: Metric["tone"] }>;
};

export const PROFILE_OPTIONS: Array<{ id: ProfileId; label: string; shortLabel: string; icon: WeatherIcon; description: string }> = [
  { id: "health", label: "Health & allergies", shortLabel: "Health", icon: "air", description: "AQI, pollen, humidity and UV" },
  { id: "fitness", label: "Outdoor fitness", shortLabel: "Fitness", icon: "directions-run", description: "Run windows, wind and heat" },
  { id: "beach", label: "Beach & surfing", shortLabel: "Beach", icon: "waves", description: "Tides, swell and water temperature" },
  { id: "travel", label: "Travel", shortLabel: "Travel", icon: "flight-takeoff", description: "Destinations, alerts and packing" },
  { id: "family", label: "Parents & families", shortLabel: "Family", icon: "family-restroom", description: "School commute and rain timing" },
  { id: "garden", label: "Agriculture & gardening", shortLabel: "Garden", icon: "yard", description: "Soil moisture, frost and rain" },
  { id: "commute", label: "Commuting", shortLabel: "Commute", icon: "directions-car", description: "Visibility, traffic and fog" },
  { id: "events", label: "Events", shortLabel: "Events", icon: "celebration", description: "Rain odds and comfort windows" },
];

export const DEFAULT_PROFILE: ProfileId = "fitness";
export const PROFILE_STORAGE_KEY = "mausam.primaryProfile";
export const SAVED_STORAGE_KEY = "mausam.savedDestinations";

export const DEFAULT_SAVED_DESTINATIONS: SavedDestination[] = [
  { id: "london", city: "London", region: "United Kingdom", temperature: "16°", condition: "Light rain", icon: "grain", alert: "Rain later" },
  { id: "goa", city: "Goa", region: "India", temperature: "29°", condition: "Sunny", icon: "wb-sunny" },
  { id: "singapore", city: "Singapore", region: "Singapore", temperature: "31°", condition: "Cloudy", icon: "partly-cloudy-day" },
];

const profileInsights = {
  health: { eyebrow: "For your breathing", title: "Air is comfortable", body: "AQI is low and pollen is easing after 6 PM. A good window for a walk is opening.", icon: "air" as WeatherIcon, tone: "green" as const },
  fitness: { eyebrow: "For your next run", title: "Best window: 6:30–8:00 AM", body: "Cooler air, low wind and a 10% chance of rain make this your easiest outdoor slot.", icon: "directions-run" as WeatherIcon, tone: "blue" as const },
  beach: { eyebrow: "For the shoreline", title: "High tide at 2:10 PM", body: "Moderate swell and warm water. Check the lifeguard flag before entering.", icon: "waves" as WeatherIcon, tone: "teal" as const },
  travel: { eyebrow: "For your next trip", title: "Pack a light raincoat", body: "London has a 60% chance of showers tomorrow afternoon. Your saved destinations are calm otherwise.", icon: "flight-takeoff" as WeatherIcon, tone: "amber" as const },
  family: { eyebrow: "For school pickup", title: "Dry until 3:30 PM", body: "A brief shower may arrive after the afternoon commute. Visibility is good for the morning route.", icon: "family-restroom" as WeatherIcon, tone: "green" as const },
  garden: { eyebrow: "For your garden", title: "Watering can wait", body: "Soil moisture is healthy and rain is likely overnight. Cover tender plants before the cold front.", icon: "yard" as WeatherIcon, tone: "green" as const },
  commute: { eyebrow: "For your commute", title: "Leave 15 minutes earlier", body: "Low cloud may reduce visibility on the north route between 7:00 and 8:30 AM.", icon: "directions-car" as WeatherIcon, tone: "amber" as const },
  events: { eyebrow: "For your gathering", title: "Comfortable after 5 PM", body: "Rain odds fall to 15% and the evening comfort index reaches 8.4 out of 10.", icon: "celebration" as WeatherIcon, tone: "blue" as const },
};

export const WEATHER_SNAPSHOT: WeatherSnapshot = {
  location: "Bengaluru",
  region: "Karnataka, India",
  updatedAt: "Updated 8 min ago",
  temperature: "24°",
  condition: "Partly cloudy",
  feelsLike: "Feels like 25°",
  high: "27°",
  low: "19°",
  summary: "Comfortable now, with a breezy evening ahead.",
  alert: {
    severity: "watch",
    title: "Heavy rain watch",
    timing: "Today, 5:00–8:00 PM",
    body: "A fast-moving storm may bring intense rain and gusty winds across the city this evening.",
    action: "Plan indoor travel after 5 PM and allow extra time on the road.",
  },
  hourly: [
    { time: "Now", icon: "partly-cloudy-day", temperature: "24°", precipitation: "10%" },
    { time: "10 AM", icon: "partly-cloudy-day", temperature: "25°", precipitation: "10%" },
    { time: "12 PM", icon: "wb-sunny", temperature: "26°", precipitation: "15%" },
    { time: "2 PM", icon: "cloud", temperature: "26°", precipitation: "25%" },
    { time: "4 PM", icon: "grain", temperature: "23°", precipitation: "60%" },
    { time: "6 PM", icon: "grain", temperature: "21°", precipitation: "70%" },
  ],
  daily: [
    { day: "Today", icon: "partly-cloudy-day", high: "27°", low: "19°", precipitation: "60%" },
    { day: "Tue", icon: "grain", high: "25°", low: "18°", precipitation: "55%" },
    { day: "Wed", icon: "cloud", high: "26°", low: "18°", precipitation: "30%" },
    { day: "Thu", icon: "wb-sunny", high: "28°", low: "19°", precipitation: "15%" },
    { day: "Fri", icon: "wb-sunny", high: "29°", low: "20°", precipitation: "10%" },
  ],
  baseMetrics: [
    { label: "Wind", value: "14 km/h", detail: "SW · gentle", icon: "air", tone: "blue" },
    { label: "Humidity", value: "68%", detail: "Comfortable", icon: "water-drop", tone: "teal" },
  ],
  profileMetrics: {
    health: [
      { label: "AQI", value: "42", detail: "Good · low risk", icon: "air", tone: "green" },
      { label: "Pollen", value: "Low", detail: "Grass easing", icon: "yard", tone: "teal" },
      { label: "UV index", value: "6", detail: "High · use SPF", icon: "wb-sunny", tone: "amber" },
      { label: "Humidity", value: "68%", detail: "Skin-friendly", icon: "water-drop", tone: "blue" },
    ],
    fitness: [
      { label: "Best run", value: "6:30 AM", detail: "Cool + calm", icon: "directions-run", tone: "blue" },
      { label: "Wind", value: "14 km/h", detail: "Gentle SW", icon: "air", tone: "teal" },
      { label: "Sunrise", value: "5:58 AM", detail: "Sunset 6:32 PM", icon: "wb-sunny", tone: "amber" },
      { label: "Heat alert", value: "None", detail: "Comfortable", icon: "ac-unit", tone: "green" },
    ],
    beach: [
      { label: "Wave height", value: "1.2 m", detail: "Moderate swell", icon: "waves", tone: "teal" },
      { label: "Water temp", value: "28°", detail: "Warm", icon: "water-drop", tone: "blue" },
      { label: "Next high tide", value: "2:10 PM", detail: "Low tide 8:05 PM", icon: "waves", tone: "amber" },
      { label: "Sea state", value: "Good", detail: "Check flags", icon: "wb-sunny", tone: "green" },
    ],
    travel: [
      { label: "London", value: "16°", detail: "Rain later", icon: "grain", tone: "amber" },
      { label: "Goa", value: "29°", detail: "Sunny", icon: "wb-sunny", tone: "green" },
      { label: "Flight risk", value: "Low", detail: "No major alerts", icon: "flight-takeoff", tone: "blue" },
      { label: "Packing", value: "Raincoat", detail: "For London", icon: "grain", tone: "teal" },
    ],
    family: [
      { label: "Pickup", value: "Dry", detail: "Until 3:30 PM", icon: "family-restroom", tone: "green" },
      { label: "Rain chance", value: "60%", detail: "After school", icon: "grain", tone: "amber" },
      { label: "Visibility", value: "Good", detail: "8 km", icon: "visibility", tone: "blue" },
      { label: "UV index", value: "6", detail: "Hat + SPF", icon: "wb-sunny", tone: "amber" },
    ],
    garden: [
      { label: "Soil moisture", value: "62%", detail: "Healthy", icon: "water-drop", tone: "green" },
      { label: "Rain next 24h", value: "12 mm", detail: "Likely overnight", icon: "grain", tone: "blue" },
      { label: "Frost risk", value: "Low", detail: "Tonight", icon: "ac-unit", tone: "teal" },
      { label: "Planting", value: "Greens", detail: "Good this week", icon: "yard", tone: "green" },
    ],
    commute: [
      { label: "Visibility", value: "8 km", detail: "Good now", icon: "visibility", tone: "blue" },
      { label: "Traffic", value: "+15 min", detail: "North route", icon: "directions-car", tone: "amber" },
      { label: "Fog risk", value: "Low", detail: "Until 9 AM", icon: "cloud", tone: "teal" },
      { label: "Storm risk", value: "Watch", detail: "After 5 PM", icon: "grain", tone: "coral" },
    ],
    events: [
      { label: "Comfort", value: "8.4/10", detail: "After 5 PM", icon: "celebration", tone: "green" },
      { label: "Rain chance", value: "15%", detail: "Evening", icon: "grain", tone: "blue" },
      { label: "Wind", value: "10 km/h", detail: "Light breeze", icon: "air", tone: "teal" },
      { label: "Sunset", value: "6:32 PM", detail: "Golden hour 5:50", icon: "wb-sunny", tone: "amber" },
    ],
  },
  profileInsights,
};

export async function loadPrimaryProfile(): Promise<ProfileId> {
  try {
    const stored = await AsyncStorage.getItem(PROFILE_STORAGE_KEY);
    return PROFILE_OPTIONS.some((profile) => profile.id === stored) ? (stored as ProfileId) : DEFAULT_PROFILE;
  } catch {
    return DEFAULT_PROFILE;
  }
}

export async function savePrimaryProfile(profile: ProfileId) {
  await AsyncStorage.setItem(PROFILE_STORAGE_KEY, profile);
}

export async function loadSavedDestinations(): Promise<SavedDestination[]> {
  try {
    const stored = await AsyncStorage.getItem(SAVED_STORAGE_KEY);
    if (!stored) return DEFAULT_SAVED_DESTINATIONS;
    const parsed = JSON.parse(stored) as SavedDestination[];
    return Array.isArray(parsed) ? parsed : DEFAULT_SAVED_DESTINATIONS;
  } catch {
    return DEFAULT_SAVED_DESTINATIONS;
  }
}

export async function saveSavedDestinations(destinations: SavedDestination[]) {
  await AsyncStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(destinations));
}

export function getProfile(profileId: ProfileId) {
  return PROFILE_OPTIONS.find((profile) => profile.id === profileId) ?? PROFILE_OPTIONS[1];
}
