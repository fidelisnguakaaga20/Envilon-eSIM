import React, { useRef, useState } from "react";
import { logo2 } from "../assets";
import { Link, useNavigate } from "react-router-dom";
import { SubText, SubTitle } from "./ui/text";
import api from "../lib/api";

const VerifyOTPPage = () => {
  const [otp, setOtp] = useState<string[]>(Array(4).fill(""));
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
  const navigate = useNavigate();

  const handleChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // optional: auto-focus next input (logic-only, no UI change)
    if (value && index < inputsRef.current.length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleSubmit = async () => {
    const finalOtp = otp.join("");
    const email = localStorage.getItem("resetEmail");

    if (!email) {
      alert("Missing reset email. Please restart forgot password flow.");
      return;
    }

    try {
      await api.post("/user_forgot_password/verify-otp", {
        email,
        otp: finalOtp,
      });

      navigate("/create-password");
    } catch (error: any) {
      alert(error?.response?.data?.message || "Invalid OTP");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center dark:bg-[#141B24] px-4">
      <div className="bg-white dark:bg-[#2D3748] border p-8 rounded-lg max-w-md w-full space-y-6">
        <div className="flex flex-col items-center mb-5">
          <Link to="/" className="text-xl dark:text-white font-bold flex gap-2">
            <img src={logo2} alt="logo2" className="w-[50px] h-[50px]" />
            <p>Envilon</p>
          </Link>
        </div>

        <div>
          <SubTitle className="text-2xl font-semibold mb-2">
            Enter Verification Code
          </SubTitle>
          <SubText className="text-sm">
            Please enter the 4-digit OTP sent to your email.
          </SubText>
        </div>

        <div className="flex justify-center gap-3">
          {otp.map((value, i) => (
            <input
              key={i}
              ref={(el) => (inputsRef.current[i] = el)}
              type="password"
              maxLength={1}
              value={value}
              onChange={(e) => handleChange(i, e.target.value)}
              className="w-16 h-16 text-center text-2xl border rounded-md"
            />
          ))}
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-[#E27E36] text-white py-2 rounded-md"
        >
          Verify
        </button>
      </div>
    </div>
  );
};

export default VerifyOTPPage;