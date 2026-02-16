import React from "react";

export type PaymentMethod = "card" | "paypal" | "googlepay" | "applepay" | "paystack";

type Props = {
  id: PaymentMethod;
  title: string;

  // ✅ for svg imports (string url)
  logoSrc?: string;

  // ✅ for React icons/components (lucide, etc.)
  logoNode?: React.ReactNode;

  // ✅ controlled selection
  paymentMethod: PaymentMethod;
  setPaymentMethod: (val: PaymentMethod) => void;
};

export const PaymentButton: React.FC<Props> = ({
  id,
  title,
  logoSrc,
  logoNode,
  paymentMethod,
  setPaymentMethod,
}) => {
  const active = paymentMethod === id;

  return (
    <button
      type="button"
      onClick={() => setPaymentMethod(id)}
      className={`rounded-xl border p-3 transition flex flex-col items-center justify-center gap-2 ${
        active
          ? "border-[#E27E36] bg-[#EB96531A]"
          : "border-[#E4E4E7] dark:border-[#BFD2D9] hover:border-[#E27E36]"
      }`}
    >
      <div className="w-10 h-10 flex items-center justify-center">
        {logoNode ? (
          logoNode
        ) : logoSrc ? (
          <img src={logoSrc} alt={title} className="w-[50px] h-[50px] object-contain" />
        ) : null}
      </div>

      <p className="text-[11px] font-semibold text-[#033043] dark:text-white text-center leading-tight">
        {title}
      </p>
    </button>
  );
};
