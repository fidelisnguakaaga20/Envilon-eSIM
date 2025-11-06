import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { getDestinationBySlug, getPlans, type Destination as DestinationType } from '../../hooks/destination';
import Container from '../../layouts/Container';
import Support from '../../components/icon/Support';
import Phone from '../../components/icon/Phone';
import Wifi from '../../components/icon/Wifi';
import Star from '../../components/icon/Star';
import { activationSteps, features } from '../../data';
import Faqs from '../../layouts/Faqs';
import { SubTitle } from '../../components/ui/text';
import DeviceCompatibilityModal from '../../components/Destination/DeviceCompatibilityModal';

const faqData = [
  {
    question: "How do I choose the right Envilon eSIM plan for my destination?",
    answer: "You can browse our regional and global plans by country or continent. Each plan clearly shows the destinations it covers and the available data sizes, simply select the one that matches where you’re traveling.",
  },
  {
    question: "Can I use one eSIM for multiple destinations?",
    answer: "Yes. Our Global and Regional plans cover several countries within the same zone, so you can travel across borders without changing or reinstalling your eSIM.",
  },
  {
    question: "Is Envilon eSIM available for pilgrimage destinations like Saudi Arabia or Israel?",
    answer: "Absolutely. Envilon partners with Hajj and Christian Pilgrim Boards to provide reliable eSIM coverage in key pilgrimage destinations such as Saudi Arabia, Jordan, Israel, and beyond.",
  },
  {
    question: "How soon does my eSIM activate when I arrive at my destination?",
    answer: "Your Envilon eSIM activates instantly once you connect to a local network at your destination. There’s no need for manual setup or delays you’ll be online within minutes.",
  },
  {
    question: "Can I top up my eSIM while abroad?",
    answer: "Yes. You can easily top up your plan through the Envilon app or dashboard, no matter where you are. You don’t need a new QR code your data is added instantly.",
  },
  {
    question: "What network speed can I expect in different destinations?",
    answer: "Envilon partners with top local carriers to ensure strong 4G/LTE and 5G coverage in most destinations. Your experience will depend on local network availability and device compatibility.",
  },
  {
    question: "Do I need to change settings when I move to a new country?",
    answer: "No. Once installed, your Envilon eSIM automatically connects to our partner network in each supported destination. You can focus on your travel — we handle the rest behind the scenes.",
  }
];

const Destinations = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const destination = slug ? getDestinationBySlug(slug) : undefined;
  const plans = destination ? getPlans(destination.id) : [];
  const [selectedPlan, setSelectedPlan] = useState(9);
  const [duration, setDuration] = useState("15 Days");
  const [activeTab, setActiveTab] = useState("features");
  const [isDeviceCompatibilityOpen, setIsDeviceCompatibilityOpen] = useState(false);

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

  const plan = plans[selectedPlan];

  return (
    <>
      <Container className="pt-14 md:pt-22 pb-10 px-4 lg:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="block lg:hidden">
                <img
                  src={destination.flag}
                  alt={`${destination.country} flag`}
                  className="w-24 h-24"
                />
              </div>

              <div>
                <h1 className="text-2xl md:text-4xl font-bold text-[#033043] dark:text-white">
                  {destination.country} eSIM
                </h1>
                <p className="text-[#033043B2] dark:text-[#E8E2D9]">
                  {destination.description}
                </p>
              </div>
            </div>

            <div className="space-y-1 mb-8">
              <p className="text-[#033043] dark:text-white text-lg font-medium">
                Choose an eSIM data plan
              </p>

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

            <div className="grid grid-cols-2 md:grid-cols-3 gap-y-5 gap-x-3 mb-8">
              {plans.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPlan(idx)}
                  className={`p-3 rounded-lg border-2 text-center transition ${selectedPlan === idx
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
            </div>

            <div className="space-y-4">
              {/* Device Compatibility */}
              <div>
                <button onClick={() => setIsDeviceCompatibilityOpen(true)}
                  className="w-full py-4 font-medium text-base text-[#033043] dark:text-white border border-[#033043] dark:border-white rounded-lg hover:text-[#033043B2] hover:dark:text-[#E8E2D9] transition flex justify-center items-center gap-3">
                  <Phone />
                  Device Compatibility Checker
                </button>
              </div>


              {/* Checkout Button */}
              <button className="w-full bg-[#E27E36] text-white py-4 rounded-lg font-bold text-base hover:bg-[#c45e15] transition mb-2">
                Checkout
              </button>
            </div>
          </div>

          <div className="lg:col-span-1 hidden lg:block">
            <img
              src={destination.image}
              alt={`${destination.country} flag`}
              className="object-contain"
            />
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-base text-muted-foreground mt-3">
          <Support className="w-5 h-5" />
          Secure payment guaranteed
        </div>

        {/* Tabs Section */}
        <div className="px-4 py-8 mt-6">
          {/* Tabs Header */}
          <div className="flex gap-8 border-b border-border mb-8">
            {[
              { id: "features", label: "Key Features" },
              { id: "description", label: "Description" },
              { id: "technical", label: "Technical Details" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-4 font-medium transition ${activeTab === tab.id
                    ? "text-[#E27E36] border-b-2 border-[#E27E36]"
                    : "text-[#033043B2] dark:text-[#E8E2D9] hover:text-[#033043] hover:dark:text-white"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tabs Content */}
          <div className="text-[#033043B2] dark:text-[#E8E2D9] text-sm space-y-4">
            {activeTab === "features" && (
              <ul className="space-y-2">
                {destination.keyFeatures && destination.keyFeatures.length > 0 ? (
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
              <div className="space-y-2">
                <p>
                  <strong>Plan Duration:</strong> {destination.technicalDetails.planDuration}
                </p>
                <p>
                  <strong>Speed:</strong> {destination.technicalDetails.speed}
                </p>
                <p>
                  <strong>Activation:</strong> {destination.technicalDetails.activation}
                </p>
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
              <div key={idx} className="text-center flex flex-col items-center gap-3">
                {/* <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                  {idx + 1}
                </div> */}
                <step.icon className="w-10 h-10 text-[#144E5A] dark:text-[#7EC7CE]" />
                <h3 className="font-bold text-lg text-[#033043] dark:text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-[#033043B2] dark:text-[#E8E2D9]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Container >

      {/* Features Grid */}
      <div className="bg-gradient-to-b from-[#E9E3D5] to-[#ffffff] dark:from-[#2D3748] dark:to-[#141B24]">
        <Container className="px-4 py-12">
          <SubTitle className="text-2xl font-bold text-foreground text-center mb-12">
            What you should know about eSIMs
          </SubTitle>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white dark:bg-[#2D4653] px-6 py-10 rounded-lg border border-border flex flex-col items-center gap-3 text-center">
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
  )
}

export default Destinations
