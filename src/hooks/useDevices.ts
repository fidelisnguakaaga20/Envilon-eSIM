import { useEffect, useState } from "react";
import type { Device, DeviceProfile } from "../types/Device";

const DEVICES_KEY = "devices";

const safeParse = <T,>(value: string | null, fallback: T): T => {
  if (!value) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
};

const persist = (devices: Device[]) => {
  localStorage.setItem(DEVICES_KEY, JSON.stringify(devices));
};

export function useDevices() {
  // ✅ NEW USERS START EMPTY
  const [devices, setDevices] = useState<Device[]>(() => {
    return safeParse<Device[]>(localStorage.getItem(DEVICES_KEY), []);
  });

  const [loading, setLoading] = useState(false);

  // ✅ keep localStorage synced
  useEffect(() => {
    persist(devices);
  }, [devices]);

  // ✅ Add device
  const addDevice = (device: Omit<Device, "id">) => {
    const newDevice: Device = {
      ...device,
      id: crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2, 10),
    };

    setDevices((prev) => {
      // ✅ If you want "only one active device" rule:
      // if the new device is Active, set others to Inactive
      if (newDevice.status === "Active") {
        const deactivated = prev.map((d) => ({ ...d, status: "Inactive" as const }));
        return [...deactivated, newDevice];
      }

      return [...prev, newDevice];
    });
  };

  // ✅ Remove device
  const removeDevice = (deviceId: string) => {
    setDevices((prev) => prev.filter((d) => d.id !== deviceId));
  };

  // ✅ Update device
  const updateDevice = (deviceId: string, updates: Partial<Device>) => {
    setDevices((prev) => {
      // ✅ If setting a device to Active, auto set others to Inactive
      const isActivating = updates.status === "Active";

      return prev.map((device) => {
        if (isActivating && device.id !== deviceId) {
          return { ...device, status: "Inactive" as const };
        }

        if (device.id === deviceId) {
          return { ...device, ...updates };
        }

        return device;
      });
    });
  };

  // ✅ Optional helper: clear all devices (use on logout / new signup if you want)
  const clearDevices = () => {
    localStorage.removeItem(DEVICES_KEY);
    setDevices([]);
  };

  return {
    devices,
    loading,
    addDevice,
    removeDevice,
    updateDevice,
    clearDevices, // optional
  };
}

/** ------------------------------
 * Device profiles (unchanged)
 * ------------------------------ */

export function useDeviceProfiles() {
  const [profiles, setProfiles] = useState<DeviceProfile[]>([]);
  const [loading, setLoading] = useState(false);

  const createProfile = (profile: Omit<DeviceProfile, "id" | "createdAt" | "updatedAt">) => {
    const newProfile: DeviceProfile = {
      ...profile,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setProfiles((prev) => [...prev, newProfile]);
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
