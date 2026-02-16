import React from 'react'
import type { DeviceItem } from '../../hooks/devices'
import { cn } from '../../lib/utils'
import { SubText, SubTitle } from '../ui/text'

const DeviceCard = ({ device }: { device: DeviceItem }) => {
  return (
    <div
      className={cn(
        "rounded-xl border border-[#E4E4E7] dark:border-[#BFD2D9] p-4 shadow-sm hover:shadow-md transition-shadow",
      )}
    > 
      <div className="flex items-start justify-between gap-3">
        <div>
          <SubText className="text-sm text-muted-foreground">{device.year}</SubText>

          <SubTitle className="mt-1 text-base font-semibold">
            {device.family} {device.model}
          </SubTitle>

          <SubText className="mt-1 text-sm text-muted-foreground">{device.brand}</SubText>

          {/* ✅ Render note if it exists */}
          {device.note && (
            <SubText className="mt-2 text-xs text-yellow-600 dark:text-yellow-400">
              {device.note}
            </SubText>
          )}
        </div>
      </div>
    </div>
  )
}

export default DeviceCard