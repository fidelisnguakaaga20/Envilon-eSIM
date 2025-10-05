import React from 'react'
import type { DeviceItem } from '../../hooks/devices'
import { cn } from '../../lib/utils'

const DeviceCard = ({ device }: { device: DeviceItem }) => {
  return (
    <div
      className={cn(
        "rounded-xl border border-[#E4E4E7] dark:border-[#BFD2D9] p-4 shadow-sm hover:shadow-md transition-shadow",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">{device.year}</p>
          <h3 className="mt-1 text-base font-semibold">
            {device.family} {device.model}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{device.brand}</p>

          {/* ✅ Render note if it exists */}
          {device.note && (
            <p className="mt-2 text-xs text-yellow-600 dark:text-yellow-400">
              {device.note}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default DeviceCard