import React, { useMemo, useState } from 'react'
import Hero from '../../components/Device/Hero';
import DevicePage from '../../components/Device/DevicePage';
import GoodToKnow from '../../components/Device/GoodToKnow';
import Connect from '../../components/Device/Connect';
import DeviceSearchBar from '../../components/Device/DeviceSearchBar';
import { SubText, SubTitle } from '../../components/ui/text';
import Container from '../../layouts/Container';
import { DEVICES, TYPES, type DeviceItem, type DeviceType } from '../../hooks/devices';
import Faqs from '../../layouts/Faqs';

const faqData = [
  {
    question: "Which devices are compatible with eSIM?",
    answer: "Most Apple devices, including iPhone 12 and newer models, iPad 	Wi-Fi + Cellular models, and Apple Watch LTE or Ultra models, are 	compatible with eSIM. Samsung devices such as the Galaxy S, Z, 		Tab, and Watch LTE series also support eSIM, as do Google Pixel 3 	and newer models along with the Pixel Watch LTE. Other brands 	including Huawei, Oppo, Xiaomi, Vivo, OnePlus, Motorola, and 	more include devices that support eSIM, though support may vary 	depending on the model and the region in which the device was 	purchased.",
  },
  {
    question: "Do all models of a device support eSIM?",
    answer: "Not all models within a device line support eSIM. Compatibility 	varies by generation, model, and region. For instance, some 	Samsung Galaxy models such as the S23 FE or A54 have partial 	eSIM support, while certain Xiaomi and Oppo watches support 	eSIM only in select regions. It is important to verify the 	specifications of a particular device to ensure that it is fully 	compatible.",
  },
  {
    question: "Which tablets are compatible?",
    answer: "Only tablets that include cellular connectivity are compatible 		with eSIM. Apple iPads that are Wi-Fi + Cellular models and 	Samsung Galaxy Tab S LTE models can use eSIM functionality. 	Wi-Fi-only tablets do not support eSIM, so users should always 	confirm that the model they 	are purchasing or using includes 	cellular capabilities.",
  },
  {
    question: "Which smartwatches are compatible?",
    answer: "Smartwatches require LTE support to use eSIM. Devices such as 	Apple 	Watch LTE or Ultra models, Samsung Galaxy Watch LTE 	series, Google Pixel 	Watch LTE, and other LTE-enabled watches 	from Huawei, Xiaomi, Oppo,  TicWatch, Fossil, and Garmin can 	use eSIM. Watches that do not include LTE connectivity cannot use 	eSIM and are limited to Bluetooth or Wi-Fi functionality.",
  },
  {
    question: "How can I verify if my device is compatible?",
    answer: " To confirm device compatibility, check the official specifications 	provided by the manufacturer. For tablets, look for Wi-Fi + Cellular 	models, and for phones or watches, ensure the device is LTE/eSIM 	capable. It is also recommended to contact your carrier to verify 	regional support, as compatibility can vary depending on the 	network and country.",
  },
  {
    question: "Are all carriers supported?",
    answer: "No, not all carriers support eSIM on every device. Compatibility 	may be restricted by country, carrier, or device model. Some devices 	may require a carrier update or local activation to enable eSIM 	functionality. It is always best to confirm with your carrier before 	using eSIM to ensure proper support and activation.",
  },
  {
    question: "Can one device use multiple eSIMs?",
    answer: "Many modern phones are capable of supporting multiple eSIM 	profiles, allowing users to switch between different cellular plans on 	a single device. Smartwatches generally support a single eSIM that 	is linked to a paired phone. It is important to check the specifications 	of your specific device to know exactly how many eSIM profiles are 	supported.",
  }
];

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
      <Faqs title="Frequently Asked Questions" faqs={faqData} />
    </div>
  )
}

export default DeviceCompatibility;
