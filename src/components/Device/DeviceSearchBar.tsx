import React, { useEffect, useRef, useState, useMemo } from 'react'
import { IoCloseOutline } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { BRANDS, DEVICES, type DeviceItem } from '../../hooks/devices';
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from '../ui/select';
import { cn } from '../../lib/utils';

interface DeviceSearchInputProps {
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

const DeviceSearchInput: React.FC<DeviceSearchInputProps> = ({
  query,
  brand,
  onQueryChange,
  onBrandChange,
  className,
}) => {
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [filteredItems, setFilteredItems] = useState<DeviceItem[]>([]);
  const searchRef = useRef<HTMLDivElement | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  // BRAND OPTIONS
  const brandOptions = useMemo(() => ["all", ...BRANDS], []);

    // SEARCH LOGIC
  useEffect(() => {
    const q = query.trim().toLowerCase();

    if (!q) {
      setFilteredItems([]);
      setLoading(false);
      setHasSearched(false);
      return;
    }

    // ✅ start loading immediately so we don't flash "No results"
  setLoading(true);
  setHasSearched(false);

  const delay = setTimeout(() => {
    const tokens = q.split(/\s+/).filter(Boolean);

    const results = DEVICES.filter((device) => {
      if (brand !== "all" && device.brand !== brand) return false;

      const haystack = `${device.family} ${device.model}`.toLowerCase();
      return tokens.every((t) => haystack.includes(t));
    });

      setFilteredItems(results);
      setLoading(false);
    }, 250);

    return () => clearTimeout(delay);
  }, [query, brand]);

  // CLICK OUTSIDE TO CLOSE DROPDOWN
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsInputFocused(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-3 gap-y-6 gap-x-4", className)}>
      
      {/* BRAND SELECT */}
      <div className="md:col-span-1">
        <label
          htmlFor="brand"
          className="mb-2 block text-sm font-medium text-[#033043] dark:text-white"
        >
          Select your phone brand
        </label>

        <Select value={brand} onValueChange={onBrandChange}>
          <SelectTrigger id="brand">
            <SelectValue placeholder="All brands" />
          </SelectTrigger>
          <SelectContent>
            {brandOptions.map(b => (
              <SelectItem key={b} value={b}>
                {b === "all" ? "All brands" : b}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* SEARCH INPUT */}
      <div ref={searchRef} className="md:col-span-2 relative">
        <label
          htmlFor="device-search"
          className="mb-2 block text-sm font-medium text-[#033043] dark:text-white"
        >
          Search for a device
        </label>

        <div className="relative">
          <CiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />

          <input
            id="device-search"
            type="text"
            placeholder="Search by model e.g. 'iPhone 15', 'Galaxy S24', 'Pixel 8'"
            value={query}
            onChange={e => onQueryChange(e.target.value)}
            onFocus={() => setIsInputFocused(true)}
            className="w-full py-3 border border-gray-400 dark:border-white rounded-lg outline-none pl-12 pr-12 text-gray-900 dark:text-white placeholder:text-[#71717A] placeholder:dark:text-white focus:ring-2 focus:ring-white/30 transition-all duration-200"
          />

          {query && (
            <button
              onClick={() => onQueryChange("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
            >
              <IoCloseOutline className="text-xl" />
            </button>
          )}
        </div>

        {/* DROPDOWN */}
        {isInputFocused && query && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50 animate-in slide-in-from-top-2 duration-200">

            {isLoading ? (
              <div className="p-6 text-center">
                <div className="inline-flex items-center gap-2 text-gray-600">
                  <div className="w-4 h-4 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin"></div>
                  <span>Searching...</span>
                </div>
              </div>
            ) : filteredItems.length > 0 ? (
              <div className="max-h-80 overflow-y-auto">
                <div className="p-3 bg-gray-50 border-b border-gray-100">
                  <p className="text-sm text-gray-600 font-medium">
                    {filteredItems.length} device
                    {filteredItems.length !== 1 ? "s" : ""} found
                  </p>
                </div>

                {filteredItems.map((device, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-b-0"
                    onClick={() => {
                      onQueryChange(`${device.family} ${device.model}`);
                      setIsInputFocused(false);
                      if (brand === "all") onBrandChange(device.brand);
                    }}
                  >
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-[#033043] dark:text-white truncate">
                        {device.family} {device.model}

                      </h4>

                      <p className="text-xs text-gray-500">{device.brand}</p>
                    </div>

                    <CiSearch className="text-gray-500" />
                  </div>
                ))}

              </div>
            ) : hasSearched ? (
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CiSearch className="text-2xl text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No results found
                </h3>
                <p className="text-gray-600">
                  No devices match{" "}
                  <span className="font-semibold text-gray-900">&ldquo;{query}&rdquo;</span>
                </p>
                <p className="text-sm text-gray-500 mt-1">Try adjusting your search terms</p>
              </div>
              ) : (
              // This state is rare now, but it's here as a safe fallback.
              <div className="p-6 text-center text-sm text-gray-500">
                Searching...
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DeviceSearchInput;
