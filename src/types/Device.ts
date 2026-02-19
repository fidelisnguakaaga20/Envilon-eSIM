export interface Device {
  id: string;
  name: string;
  type: string;
  status: 'Active' | 'Inactive';
  lastSeen?: string;
  model?: string;
  os?: string;

  // optional extras
  catalogId?: string;
  brand?: string;
  year?: number;
  esimSupported?: boolean;
}

export interface DeviceProfile {
  id: string;
  deviceId: string;
  profileName: string;
  settings: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}