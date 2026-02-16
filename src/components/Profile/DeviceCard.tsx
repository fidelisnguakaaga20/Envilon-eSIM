import React from 'react'
import type { Device } from '../../types/Device';
import { Badge } from '../ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Button } from '../ui/button';
import Phone from '../icon/Phone';
import DotsVertical from '../icon/DotVertical';
import { SubTitle } from '../ui/text';
import { Laptop, Tablet } from 'lucide-react';

interface DeviceCardProps {
  device: Device;
  onViewDetails: (device: Device) => void;
  onRemoveDevice: (deviceId: string) => void;
}

const getDeviceIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case 'mobile':
      return Phone;
    case 'laptop':
      return Laptop;
    case 'tablet':
      return Tablet;
    default:
      return Phone;
  }
};

const DeviceCard = ({ device, onViewDetails, onRemoveDevice }: DeviceCardProps) => {
  const Icon = getDeviceIcon(device.type);
  return (
    <div className="bg-[#9CC5CA4D] dark:bg-transparent border border-blue-100 rounded-md py-4 px-2 md:p-6 mb-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-[#9CC5CA33] p-2 rounded-full overflow-hidden flex-shrink-0">
            <Icon className="w-6 h-6 text-[#144E5A] dark:text-[#7EC7CE] mx-auto" />
          </div>

          <div>
            <SubTitle className="font-semibold text-[#033043] dark:text-white">{device.name}</SubTitle>
            <div className="flex items-center gap-2 mt-1">
              <Badge
                variant={device.status === 'Active' ? 'default' : 'secondary'}
                className={device.status === 'Active'
                  ? 'bg-green-500 hover:bg-green-600 text-white'
                  : 'bg-gray-500 hover:bg-gray-600 text-white'
                }
              >
                {device.status}
              </Badge>
              {device.lastSeen && (
                <span className="text-xs text-[#033043B2] dark:text-[#E8E2D9]">Last seen: {device.lastSeen}</span>
              )}
            </div>
          </div>
        </div>


        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" >
              <DotsVertical className="w-6 h-6 " />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onViewDetails(device)}>
              View details
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onRemoveDevice(device.id)}
              className="text-red-600 focus:text-red-600"
            >
              Remove Devices
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}

export default DeviceCard
