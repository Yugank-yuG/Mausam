import { beforeEach, describe, expect, it, vi } from "vitest";

const storage = new Map<string, string>();

vi.mock("@react-native-async-storage/async-storage", () => ({
  default: {
    getItem: vi.fn(async (key: string) => storage.get(key) ?? null),
    setItem: vi.fn(async (key: string, value: string) => {
      storage.set(key, value);
    }),
  },
}));

import {
  DEFAULT_PROFILE,
  DEFAULT_SAVED_DESTINATIONS,
  getProfile,
  loadPrimaryProfile,
  loadSavedDestinations,
  PROFILE_OPTIONS,
  savePrimaryProfile,
  saveSavedDestinations,
  type SavedDestination,
} from "../lib/mausam";

describe("Mausam personalization", () => {
  beforeEach(() => storage.clear());

  it("has a profile configuration for every audience in the brief", () => {
    expect(PROFILE_OPTIONS).toHaveLength(8);
    expect(PROFILE_OPTIONS.map((profile) => profile.id)).toEqual([
      "health",
      "fitness",
      "beach",
      "travel",
      "family",
      "garden",
      "commute",
      "events",
    ]);
    expect(getProfile(DEFAULT_PROFILE).label).toBe("Outdoor fitness");
  });

  it("persists and reloads the selected primary profile", async () => {
    expect(await loadPrimaryProfile()).toBe(DEFAULT_PROFILE);
    await savePrimaryProfile("travel");
    expect(await loadPrimaryProfile()).toBe("travel");
  });

  it("falls back to the default destinations when storage is empty", async () => {
    expect(await loadSavedDestinations()).toEqual(DEFAULT_SAVED_DESTINATIONS);
  });

  it("round-trips saved destinations without losing fields", async () => {
    const destination: SavedDestination = {
      id: "mumbai",
      city: "Mumbai",
      region: "Maharashtra, India",
      temperature: "28°",
      condition: "Humid",
      icon: "cloud",
    };
    await saveSavedDestinations([destination]);
    expect(await loadSavedDestinations()).toEqual([destination]);
  });
});
