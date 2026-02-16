import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Container from "../../layouts/Container";
import { logo2 } from "../../assets";
import { SubText, SubTitle, Title } from "../../components/ui/text";
import Support from "../../components/icon/Support";
import {
  PaymentButton,
  type PaymentMethod,
} from "../../components/Destination/PaymentMethod";
import PayPal from "../../assets/PayPal.svg";
import GooglePay from "../../assets/GooglePay.svg";
import ApplePay from "../../assets/ApplePay.svg";
import Paystack from "../../assets/Paystack.svg";
import { FaRegCreditCard } from "react-icons/fa";
import Visa from "../../assets/Visa.svg";
import Mastercard from "../../assets/Mastercard.svg";
import AmericanExpress from "../../assets/AmericanExpress.svg";
import Discover from "../../assets/Discover.svg";
import JCB from "../../assets/JCB.svg";
import UnionPay from "../../assets/UnionPay.svg";

type CheckoutPayload = {
  destinationId: string | number;
  slug: string;
  country: string;
  data: string;
  duration: string;
  price: number;
  planId: string | number;
};

type CheckoutState = {
  payload?: CheckoutPayload;
  userId?: string;
};

type StoredOrder = CheckoutPayload & {
  orderId: string;
  createdAt: string; // ISO
};

const ORDERS_KEY = "orders";

const Checkout: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as CheckoutState | undefined;

  // ✅ prefer router state; fallback to localStorage for refresh
  const payload = useMemo<CheckoutPayload | undefined>(() => {
    if (state?.payload) return state.payload;

    const saved = localStorage.getItem("checkoutPayload");
    if (!saved) return undefined;

    try {
      return JSON.parse(saved) as CheckoutPayload;
    } catch {
      return undefined;
    }
  }, [state]);

  // ✅ logged-in check (adjust if you use token instead)
  const userId = state?.userId || localStorage.getItem("userId") || "";
  const isLoggedIn = Boolean(userId);

  // ✅ overwrite stale localStorage when arriving via state
  useEffect(() => {
    if (state?.payload) {
      localStorage.setItem("checkoutPayload", JSON.stringify(state.payload));
    }
  }, [state?.payload]);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [isPaying, setIsPaying] = useState(false);

  // ✅ popup control
  const [authNoticeOpen, setAuthNoticeOpen] = useState(false);
  const noticeTimerRef = useRef<number | null>(null);

  // ✅ scroll target for popup
  const authNoticeRef = useRef<HTMLDivElement | null>(null);

  const total = payload?.price ?? 0;

  // ✅ hide popup automatically if user becomes logged in
  useEffect(() => {
    if (isLoggedIn) setAuthNoticeOpen(false);
  }, [isLoggedIn]);

  const showAuthNotice = () => {
    setAuthNoticeOpen(true);

    setTimeout(() => {
      authNoticeRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 50);

    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => {
      setAuthNoticeOpen(false);
    }, 4000);
  };

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    };
  }, []);

  if (!payload || !slug) {
    return (
      <Container className="pt-14 md:pt-22 pb-10 px-4 lg:px-6">
        <div className="max-w-3xl mx-auto border border-[#E4E4E7] dark:border-[#BFD2D9] rounded-xl p-6 bg-white dark:bg-transparent">
          <SubTitle className="text-2xl font-bold text-[#033043] dark:text-white">
            Checkout
          </SubTitle>
          <SubText className="mt-2 text-[#033043B2] dark:text-[#E8E2D9]">
            No plan selected. Please go back and choose a destination plan.
          </SubText>

          <div className="mt-6 flex gap-3">
            <button
              onClick={() => navigate(-1)}
              className="px-4 py-2 rounded-lg bg-[#E27E36] hover:bg-orange-500 text-white"
            >
              Go back
            </button>
            <button
              onClick={() => navigate("/")}
              className="px-4 py-2 rounded-lg border"
            >
              Home
            </button>
          </div>
        </div>
      </Container>
    );
  }

  // ✅ Save order into localStorage(orders)
  const saveOrderToHistory = (p: CheckoutPayload) => {
    const existing = localStorage.getItem(ORDERS_KEY);
    let orders: StoredOrder[] = [];

    try {
      orders = existing ? (JSON.parse(existing) as StoredOrder[]) : [];
      if (!Array.isArray(orders)) orders = [];
    } catch {
      orders = [];
    }

    const order: StoredOrder = {
      ...p,
      orderId:
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `order_${Date.now()}_${Math.random().toString(16).slice(2)}`,
      createdAt: new Date().toISOString(),
    };

    orders.push(order);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  };

  const handlePayNow = async () => {
    // ✅ block payment for new users
    if (!isLoggedIn) {
      showAuthNotice();
      return;
    }

    try {
      setIsPaying(true);
      await new Promise((r) => setTimeout(r, 700));

      // ✅ Save to orders history (this makes Total Order increment)
      saveOrderToHistory(payload);

      // ✅ keep current active plan
      localStorage.setItem("hasPlan", "true");
      localStorage.setItem("activePlan", JSON.stringify(payload));
      localStorage.removeItem("checkoutPayload");

      if (userId) navigate(`/profile/${userId}/overview`);
      else navigate(`/profile/overview`);
    } finally {
      setIsPaying(false);
    }
  };

  // ✅ guard payment-method switching
  const setPaymentMethodGuarded = (val: PaymentMethod) => {
    if (!isLoggedIn) {
      showAuthNotice();
      return;
    }
    setPaymentMethod(val);
  };

  const CardLogo = ({ src, alt }: { src: string; alt: string }) => (
    <div className="h-10 w-14 flex items-center justify-center rounded-md border border-gray-200 dark:border-[#BFD2D9] bg-white dark:bg-transparent px-2">
      <img src={src} alt={alt} className="h-6 w-full object-contain" />
    </div>
  );

  // ✅ update these routes to match your app
  const goLogin = () =>
    navigate("/login", {
      state: { redirectTo: location.pathname, checkoutSlug: slug },
    });

  const goSignup = () =>
    navigate("/signup", {
      state: { redirectTo: location.pathname, checkoutSlug: slug },
    });

  return (
    <div className="dark:bg-[#141B24]">
      <Container className="pb-4 ">
        <Link to="/" className="text-xl font-bold flex flex-row items-center gap-2">
          <img src={logo2} alt="logo2" className="w-[40px] h-[40px]" />
          <p>Envilon</p>
        </Link>
      </Container>

      <Container className="pb-10 px-4 lg:px-6">
        <div className="max-w-5xl mx-auto">
          {/* ✅ TOP BAR: Login/Sign up for NEW users only */}
          {!isLoggedIn && (
            <div className="mb-5 flex flex-col items-end gap-2">
              <div className="flex items-center justify-end gap-3">
                <button
                  onClick={goLogin}
                  className="px-4 py-2 rounded-lg border border-[#033043] dark:border-white text-[#033043] dark:text-white hover:opacity-80 transition text-sm font-semibold"
                >
                  Login
                </button>
                <button
                  onClick={goSignup}
                  className="px-4 py-2 rounded-lg bg-[#E27E36] hover:bg-orange-500 text-white transition text-sm font-semibold"
                >
                  Sign up
                </button>
              </div>

              {/* ✅ Popup under Login/Sign up (scroll target) */}
              {authNoticeOpen && (
                <div ref={authNoticeRef} className="w-full sm:w-auto">
                  <div className="mt-2 rounded-lg border border-[#E27E36]/30 bg-[#EB96531A] px-4 py-3 text-sm text-[#033043] dark:text-white">
                    Please <span className="font-semibold">log in</span> or{" "}
                    <span className="font-semibold">sign up</span> to select a
                    payment method and complete checkout.
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Header */}
          <div className="mb-8">
            <Title className="text-2xl md:text-4xl font-bold text-[#033043] dark:text-white">
              Checkout
            </Title>
            <SubText className="text-[#033043B2] dark:text-[#E8E2D9]">
              Review your order and complete payment
            </SubText>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Payment */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white dark:bg-transparent border border-[#E4E4E7] dark:border-[#BFD2D9] rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <SubTitle className="text-lg font-semibold text-[#033043] dark:text-white">
                    Payment Method
                  </SubTitle>
                  <span className="text-xs px-3 py-1 rounded-full bg-[#EB96531A] text-[#E27E36] border border-[#EB96531A]">
                    Secure
                  </span>
                </div>

                {/* Methods */}
                <div className="mt-5 grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                  <PaymentButton
                    id="card"
                    title="Card"
                    logoNode={<FaRegCreditCard className="w-6 h-6" />}
                    paymentMethod={paymentMethod}
                    setPaymentMethod={setPaymentMethodGuarded}
                  />

                  <PaymentButton
                    id="paypal"
                    title="PayPal"
                    logoSrc={PayPal}
                    paymentMethod={paymentMethod}
                    setPaymentMethod={setPaymentMethodGuarded}
                  />

                  <PaymentButton
                    id="googlepay"
                    title="Google Pay"
                    logoSrc={GooglePay}
                    paymentMethod={paymentMethod}
                    setPaymentMethod={setPaymentMethodGuarded}
                  />

                  <PaymentButton
                    id="applepay"
                    title="Apple Pay"
                    logoSrc={ApplePay}
                    paymentMethod={paymentMethod}
                    setPaymentMethod={setPaymentMethodGuarded}
                  />

                  <PaymentButton
                    id="paystack"
                    title="Paystack"
                    logoSrc={Paystack}
                    paymentMethod={paymentMethod}
                    setPaymentMethod={setPaymentMethodGuarded}
                  />
                </div>

                {/* Card UI */}
                {paymentMethod === "card" && (
                  <>
                    <div className="mt-6">
                      <p className="text-sm font-semibold text-[#033043] dark:text-white">
                        Supported Cards
                      </p>
                      <div className="mt-3 flex flex-wrap gap-3">
                        <CardLogo src={Visa} alt="Visa" />
                        <CardLogo src={Mastercard} alt="Mastercard" />
                        <CardLogo src={AmericanExpress} alt="American Express" />
                        <CardLogo src={Discover} alt="Discover" />
                        <CardLogo src={JCB} alt="JCB" />
                        <CardLogo src={UnionPay} alt="UnionPay" />
                      </div>
                    </div>

                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <label className="text-sm text-[#033043] dark:text-white font-medium">
                          Card Number
                        </label>
                        <input
                          className="mt-2 w-full rounded-lg border border-gray-300 dark:border-[#BFD2D9] bg-white/70 dark:bg-transparent px-4 py-3 outline-none"
                          placeholder="1234 5678 9012 3456"
                        />
                      </div>

                      <div>
                        <label className="text-sm text-[#033043] dark:text-white font-medium">
                          Expiry Date
                        </label>
                        <input
                          className="mt-2 w-full rounded-lg border border-gray-300 dark:border-[#BFD2D9] bg-white/70 dark:bg-transparent px-4 py-3 outline-none"
                          placeholder="MM/YY"
                        />
                      </div>

                      <div>
                        <label className="text-sm text-[#033043] dark:text-white font-medium">
                          CVV
                        </label>
                        <input
                          className="mt-2 w-full rounded-lg border border-gray-300 dark:border-[#BFD2D9] bg-white/70 dark:bg-transparent px-4 py-3 outline-none"
                          placeholder="123"
                        />
                      </div>
                    </div>
                  </>
                )}

                {paymentMethod === "paypal" && (
                  <div className="mt-6 rounded-lg border border-dashed border-[#BFD2D9] p-4 text-sm text-[#033043B2] dark:text-[#E8E2D9]">
                    You’ll be redirected to PayPal to complete payment. (Demo UI)
                  </div>
                )}

                {paymentMethod === "googlepay" && (
                  <div className="mt-6 rounded-lg border border-dashed border-[#BFD2D9] p-4 text-sm text-[#033043B2] dark:text-[#E8E2D9]">
                    You’ll be redirected to Google Pay to complete payment. (Demo UI)
                  </div>
                )}

                {paymentMethod === "applepay" && (
                  <div className="mt-6 rounded-lg border border-dashed border-[#BFD2D9] p-4 text-sm text-[#033043B2] dark:text-[#E8E2D9]">
                    You’ll be redirected to Apple Pay to complete payment. (Demo UI)
                  </div>
                )}

                {paymentMethod === "paystack" && (
                  <div className="mt-6 rounded-lg border border-dashed border-[#BFD2D9] p-4 text-sm text-[#033043B2] dark:text-[#E8E2D9]">
                    You’ll be redirected to Paystack to complete payment. (Demo UI)
                  </div>
                )}
              </div>

              {/* Desktop Pay button */}
              <div className="bg-white dark:bg-transparent border border-[#E4E4E7] dark:border-[#BFD2D9] rounded-xl p-6 hidden lg:block">
                <button
                  onClick={handlePayNow}
                  disabled={isPaying}
                  className="w-full py-6 bg-[#E27E36] hover:bg-orange-500 text-white text-base font-semibold rounded-xl disabled:opacity-60"
                >
                  {isPaying ? "Processing..." : `Pay Now $${total.toFixed(2)}`}
                </button>

                <div className="flex items-center justify-center gap-2 text-sm text-[#033043B2] dark:text-[#E8E2D9] mt-4">
                  <Support className="w-5 h-5" />
                  Secure payment guaranteed
                </div>
              </div>
            </div>

            {/* Right: Summary */}
            <div className="space-y-6">
              <div className="bg-white dark:bg-transparent border border-[#E4E4E7] dark:border-[#BFD2D9] rounded-xl p-6">
                <SubTitle className="text-lg font-semibold text-[#033043] dark:text-white">
                  Order Summary
                </SubTitle>

                <div className="mt-5 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#033043B2] dark:text-[#E8E2D9]">Country</span>
                    <span className="font-semibold text-[#033043] dark:text-white">
                      {payload.country}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-[#033043B2] dark:text-[#E8E2D9]">Plan</span>
                    <span className="font-semibold text-[#033043] dark:text-white">
                      {payload.data}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-[#033043B2] dark:text-[#E8E2D9]">Duration</span>
                    <span className="font-semibold text-[#033043] dark:text-white">
                      {payload.duration}
                    </span>
                  </div>

                  <div className="border-t border-[#E4E4E7] dark:border-[#BFD2D9] pt-4 flex justify-between">
                    <span className="text-[#033043B2] dark:text-[#E8E2D9]">Total</span>
                    <span className="font-bold text-[#033043] dark:text-white">
                      ${Number(payload.price).toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => navigate(-1)}
                  className="w-full mt-6 px-4 py-2 rounded-lg border hover:bg-black/5 dark:hover:bg-white/10"
                >
                  Change Plan
                </button>
              </div>

              <div className="bg-[#EB96531A] border border-[#EB96531A] rounded-xl p-6">
                <p className="text-sm font-semibold text-[#033043] dark:text-white">
                  After payment
                </p>
                <p className="text-sm text-[#033043B2] dark:text-[#E8E2D9] mt-2">
                  Your eSIM will be available in your dashboard. You can install via QR code and start using data instantly.
                </p>
              </div>
            </div>

            {/* Mobile Pay button */}
            <div className="bg-white dark:bg-transparent border border-[#E4E4E7] dark:border-[#BFD2D9] rounded-xl p-6 lg:hidden block">
              <button
                onClick={handlePayNow}
                disabled={isPaying}
                className="w-full py-6 bg-[#E27E36] hover:bg-orange-500 text-white text-base font-semibold rounded-xl disabled:opacity-60"
              >
                {isPaying ? "Processing..." : `Pay Now $${total.toFixed(2)}`}
              </button>

              <div className="flex items-center justify-center gap-2 text-sm text-[#033043B2] dark:text-[#E8E2D9] mt-4">
                <Support className="w-5 h-5" />
                Secure payment guaranteed
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Checkout;
