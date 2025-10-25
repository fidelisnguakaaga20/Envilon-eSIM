import React, { useMemo, useState } from 'react'
import Hero from '../../components/Device/Hero';
import DevicePage from '../../components/Device/DevicePage';
import GoodToKnow from '../../components/Device/GoodToKnow';
import Connect from '../../components/Device/Connect';
import DeviceSearchBar from '../../components/Device/DeviceSearchBar';
import { SubText, SubTitle } from '../../components/ui/text';
import Container from '../../layouts/Container';
import { DEVICES, TYPES, type DeviceItem, type DeviceType } from '../../hooks/devices';
import Faqs from '../../components/Device/Faqs';

function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

function searchDevices(devices: DeviceItem[], q: string, brand: string | "all") {
  const nq = normalize(q.trim());
  return devices.filter((d) => {
    if (brand !== "all" && d.brand !== brand) return false;
    if (!nq) return true;
    const hay = normalize(`${d.brand} ${d.family} ${d.model}`);
    // token match: all tokens must be included
    return nq.split(/\s+/).every((t) => hay.includes(t));
  });
}

const DeviceCompatibility = () => {
  const [type, setType] = useState<DeviceType>("phone");
  const [brand, setBrand] = useState<string | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => searchDevices(DEVICES, query, brand), [query, brand]);

  return (
    <div>
      <Hero />
      <Container className="mt-10 max-w-4xl mx-auto px-6">
        <div className="rounded-2xl border p-6 shadow-sm bg-transparent">
          <SubTitle className="text-[#033043] dark:text-white text-lg md:text-2xl pb-3">
            Check Your Phone
          </SubTitle>

          <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-base md:text-lg">
            Select your phone brand and search for your exact model.
          </SubText>

          <DeviceSearchBar
            className="mt-4"
            brand={brand}
            onBrandChange={setBrand}
            query={query}
            onQueryChange={setQuery}
          />
          {query && (
            <p className="mt-3 text-sm text-muted-foreground">
              Showing {filtered.filter((d) => d.type === type).length} result{filtered.filter((d) => d.type === type).length === 1 ? "" : "s"} for “{query}”.
            </p>
          )}
        </div>
      </Container>
      <DevicePage
        type={type}
        setType={setType}
        TYPES={TYPES}
        filtered={filtered}
      />
      <GoodToKnow />
      <Connect />
      <Faqs />
    </div>
  )
}

export default DeviceCompatibility;
