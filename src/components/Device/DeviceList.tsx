import React, { useMemo, useState } from 'react'
import type { DeviceItem, DeviceType } from '../../hooks/devices'
import DeviceCard from './DeviceCard'

function groupByBrand(items: DeviceItem[]) {
  const map = new Map<string, DeviceItem[]>()
  for (const d of items) {
    const arr = map.get(d.brand) ?? []
    arr.push(d)
    map.set(d.brand, arr)
  }
  return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b))
}

function getIphoneSeries(items: DeviceItem[]) {
  const series = new Set<string>()
  for (const d of items) {
    if (d.family !== 'iPhone') continue
    const token = d.model.trim().split(/\s+/)[0]
    if (/^\d+$/.test(token)) series.add(token)
  }
  return Array.from(series).sort((a, b) => Number(b) - Number(a))
}

const DeviceList = ({ devices, type }: { devices: DeviceItem[]; type: DeviceType }) => {
  const groups = useMemo(() => groupByBrand(devices.filter((d) => d.type === type)), [devices, type])
  const [seriesByBrand, setSeriesByBrand] = useState<Record<string, string | 'all'>>({})
  const [expandedBrands, setExpandedBrands] = useState<Record<string, boolean>>({})

  return (
    <div className="space-y-6">
      {groups.map(([brand, items]) => {
        let visible = items
        const selectedSeries = seriesByBrand[brand] ?? 'all'

        if (brand === 'Apple' && selectedSeries !== 'all') {
          visible = items.filter(
            (d) => d.family === 'iPhone' && d.model.startsWith(selectedSeries)
          )
        }

        const sortedDevices = [...visible].sort(
          (a, b) => b.year - a.year || a.model.localeCompare(b.model)
        )

        const firstSix = sortedDevices.slice(0, 6)
        const remaining = sortedDevices.slice(6)
        const expanded = expandedBrands[brand] ?? false

        return (
          <div key={brand}>
            {/* Brand Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg font-semibold">{brand}</span>
                <span className="text-muted-foreground text-sm">{visible.length}</span>
              </div>
            </div>

            {/* Always show first 6 */}
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 mt-4">
              {firstSix.map((device) => (
                <DeviceCard key={device.id} device={device} />
              ))}

              {/* Conditionally render remaining */}
              {expanded &&
                remaining.map((device) => (
                  <DeviceCard key={device.id} device={device} />
                ))}
            </div>

            {/* Toggle button */}
            {remaining.length > 0 && (
              <button
                onClick={() =>
                  setExpandedBrands((prev) => ({ ...prev, [brand]: !expanded }))
                }
                className="mt-3 text-sm text-blue-600 dark:text-blue-400 hover:underline"
              >
                {expanded
                  ? `Hide ${remaining.length} devices`
                  : `Show ${remaining.length} more`}
              </button>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default DeviceList
