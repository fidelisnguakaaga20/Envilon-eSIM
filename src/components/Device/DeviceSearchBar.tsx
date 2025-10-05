import React, { useMemo, useState } from 'react'
import { BRANDS, DEVICES, type DeviceItem } from '../../hooks/devices';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { cn } from '../../lib/utils';
import { IoClose, IoSearch } from 'react-icons/io5';

export interface DeviceSearchBarProps {
  query: string;
  brand: string | "all";
  onQueryChange: (q: string) => void;
  onBrandChange: (b: string | "all") => void;
  className?: string;
}

function getSeriesLabel(d: DeviceItem) {
  const firstToken = d.model.trim().split(/\s+/)[0];
  const numeric = Number(firstToken);
  if (!Number.isNaN(numeric)) return `${d.family} ${numeric}`;
  return `${d.family} ${firstToken}`;
}

const DeviceSearchBar = ({ query, brand, onQueryChange, onBrandChange, className }: DeviceSearchBarProps) => {
  const brandOptions = useMemo(() => ["all", ...BRANDS], []);
  const [focused, setFocused] = useState(false);

  const suggestions = useMemo(() => {
    const list = DEVICES.filter((d) => d.type === "phone" && (brand === "all" || d.brand === brand))
      .map((d) => ({ label: getSeriesLabel(d), brand: d.brand })) ;
    const uniq = Array.from(new Map(list.map((s) => [s.label, s])).values());
    // Sort: numeric part desc if present
    return uniq.sort((a, b) => {
      const na = Number(a.label.match(/(\d+)/)?.[1] ?? NaN);
      const nb = Number(b.label.match(/(\d+)/)?.[1] ?? NaN);
      if (!Number.isNaN(na) && !Number.isNaN(nb)) return nb - na;
      return a.label.localeCompare(b.label);
    });
  }, [brand]);

  const showDropdown = focused && query.length > 0 && suggestions.length > 0;

  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-3 gap-y-6 gap-x-3", className)}>
      <div className="md:col-span-1">
        <label htmlFor='brand' className="mb-2 block text-sm font-medium text-[#033043] dark:text-white">Select your phone brand</label>

        <Select value={brand} onValueChange={onBrandChange}>
          <SelectTrigger id='brand'>
            <SelectValue placeholder="All brands" />
          </SelectTrigger>
          <SelectContent>
            {brandOptions.map((b) => (
              <SelectItem key={b} value={b}>
                {b === "all" ? "All brands" : b}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
       
      <div className="md:col-span-2">
        <label htmlFor='search' className="mb-2 block text-sm font-medium text-[#033043] dark:text-white">Search for a device</label>
        
        <div className="relative">
          <input
            id='search'
            type="text"
            name="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 120)}
            placeholder="Search by model e.g. 'iPhone 15', 'Galaxy S24', 'Pixel 8'"
            aria-label="Search for a device"
            className="w-full pl-10 pr-10 py-2 border rounded-md bg-transparent dark:text-white dark:border-white focus:outline-none"
          />

          {query ? (
            <IoClose
              onClick={() => onQueryChange('')}
              className="absolute top-2.5 right-3 w-5 h-5 text-[#71717A] dark:text-white cursor-pointer duration-200"
            />
          ) : (
            <IoSearch
              className="absolute top-2.5 left-3 w-5 h-5 text-[#71717A] dark:text-white pointer-events-none"
            />
          )}

          {showDropdown && (
            <div className="absolute left-0 right-0 z-50 mt-2 max-h-80 overflow-auto rounded-md border bg-popover p-0 shadow-md">
              <ul className="divide-y">
                {suggestions
                  .filter((s) => s.label.toLowerCase().includes(query.toLowerCase()))
                  .slice(0, 12)
                  .map((s) => (
                    <li
                      key={s.label}
                      className="cursor-pointer px-4 py-3 text-sm hover:bg-amber-100/60 data-[active=true]:bg-amber-100/60"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        onQueryChange(s.label);
                        if (brand === "all") onBrandChange(s.brand as any);
                      }}
                    >
                      {s.label}
                    </li>
                  ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default DeviceSearchBar
