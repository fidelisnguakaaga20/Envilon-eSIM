import React, { useEffect, useMemo, useRef, useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../store";
import { SubText, SubTitle } from "../ui/text";
import { Badge } from "../ui/badge";
import { Download } from "lucide-react";
import { BsChevronDown } from "react-icons/bs";
import Phone from "../icon/Phone";
import { useNavigate } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";
import { ActivateModal, DisActivateModal } from "./ActivatesModals";
import type { Order } from "../../types/Order";

// ----- types -----
type ActivePlan = {
  destinationId: string | number;
  slug: string;
  country: string;
  data: string;
  duration: string;
  price: number;
  planId: string | number;
};

type StoredDevice = {
  id: string;
  name: string;
  type: string;
  status: "Active" | "Inactive";
  lastSeen?: string;
  model?: string;
  os?: string;
};

type StoredOrder = {
  orderId: string;
  createdAt: string;
} & ActivePlan;

// ----- localStorage keys -----
const ORDERS_KEY = "orders";
const DEVICES_KEY = "devices";
const ACTIVE_PLAN_KEY = "activePlan";
const ACTIVE_PLAN_STATUS_KEY = "activePlanStatus"; // ✅ save status here

// ----- helpers -----
const safeParse = <T,>(v: string | null): T | null => {
  if (!v) return null;
  try {
    return JSON.parse(v) as T;
  } catch {
    return null;
  }
};

const statusLabelFrom = (status: Order["status"]) => {
  if (status === "in-progress") return "Active";
  if (status === "expired") return "Deactivated";
  return "Completed";
};

const badgeClassFrom = (status: Order["status"]) => {
  if (status === "in-progress") return "bg-green-600 text-white";
  if (status === "expired") return "bg-gray-500 text-white";
  return "bg-blue-600 text-white";
};

const circleClassFrom = (status: Order["status"]) => {
  if (status === "in-progress") return "bg-green-600";
  if (status === "expired") return "bg-gray-500";
  return "bg-blue-600";
};

const paragraphFrom = (status: Order["status"]) => {
  if (status === "in-progress") return "This plan is currently active and usable.";
  if (status === "expired") return "This plan has been deactivated and is no longer usable.";
  return "This plan is completed.";
};

const OverviewPage: React.FC = () => {
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.user);

  // ✅ modal state
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isDeactivateOpen, setIsDeactivateOpen] = useState(false);

  // ✅ active plan
  const [activePlan, setActivePlan] = useState<ActivePlan | null>(() => {
    return safeParse<ActivePlan>(localStorage.getItem(ACTIVE_PLAN_KEY));
  });

  const hasPlan = Boolean(activePlan);

  // ✅ persisted plan status
  const [planStatus, setPlanStatus] = useState<Order["status"]>(() => {
    const saved = localStorage.getItem(ACTIVE_PLAN_STATUS_KEY) as Order["status"] | null;
    return saved || "in-progress";
  });

  useEffect(() => {
    const saved = safeParse<ActivePlan>(localStorage.getItem(ACTIVE_PLAN_KEY));
    setActivePlan(saved);
  }, []);

  // ✅ keep status saved
  useEffect(() => {
    localStorage.setItem(ACTIVE_PLAN_STATUS_KEY, planStatus);
  }, [planStatus]);

  // ✅ counts
  const activePlanCount = useMemo(() => (activePlan ? 1 : 0), [activePlan]);

  const ordersCount = useMemo(() => {
    const saved = safeParse<StoredOrder[]>(localStorage.getItem(ORDERS_KEY));
    return Array.isArray(saved) ? saved.length : 0;
  }, [activePlan]);

  const devicesCount = useMemo(() => {
    const saved = safeParse<StoredDevice[]>(localStorage.getItem(DEVICES_KEY));
    return Array.isArray(saved) ? saved.length : 0;
  }, [activePlan]);

  // ✅ active device name
  const activeDeviceName = useMemo(() => {
    const saved = safeParse<StoredDevice[]>(localStorage.getItem(DEVICES_KEY));
    if (!Array.isArray(saved) || saved.length === 0) return "No device";
    const active = saved.find((d) => d.status === "Active");
    return active?.name || "No active device";
  }, [activePlan]);

  // ✅ expiry date from duration
  const expiryDate = useMemo(() => {
    if (!activePlan?.duration) return "—";
    const match = activePlan.duration.match(/\d+/);
    const days = match ? Number(match[0]) : 0;
    if (!days) return "—";

    const d = new Date();
    d.setDate(d.getDate() + days);

    return d.toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }, [activePlan?.duration]);

  // ✅ QR encode value
  const qrValue = useMemo(() => {
    if (!activePlan) return "";
    return `ENVILON|${activePlan.country}|${activePlan.data}|${activePlan.duration}|${activePlan.planId}`;
  }, [activePlan]);

  // ✅ remaining data demo
  const dataRemaining = useMemo(() => {
    if (!activePlan?.data) return "—";
    const n = Number(activePlan.data.replace(/[^\d.]/g, ""));
    if (!n) return "—";
    return `${(n / 2).toFixed(1)}GB`;
  }, [activePlan?.data]);

  // ✅ QR download
  const qrWrapperRef = useRef<HTMLDivElement | null>(null);
  const downloadQrPng = () => {
    const canvas = qrWrapperRef.current?.querySelector("canvas");
    if (!canvas) return;
    const pngUrl = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = pngUrl;
    a.download = `envilon-qr-${activePlan?.country || "plan"}.png`;
    a.click();
  };

  // ✅ create the "Order" object for modals from activePlan + planStatus
  const orderForModal: Order | null = useMemo(() => {
    if (!activePlan) return null;

    return {
      id: String(activePlan.planId),
      orderNumber: `ORD-${String(activePlan.planId).slice(0, 6).toUpperCase()}`,
      country: activePlan.country,
      plan: activePlan.data,
      location: activePlan.slug,
      status: planStatus,
      date: new Date().toLocaleDateString(),
      price: `$${Number(activePlan.price).toFixed(2)}`,
      icon: Phone as any,

      statusInfo: {
        label: statusLabelFrom(planStatus),
        badgeClass: badgeClassFrom(planStatus),
        circleClass: circleClassFrom(planStatus),
        paragraph: paragraphFrom(planStatus),
      },
    };
  }, [activePlan, planStatus]);

  const openViewDetails = () => {
    if (!orderForModal) return;
    setSelectedOrder(orderForModal);
    setIsViewOpen(true);
  };

  const openDeactivate = () => {
    if (!orderForModal) return;
    setSelectedOrder(orderForModal);
    setIsDeactivateOpen(true);
  };

  // ✅ this runs when user confirms deactivate inside the modal
  const handleDeactivateConfirm = () => {
    setPlanStatus("expired"); // 🔥 status change
    setIsDeactivateOpen(false); // close modal
  };

  // ✅ empty state
  if (!hasPlan || !activePlan) {
    const stats = [
      { label: "Active plan", value: "0", icon: Phone },
      { label: "Total Order", value: "0", icon: Phone },
      { label: "Device", value: "0", icon: Phone },
    ];

    return (
      <div className="max-w-4xl mx-auto space-y-10 py-14 px-5">
        <div className="space-y-2.5">
          <p className="text-sm text-white/80">Overview</p>

          <SubTitle className="text-3xl font-bold text-[#033043] dark:text-white mb-2">
            Welcome Envilon eSIM, {`${user.firstName}`.trim() || "Guest"}
          </SubTitle>

          <SubText className="text-[#033043B2] dark:text-[#E8E2D9]">
            Get started by purchasing your first eSIM plan and experience seamless global connectivity.
          </SubText>
        </div>

        <div className="space-y-4">
          <SubTitle className="text-4xl font-bold text-[#033043] dark:text-white">
            Ready to get connected?
          </SubTitle>

          <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-lg">
            Choose from our eSIM plans and start using data instantly.
          </SubText>

          <div className="pt-3">
            <button
              onClick={() => navigate("/destination")}
              className="bg-[#E27E36] text-white text-sm tracking-wider py-3 px-7 rounded-sm transition-all duration-300 transform hover:scale-105 hover:bg-[#c45e15]"
            >
              Choose a Plan
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 pt-3 pb-10">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-transparent rounded-xl border border-[#BFD2D9] p-4 flex gap-3"
            >
              <div className="bg-[#9CC5CA33] p-3 rounded-full hidden lg:block">
                <stat.icon className="w-8 h-8 text-[#144E5A] dark:text-[#7EC7CE]" />
              </div>

              <div>
                <div className="text-sm lg:text-base text-[#033043] dark:text-white font-medium">
                  {stat.label}
                </div>
                <div className="text-base text-[#033043B2] dark:text-[#E8E2D9] font-semibold">
                  {stat.value}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ✅ badge content
  const statusLabel = statusLabelFrom(planStatus);
  const badgeClass = badgeClassFrom(planStatus);

  // demo chart state
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [chartType, setChartType] = useState<"daily" | "weekly" | "quarterly">("daily");

  const usageData =
    chartType === "daily"
      ? [
          { label: "Mon", usage: 70 },
          { label: "Tue", usage: 15 },
          { label: "Wed", usage: 100 },
          { label: "Thu", usage: 35 },
          { label: "Fri", usage: 25 },
          { label: "Sat", usage: 75 },
          { label: "Sun", usage: 30 },
        ]
      : chartType === "weekly"
      ? [
          { label: "Week 1", usage: 50 },
          { label: "Week 2", usage: 15 },
          { label: "Week 3", usage: 100 },
          { label: "Week 4", usage: 25 },
        ]
      : [
          { label: "Q1", usage: 70 },
          { label: "Q2", usage: 15 },
          { label: "Q3", usage: 100 },
          { label: "Q4", usage: 45 },
        ];

  const chartLabel =
    chartType === "daily" ? "Daily Use" : chartType === "weekly" ? "Weekly Use" : "Quarterly Use";

  const handleSelect = (type: "daily" | "weekly" | "quarterly") => {
    setChartType(type);
    setIsDropdownOpen(false);
  };

  const stats = [
    { label: "Active plan", value: String(activePlanCount), icon: Phone },
    { label: "Total Order", value: String(ordersCount), icon: Phone },
    { label: "Device", value: String(devicesCount), icon: Phone },
  ];

  const planTitle = `${activePlan.country} ${activePlan.data} Plan`;

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-14 px-5">
      <div className="space-y-2.5">
        <SubTitle className="text-3xl font-bold text-[#033043] dark:text-white mb-2">
          Welcome, {`${user.firstName}`.trim() || "Guest"}
        </SubTitle>
        <SubText className="text-[#033043CC] dark:text-[#E8E2D9]">
          Here's a quick look at your eSIM activity and account
        </SubText>
      </div>

      <div className="flex flex-col lg:flex-row xl:justify-between gap-3">
        {/* Plan card */}
        <div className="bg-white dark:bg-transparent rounded-lg border border-gray-200 dark:border-[#BFD2D9] py-8 px-6 w-full xl:w-[70%]">
          <div className="flex items-center justify-between gap-2">
            <SubText className="text-[#033043CC] dark:text-[#E8E2D9]">Your current plan</SubText>

            {/* ✅ status badge that changes */}
            <Badge className={badgeClass}>{statusLabel}</Badge>
          </div>

          <div className="flex gap-2 mt-3 items-center">
            <Phone className="text-[#033043] dark:text-white w-6 h-6" />
            <SubTitle className="text-xl md:text-2xl font-semibold text-[#033043] dark:text-white">
              {planTitle}
            </SubTitle>
          </div>

          <div className="flex flex-col lg:flex-row gap-6 mt-8">
            <div className="flex-1">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <p className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">Data Remaining:</p>
                  <p className="text-sm bg-[#EB9653] py-1 px-3 border border-[#BFD2D9] rounded-full text-white">
                    {dataRemaining}
                  </p>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">Duration:</span>
                  <span className="text-sm font-medium text-[#033043] dark:text-white">
                    {activePlan.duration}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">Expiry:</span>
                  <span className="text-sm font-medium text-[#033043] dark:text-white">
                    {expiryDate}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">Device:</span>
                  <span className="text-sm font-medium text-[#033043] dark:text-white">
                    {activeDeviceName}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">Price:</span>
                  <span className="text-sm font-medium text-[#033043] dark:text-white">
                    ${Number(activePlan.price).toFixed(2)}
                  </span>
                </div>
              </div>

              {/* ✅ buttons */}
              <div className="mt-6 flex gap-3">
                <button
                  onClick={openViewDetails}
                  className="px-5 py-3 bg-[#E27E36] text-white rounded-lg hover:bg-orange-500 transition-colors cursor-pointer"
                >
                  View Details
                </button>

                <button
                  onClick={openDeactivate}
                  className="px-5 py-3 text-[#E27E36] border border-[#E27E36] rounded-lg transition-colors cursor-pointer"
                >
                  Deactivate
                </button>
              </div>
            </div>

            {/* Chart */}
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 relative">
                  <p className="font-semibold text-base">Sort:</p>

                  <div
                    className="flex items-center gap-2 text-[#033043] dark:text-white text-sm border border-gray-400 cursor-pointer py-1 px-3 rounded-2xl"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  >
                    <p>{chartType === "daily" ? "Daily" : chartType === "weekly" ? "Weekly" : "Quarterly"}</p>
                    <BsChevronDown />
                  </div>

                  {isDropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 w-32 bg-white dark:bg-[#141B24] border border-gray-300 rounded-md shadow-lg z-10">
                      <div
                        onClick={() => handleSelect("daily")}
                        className="px-4 py-2 text-sm hover:bg-white hover:dark:bg-[#141B24] cursor-pointer"
                      >
                        Daily
                      </div>
                      <div
                        onClick={() => handleSelect("weekly")}
                        className="px-4 py-2 text-sm hover:bg-white hover:dark:bg-[#141B24] cursor-pointer"
                      >
                        Weekly
                      </div>
                      <div
                        onClick={() => handleSelect("quarterly")}
                        className="px-4 py-2 text-sm hover:bg-white hover:dark:bg-[#141B24] cursor-pointer"
                      >
                        Quarterly
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <SubTitle>{chartLabel}</SubTitle>
                  <p className="text-sm text-gray-600">
                    {usageData[1]?.label}: {usageData[1]?.usage}mb
                  </p>
                </div>
              </div>

              <div className="flex items-end justify-end gap-4 w-full mt-6">
                {usageData.map((item, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <div className="relative w-[12px] h-20 bg-[#E9E3D5] rounded-lg overflow-hidden">
                      <span
                        className="absolute bottom-0 left-0 w-full bg-[#F1A76B] rounded-lg shadow-xl transition-all duration-300"
                        style={{ height: `${item.usage}%` }}
                      />
                    </div>
                    <p className="text-xs mt-1">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* QR */}
        <div className="w-[20%] hidden lg:flex flex-col items-center">
          <h4 className="text-base font-medium text-black dark:text-white mb-3">eSIM QR Code</h4>

          <div
            ref={qrWrapperRef}
            className="bg-white p-2 rounded-lg border border-gray-200 dark:border-[#BFD2D9] mb-3"
          >
            <QRCodeCanvas value={qrValue} size={128} />
          </div>

          <button
            onClick={downloadQrPng}
            className="flex items-center gap-2 text-sm text-primary font-medium hover:text-primary/80 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download QR
          </button>
        </div>
      </div>

      {/* Add Plan Button */}
      <div className="flex justify-center bg-[#EB96531A] p-5 rounded-lg">
        <button
          onClick={() => navigate("/destination")}
          className="px-6 py-3 bg-[#E27E36] text-black rounded-lg hover:bg-orange-500 transition-colors"
        >
          Add Plan
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6 pt-3 pb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-transparent rounded-lg border border-gray-200 p-4 flex gap-3">
            <div className="bg-[#9CC5CA33] p-3 rounded-full hidden lg:block">
              <stat.icon className="w-8 h-8 text-[#144E5A] dark:text-[#7EC7CE]" />
            </div>

            <div>
              <div className="text-sm lg:text-base text-black dark:text-white font-medium">{stat.label}</div>
              <div className="text-base text-black dark:text-white font-semibold">{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ✅ MODALS */}
      {selectedOrder && (
        <>
          <ActivateModal
            isOpen={isViewOpen}
            onClose={() => setIsViewOpen(false)}
            order={selectedOrder}
          />

          <DisActivateModal
            isOpen={isDeactivateOpen}
            onClose={() => setIsDeactivateOpen(false)}
            order={selectedOrder}
            onDeactivate={handleDeactivateConfirm} // ✅ REQUIRED
          />
        </>
      )}
    </div>
  );
};

export default OverviewPage;
