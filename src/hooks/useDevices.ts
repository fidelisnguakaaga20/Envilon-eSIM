import { useEffect, useState } from "react";
import type { Device, DeviceProfile } from "../types/Device";

const DEVICES_KEY = "devices";

/**
 * OPTIONAL: use these as seed data only if there is NOTHING in localStorage yet.
 * If you want new users to ALWAYS start from 0 devices, set this to [].
 */
const mockDevices: Device[] = [
  {
    id: "1",
    name: "iPhone 14",
    type: "Mobile",
    status: "Active",
    lastSeen: "2 minutes ago",
    model: "iPhone 14",
    os: "iOS 17.0",
  },
  {
    id: "2",
    name: "Pixel 7 pro",
    type: "Mobile",
    status: "Inactive",
    lastSeen: "1 hour ago",
    model: "Pixel 7 Pro",
    os: "Android 14",
  },
];

const safeParse = <T,>(v: string | null): T | null => {
  if (!v) return null;
  try {
    return JSON.parse(v) as T;
  } catch {
    return null;
  }
};

const makeId = () => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `dev_${Date.now()}_${Math.random().toString(16).slice(2)}`;
};

export function useDevices() {
  const [devices, setDevices] = useState<Device[]>(() => {
    const saved = safeParse<Device[]>(localStorage.getItem(DEVICES_KEY));

    // ✅ If localStorage already has devices, use them
    if (Array.isArray(saved)) return saved;

    // ✅ If you want new users to start at 0, return [] instead of mockDevices
    // return [];
    return mockDevices;
  });

  const [loading] = useState(false);

  // ✅ Persist whenever devices change
  useEffect(() => {
    localStorage.setItem(DEVICES_KEY, JSON.stringify(devices));
  }, [devices]);

  const addDevice = (device: Omit<Device, "id">) => {
    const newDevice: Device = {
      ...device,
      id: makeId(),
    };

    setDevices((prev) => [newDevice, ...prev]);
  };

  const removeDevice = (deviceId: string) => {
    setDevices((prev) => prev.filter((device) => device.id !== deviceId));
  };

  const updateDevice = (deviceId: string, updates: Partial<Device>) => {
    setDevices((prev) =>
      prev.map((device) =>
        device.id === deviceId ? { ...device, ...updates } : device
      )
    );
  };

  return {
    devices,
    loading,
    addDevice,
    removeDevice,
    updateDevice,
  };
}

export function useDeviceProfiles() {
  const [profiles, setProfiles] = useState<DeviceProfile[]>([]);
  const [loading] = useState(false);

  const createProfile = (
    profile: Omit<DeviceProfile, "id" | "createdAt" | "updatedAt">
  ) => {
    const newProfile: DeviceProfile = {
      ...profile,
      id: makeId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setProfiles((prev) => [newProfile, ...prev]);
  };

  const updateProfile = (profileId: string, updates: Partial<DeviceProfile>) => {
    setProfiles((prev) =>
      prev.map((profile) =>
        profile.id === profileId
          ? { ...profile, ...updates, updatedAt: new Date().toISOString() }
          : profile
      )
    );
  };

  const deleteProfile = (profileId: string) => {
    setProfiles((prev) => prev.filter((profile) => profile.id !== profileId));
  };

  return {
    profiles,
    loading,
    createProfile,
    updateProfile,
    deleteProfile,
  };
}
