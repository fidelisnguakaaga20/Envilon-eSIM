import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getDestinationBySlug,
  getPlans,
  type TechnicalDetails,
  type Plan,
} from "../../hooks/destination";

import Container from "../../layouts/Container";
import Support from "../../components/icon/Support";
import Phone from "../../components/icon/Phone";
import Wifi from "../../components/icon/Wifi";
import Star from "../../components/icon/Star";
import { activationSteps, features } from "../../data";
import Faqs from "../../layouts/Faqs";
import { SubText, SubTitle, Title } from "../../components/ui/text";
import DeviceCompatibilityModal from "../../components/Destination/DeviceCompatibilityModal";

const faqData = [
  {
    question: "How do I choose the right Envilon eSIM plan for my destination?",
    answer:
      "You can browse our regional and global plans by country or continent. Each plan clearly shows the destinations it covers and the available data sizes, simply select the one that matches where you’re traveling.",
  },
  {
    question: "Can I use one eSIM for multiple destinations?",
    answer:
      "Yes. Our Global and Regional plans cover several countries within the same zone, so you can travel across borders without changing or reinstalling your eSIM.",
  },
  {
    question:
      "Is Envilon eSIM available for pilgrimage destinations like Saudi Arabia or Israel?",
    answer:
      "Absolutely. Envilon partners with Hajj and Christian Pilgrim Boards to provide reliable eSIM coverage in key pilgrimage destinations such as Saudi Arabia, Jordan, Israel, and beyond.",
  },
  {
    question: "How soon does my eSIM activate when I arrive at my destination?",
    answer:
      "Your Envilon eSIM activates instantly once you connect to a local network at your destination. There’s no need for manual setup or delays you’ll be online within minutes.",
  },
  {
    question: "Can I top up my eSIM while abroad?",
    answer:
      "Yes. You can easily top up your plan through the Envilon app or dashboard, no matter where you are. You don’t need a new QR code your data is added instantly.",
  },
  {
    question: "What network speed can I expect in different destinations?",
    answer:
      "Envilon partners with top local carriers to ensure strong 4G/LTE and 5G coverage in most destinations. Your experience will depend on local network availability and device compatibility.",
  },
  {
    question: "Do I need to change settings when I move to a new country?",
    answer:
      "No. Once installed, your Envilon eSIM automatically connects to our partner network in each supported destination. You can focus on your travel — we handle the rest behind the scenes.",
  },
];

// ✅ labels for technical details tab
const labels: Record<keyof TechnicalDetails, string> = {
  planDuration: "Plan Duration",
  speed: "Speed",
  activation: "Activation",
  sms: "SMS",
  delivery: "Delivery",
  calls: "Calls",
  networkType: "Network Type",
  HotspotTethering: "Hotspot / Tethering",
  coverage: "Coverage",
};

const isUnlimited = (p: Plan) => p.data?.toLowerCase() === "unlimited";

const Destinations: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const destination = slug ? getDestinationBySlug(slug) : undefined;
  const plans = destination ? getPlans(destination.id) : [];

  const [activeTab, setActiveTab] = useState<
    "features" | "description" | "technical"
  >("features");

  const [isDeviceCompatibilityOpen, setIsDeviceCompatibilityOpen] =
    useState(false);

  // ✅ selection state lives only here
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const [selectedUnlimitedId, setSelectedUnlimitedId] = useState<string | null>(
    null
  );

  if (!destination) {
    return (
      <Container className="px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">
          Destination not found
        </h1>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-2 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition"
        >
          Back to Destinations
        </button>
      </Container>
    );
  }

  // ✅ split plans
  const { regularPlans, unlimitedPlans } = useMemo(() => {
    const unlimited = plans.filter(isUnlimited);
    const regular = plans.filter((p) => !isUnlimited(p));
    return { regularPlans: regular, unlimitedPlans: unlimited };
  }, [plans]);

  // ✅ default selection when plans load (only if user hasn't selected)
  useEffect(() => {
    if (!plans.length) return;
    if (selectedPlanId) return;

    if (regularPlans.length) {
      setSelectedPlanId(regularPlans[0].id);
      setSelectedUnlimitedId(null);
      return;
    }

    if (unlimitedPlans.length) {
      setSelectedPlanId("UNLIMITED_GROUP");
      setSelectedUnlimitedId(unlimitedPlans[0].id);
    }
  }, [plans, regularPlans, unlimitedPlans, selectedPlanId]);

  // ✅ single source of truth for checkout
  const selectedPlanForCheckout: Plan | undefined = useMemo(() => {
    if (selectedPlanId === "UNLIMITED_GROUP") {
      return (
        unlimitedPlans.find((u) => u.id === selectedUnlimitedId) ||
        unlimitedPlans[0]
      );
    }

    return plans.find((p) => p.id === selectedPlanId) || regularPlans[0];
  }, [plans, regularPlans, unlimitedPlans, selectedPlanId, selectedUnlimitedId]);

  const minUnlimitedPrice = useMemo(() => {
    if (!unlimitedPlans.length) return null;
    return Math.min(...unlimitedPlans.map((u) => u.price));
  }, [unlimitedPlans]);

  const checkoutDisabled = !selectedPlanForCheckout;

  const handleCheckout = () => {
    if (!selectedPlanForCheckout) return;

    navigate(`/checkout/${destination.slug}`, {
      state: {
        payload: {
          destinationId: destination.id,
          slug: destination.slug,
          country: destination.country,
          data: selectedPlanForCheckout.data,
          duration: selectedPlanForCheckout.validity ?? "",
          price: selectedPlanForCheckout.price,
          planId: selectedPlanForCheckout.id,
        },
        userId: localStorage.getItem("userId") || "",
      },
    });
  };

  return (
    <>
      <Container className="pt-14 md:pt-22 pb-10 px-4 lg:px-6">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:mb-6">
          <div>
            <div className="mb-4">
              <img
                src={destination.flag}
                alt={`${destination.country} flag`}
                className="w-24 h-24"
              />
            </div>

            <div>
              <Title className="text-2xl md:text-4xl font-bold text-[#033043] dark:text-white">
                {destination.country} eSIM
              </Title>

              <SubText className="text-[#033043B2] dark:text-[#E8E2D9]">
                {destination.description}
              </SubText>
            </div>

            <div className="space-y-1 mt-4 mb-8">
              <SubText className="text-[#033043] dark:text-white text-lg font-medium">
                Choose an eSIM data plan
              </SubText>

              <div className="flex items-center gap-6 mb-4 text-sm">
                <div className="flex items-center gap-1 text-[#033043B2] dark:text-[#E8E2D9]">
                  <Wifi className="w-5 h-5" />
                  {destination.networks} Networks
                </div>

                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-[#E27E36] text-[#E27E36]" />
                  <span className="text-foreground font-medium">
                    {destination.rating}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden lg:block w-full">
            <div className="w-full h-[320px] bg-white/5 rounded-md overflow-hidden flex items-center justify-center">
              <img
                src={destination.image}
                alt={`${destination.country} image`}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Plans */}
        <div className="md:mt-6 md:pt-6">
          <SubTitle className="text-[#033043] dark:text-white text-lg font-medium mb-4">
            Choose an eSIM data plan
          </SubTitle>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-y-5 gap-x-3 mb-6">
            {/* Regular plans */}
            {regularPlans.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setSelectedPlanId(p.id);
                  setSelectedUnlimitedId(null);
                }}
                className={`p-3 rounded-lg border-2 text-center transition ${
                  selectedPlanForCheckout?.id === p.id
                    ? "border-orange-500 bg-orange-50"
                    : "border-gray-300 hover:border-orange-500"
                }`}
              >
                <div className="font-bold text-foreground">{p.data}</div>
                <div className="text-sm text-muted-foreground">
                  ${p.price.toFixed(2)}
                </div>
                {p.popular && (
                  <div className="text-xs bg-orange-500 text-white px-2 py-1 rounded mt-1 inline-block">
                    Popular
                  </div>
                )}
              </button>
            ))}

            {/* Unlimited as ONE card */}
            {unlimitedPlans.length > 0 && (
              <button
                key="UNLIMITED_GROUP"
                type="button"
                onClick={() => {
                  setSelectedPlanId("UNLIMITED_GROUP");
                  // ✅ keep prior choice; only default if none
                  setSelectedUnlimitedId(
                    (prev) => prev ?? unlimitedPlans[0]?.id ?? null
                  );
                }}
                className={`p-3 rounded-lg border-2 text-center transition ${
                  selectedPlanId === "UNLIMITED_GROUP"
                    ? "border-orange-500 bg-orange-50"
                    : "border-gray-300 hover:border-orange-500"
                }`}
              >
                <div className="font-bold text-foreground">Unlimited</div>
                <div className="text-sm text-muted-foreground">
                  {minUnlimitedPrice !== null
                    ? `From $${minUnlimitedPrice.toFixed(2)}`
                    : "Select"}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Choose duration
                </div>
              </button>
            )}
          </div>

          {/* Unlimited duration section */}
          {selectedPlanId === "UNLIMITED_GROUP" && unlimitedPlans.length > 0 && (
            <div className="mb-8 p-4 rounded-xl border border-[#E4E4E7] dark:border-[#BFD2D9] bg-white/50 dark:bg-transparent">
              <p className="font-semibold text-[#033043] dark:text-white mb-3">
                Select Unlimited Duration
              </p>

              <div className="flex flex-wrap gap-2">
                {unlimitedPlans.map((u) => {
                  const active = selectedUnlimitedId === u.id;
                  return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => setSelectedUnlimitedId(u.id)}
                      className={`px-3 py-2 rounded-lg border text-sm transition ${
                        active
                          ? "border-[#E27E36] bg-[#EB96531A] text-[#033043]"
                          : "border-gray-300 dark:border-[#BFD2D9] hover:border-[#E27E36]"
                      }`}
                    >
                      {u.validity ?? "Duration"} — ${u.price.toFixed(2)}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-5 w-full">
          <button
            type="button"
            onClick={() => setIsDeviceCompatibilityOpen(true)}
            className="w-full py-3 text-sm text-[#033043] dark:text-white border border-[#033043] dark:border-white rounded-lg hover:text-[#033043B2] hover:dark:text-[#E8E2D9] transition flex justify-center items-center gap-3"
          >
            <Phone />
            Device Compatibility Checker
          </button>

          {/* ✅ Checkout uses navigate() for guaranteed latest selection */}
          <button
            type="button"
            onClick={handleCheckout}
            disabled={checkoutDisabled}
            className={`w-full text-white py-3 rounded-lg text-sm transition flex items-center justify-center ${
              checkoutDisabled
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-[#E27E36] hover:bg-[#c45e15]"
            }`}
          >
            Checkout
          </button>
        </div>

        {/* Secure */}
        <div className="flex items-end justify-end gap-2 text-base text-muted-foreground mt-6">
          <Support className="w-5 h-5" />
          Secure payment guaranteed
        </div>

        {/* Tabs */}
        <div className="px-4 py-8 mt-6">
          <div className="flex gap-8 border-b border-border mb-8">
            {[
              { id: "features", label: "Key Features" },
              { id: "description", label: "Description" },
              { id: "technical", label: "Technical Details" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() =>
                  setActiveTab(tab.id as "features" | "description" | "technical")
                }
                className={`pb-4 font-medium transition ${
                  activeTab === tab.id
                    ? "text-[#E27E36] border-b-2 border-[#E27E36]"
                    : "text-[#033043B2] dark:text-[#E8E2D9] hover:text-[#033043] hover:dark:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="text-[#033043B2] dark:text-[#E8E2D9] text-sm space-y-4">
            {activeTab === "features" && (
              <ul className="space-y-2">
                {destination.keyFeatures?.length ? (
                  destination.keyFeatures.map((feature, idx) => (
                    <li key={idx}>✓ {feature}</li>
                  ))
                ) : (
                  <li>No key features available.</li>
                )}
              </ul>
            )}

            {activeTab === "description" && (
              <div>
                {destination.keyDescription ? (
                  <p>{destination.keyDescription}</p>
                ) : (
                  <p>No description available.</p>
                )}
              </div>
            )}

            {activeTab === "technical" && destination.technicalDetails && (
              <div className="space-y-3">
                {(Object.keys(labels) as Array<keyof TechnicalDetails>).map(
                  (key) => {
                    const value = destination.technicalDetails[key];
                    if (!value) return null;

                    return (
                      <div
                        key={key}
                        className="flex flex-col md:flex-row md:items-start md:justify-between gap-1 border-b border-border pb-2"
                      >
                        <p className="font-semibold text-[#033043] dark:text-white">
                          {labels[key]}
                        </p>
                        <p className="text-[#033043B2] dark:text-[#E8E2D9] md:text-right md:max-w-[70%]">
                          {value}
                        </p>
                      </div>
                    );
                  }
                )}
              </div>
            )}
          </div>
        </div>

        {/* Activation Steps */}
        <div className="px-4 py-12 mt-8">
          <h2 className="text-2xl font-bold text-foreground text-center mb-12">
            How to Activate an eSIM
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {activationSteps.map((step, idx) => (
              <div
                key={idx}
                className="text-center flex flex-col items-center gap-3"
              >
                <step.icon className="w-10 h-10 text-[#144E5A] dark:text-[#7EC7CE]" />
                <h3 className="font-bold text-lg text-[#033043] dark:text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-[#033043B2] dark:text-[#E8E2D9]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>

      {/* Features Grid */}
      <div className="bg-gradient-to-b from-[#E9E3D5] to-[#ffffff] dark:from-[#2D3748] dark:to-[#141B24]">
        <Container className="px-4 py-12">
          <SubTitle className="text-2xl font-bold text-foreground text-center mb-12">
            What you should know about eSIMs
          </SubTitle>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-[#2D4653] px-6 py-10 rounded-lg border border-border flex flex-col items-center gap-3 text-center"
              >
                <feature.icon className="w-10 h-10 text-[#144E5A] dark:text-[#7EC7CE]" />
                <h3 className="font-bold text-[#033043] dark:text-white">
                  {feature.title}
                </h3>

                <p className="text-sm text-[#033043B2] dark:text-[#E8E2D9]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </div>

      <Faqs title="Frequently Asked Questions" faqs={faqData} />

      <DeviceCompatibilityModal
        open={isDeviceCompatibilityOpen}
        onOpenChange={setIsDeviceCompatibilityOpen}
      />
    </>
  );
};

export default Destinations;
