import { useState, useEffect } from 'react';
import type { Device, DeviceProfile } from '../types/Device';

const mockDevices: Device[] = [
  {
    id: '1',
    name: 'iPhone 14',
    type: 'Mobile',
    status: 'Active',
    lastSeen: '2 minutes ago',
    model: 'iPhone 14',
    os: 'iOS 17.0'
  },
  {
    id: '2',
    name: 'Pixel 7 pro',
    type: 'Mobile',
    status: 'Inactive',
    lastSeen: '1 hour ago',
    model: 'Pixel 7 Pro',
    os: 'Android 14'
  }
];

export function useDevices() {
  const [devices, setDevices] = useState<Device[]>(mockDevices);
  const [loading, setLoading] = useState(false);

  const addDevice = (device: Omit<Device, 'id'>) => {
    const newDevice: Device = {
      ...device,
      id: Math.random().toString(36).substr(2, 9)
    };
    setDevices(prev => [...prev, newDevice]);
  };

  const removeDevice = (deviceId: string) => {
    setDevices(prev => prev.filter(device => device.id !== deviceId));
  };

  const updateDevice = (deviceId: string, updates: Partial<Device>) => {
    setDevices(prev => 
      prev.map(device => 
        device.id === deviceId ? { ...device, ...updates } : device
      )
    );
  };

  return {
    devices,
    loading,
    addDevice,
    removeDevice,
    updateDevice
  };
}

export function useDeviceProfiles() {
  const [profiles, setProfiles] = useState<DeviceProfile[]>([]);
  const [loading, setLoading] = useState(false);

  const createProfile = (profile: Omit<DeviceProfile, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newProfile: DeviceProfile = {
      ...profile,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setProfiles(prev => [...prev, newProfile]);
  };

  const updateProfile = (profileId: string, updates: Partial<DeviceProfile>) => {
    setProfiles(prev =>
      prev.map(profile =>
        profile.id === profileId 
          ? { ...profile, ...updates, updatedAt: new Date().toISOString() }
          : profile
      )
    );
  };

  const deleteProfile = (profileId: string) => {
    setProfiles(prev => prev.filter(profile => profile.id !== profileId));
  };

  return {
    profiles,
    loading,
    createProfile,
    updateProfile,
    deleteProfile
  };
}
