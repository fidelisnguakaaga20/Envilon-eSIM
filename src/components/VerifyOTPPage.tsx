import React, { useRef, useState, useEffect } from "react";
import { logo2 } from "../assets";
import { Link, useNavigate } from "react-router-dom";
import { SubText, SubTitle } from "./ui/text";

const VerifyOtp = () => {
  const [otp, setOtp] = useState<string[]>(Array(4).fill(""));
  const [resendAvailable, setResendAvailable] = useState(false);
  const [timer, setTimer] = useState(34);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (timer === 0) {
      setResendAvailable(true);
      return;
    }
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < otp.length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    if (!resendAvailable) return;
    setOtp(Array(4).fill(""));
    setTimer(34);
    setResendAvailable(false);
    inputsRef.current[0]?.focus();
  };

  const handleSubmit = () => {
    const finalOtp = otp.join("");
    console.log("Entered OTP:", finalOtp);
    navigate("/create-password");
  };

  return (
    <div className="min-h-screen flex items-center justify-center dark:bg-[#141B24] px-4">
      <div className="bg-white dark:bg-[#2D3748] border border-gray-200 dark:border-[#B3A898] p-8 rounded-lg max-w-md w-full space-y-6">
        {/* Logo */}
        <div className="flex flex-col items-center mb-5">
          <Link
            to="/"
            className="text-xl dark:text-white font-bold flex flex-row items-center gap-2"
          >
            <img src={logo2} alt="logo2" className="w-[50px] h-[50px]" />
            <p className="text-[]">Envilon</p>
          </Link>
        </div>

        {/* Title */}
        <div>
          <SubTitle className="text-[#033043] dark:text-white text-2xl font-semibold mb-2">
            Enter Verification Code
          </SubTitle>

          <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm">
            Please enter the 4-digit OTP sent to your email.
          </SubText>
        </div>

        {/* OTP Input */}
        <div className="flex justify-center gap-3">
          {otp.map((value, i) => (
            <input
              key={i} id={`otp-${i}`}
              name={`otp-${i}`}
              aria-label={`Digit ${i + 1}`}
              ref={(el) => {
                inputsRef.current[i] = el;
              }}
              type="password"
              inputMode="numeric"
              maxLength={1}
              value={value}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className="w-16 h-16 text-center text-2xl border rounded-md bg-transparent dark:bg-[#1F2937] dark:text-white border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#28A745]"
            />
          ))}
        </div>

        {/* Timer and Resend */}
        <div className="flex flex-col text-sm gap-2">
          <p className="text-[#28A745]">{`${timer} secs`}</p>
          <p className="text-[#033043] dark:text-white">
            Didn’t get the code?{" "}
            <button
              disabled={!resendAvailable}
              onClick={handleResend}
              className={`font-semibold ${resendAvailable
                ? "text-[#28A745]"
                : "text-gray-400 cursor-not-allowed"
                }`}
            >
              Resend
            </button>
          </p>
        </div>

        {/* Verify Button */}
        <button
          onClick={handleSubmit}
          className="w-full bg-[#E27E36] hover:bg-[#775841] text-white py-2 rounded-md transition"
        >
          Verify
        </button>
      </div>
    </div>
  );
};

export default VerifyOtp;
