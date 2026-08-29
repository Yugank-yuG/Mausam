# Mausam Mobile Interface Design

## Product direction

Mausam is a calm, action-oriented weather companion. The home screen answers four questions in the first glance: **where am I, what is happening now, what should I do next, and is anything unsafe?** The app supports multiple user intents without turning into a dense dashboard by letting the user select one primary interest and optional secondary interests.

The interface assumes **portrait orientation, one-handed use, and iOS-first interaction patterns**. Content is vertically scrollable; high-priority actions remain near the top; all cards have generous hit areas and clear press feedback.

## Screen list

| Screen | Primary content and functionality |
|---|---|
| Home | Current location, severe alert, current conditions, personalized metrics, recommendation, hourly and daily forecast, profile-specific modules, saved destinations |
| Explore | Location discovery and search entry point; prototype can show a purposeful “coming next” state if full map/search is not yet in scope |
| Saved places | List of saved locations with current conditions, alert status, and active-location selection |
| Preferences | Primary profile and secondary interests, units, and notification preference controls; profile changes update Home immediately |
| Alert detail | Expanded severe-weather warning with affected timing, severity, and acknowledgement/dismiss action |
| Insight detail | Explanation of a metric or recommendation, with context and next action |
| Location picker | Select current location or add/remove a saved destination |

## Home layout

1. **Safe-area header**: “Good morning” greeting, “Mausam” wordmark, active location with chevron, alert bell, and sliders/personality button.
2. **Alert banner**: only visible when a warning exists; amber/red semantic color plus icon and text, never color alone. Tapping opens Alert detail.
3. **Current conditions hero**: atmospheric blue-slate card with weather symbol, temperature, condition, feels-like value, high/low, and one sentence of context.
4. **Profile chip row**: compact horizontally scrolling chips for the active profile and the fastest switch to Preferences.
5. **Quick insights**: two-column cards for the active profile, such as AQI/pollen, UV/humidity, wind/visibility, tide/wave, or comfort index.
6. **Recommendation card**: one larger action card with a clear title, supporting sentence, and “View details” affordance. Examples: “Best window for a run”, “Rain likely during school pickup”, “Pack a raincoat for London”, “Frost risk tonight”.
7. **Today’s outlook**: hourly strip with precipitation probability, then a seven-day compact forecast row.
8. **Profile-specific module**: secondary information card tailored to the selected profile.
9. **Saved destinations**: horizontal destination cards with local conditions, and a trailing “Add place” card.
10. **Bottom tab bar**: Home, Explore, Saved, Preferences. Home is active with a filled house icon.

## Key user flows

### Check conditions and act

1. User opens Home.
2. User reads the active location, current conditions, alert state, and recommendation.
3. User taps the recommendation or a metric card.
4. Insight detail opens with plain-language context and the relevant timing/action.
5. User dismisses the detail and returns to the same scroll position.

### Personalize the dashboard

1. User taps the sliders/personality button or Preferences tab.
2. User selects one primary profile and optional secondary interests.
3. User taps Save or returns using the native back affordance.
4. Home immediately changes the insight cards, recommendation, and profile module order.
5. The selection persists locally for the next session.

### Switch location

1. User taps the current location in the header.
2. Location picker opens with the active location and saved destinations.
3. User taps a destination.
4. Home updates its location label and displayed condition set.
5. User can add a new saved destination or remove a non-active saved destination.

### Respond to a severe alert

1. Alert banner appears above the hero when an alert is active.
2. User taps the banner.
3. Alert detail shows severity, timing, affected conditions, and a concise recommended action.
4. User dismisses the detail; the banner remains until the underlying alert is cleared.

## Personalization content matrix

| Profile | First-priority modules | Recommendation examples |
|---|---|---|
| Health & allergies | AQI, pollen, UV, humidity | “Pollen is high — consider an indoor workout” |
| Outdoor fitness | Sunrise/sunset, wind, heat, precipitation | “Best run window: 6:30–8:00 AM” |
| Beach & surfing | Tide, wave height, water temperature, sea conditions | “High tide at 2:10 PM; moderate swell” |
| Travel | Saved destinations, severe weather, packing | “Carry a raincoat in London” |
| Parents & families | School commute, rain timing, severe warnings | “Light rain around school pickup” |
| Agriculture & gardening | Soil moisture, rainfall, frost, planting | “Protect seedlings tonight: frost risk” |
| Commuting | Visibility, traffic context, fog/storm | “Leave 15 minutes earlier: low visibility” |
| Events | Extended forecast, rain probability, comfort | “Comfortable outdoor window after 5 PM” |

## Color choices

The primary brand palette is inspired by a clear sky before sunrise: `#0B1F33` midnight navy, `#123A5A` weather-card blue, `#2B6F8A` muted teal, `#E9F2F4` cloud white, and `#F8FBFC` mist background. Use `#F3B562` saffron amber for caution, `#D96C5F` coral for severe conditions, and `#55A77B` leaf green for favorable conditions. Primary text uses `#10212E`; secondary text uses `#61727C`; borders use `#D8E4E8`. Dark-mode equivalents should preserve semantic contrast rather than simply invert values.

## Typography and interaction

Use a large, bold temperature treatment, 30–34 pt for the hero value, 20–22 pt for section titles, and 14–16 pt for supporting copy. Keep line height between 1.2 and 1.5 times font size. Use native-feeling rounded cards (16–22 pt radius), subtle borders, and no heavy shadows. Buttons and cards should provide opacity or scale feedback, with haptics reserved for primary actions and toggles.

## Data states

Every weather module must support normal, loading, unavailable, and alert states. Unavailable values use “—” or “Not available” rather than fabricated numbers. Empty saved places use an inviting add-place card. A severe alert uses iconography, label, timing, and action copy together.

## Validation checklist

The design is successful when the first viewport answers location/current conditions/alert/action, each profile feels meaningfully different, content remains legible at small phone widths, no card is hidden behind the notch or tab bar, and every interactive control produces a visible result.
