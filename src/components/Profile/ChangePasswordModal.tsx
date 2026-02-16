import React, { useEffect, useRef, useState } from 'react'
import * as Yup from 'yup';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { FiEyeOff } from 'react-icons/fi';
import { BsEye } from 'react-icons/bs';
import { Mail } from 'lucide-react';
import Support from '../icon/Support';
import { logo2, overlay } from '../../assets';
import { SubTitle } from '../ui/text';

interface ChangePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  email: string;
}

type Step = 'email' | 'otp' | 'password' | 'success';

const emailValidationSchema = Yup.object({
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
});

const otpValidationSchema = Yup.object({
  otp: Yup.string()
    .length(6, 'OTP must be 6 digits')
    .matches(/^\d+$/, 'OTP must contain only numbers')
    .required('OTP is required'),
});

const passwordValidationSchema = Yup.object({
  password: Yup.string()
    .min(8, 'Password must be at least 8 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one uppercase letter, one lowercase letter, and one number')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Please confirm your password'),
});

const ChangePasswordModal = ({ isOpen, onClose }: ChangePasswordModalProps) => {
  const [currentStep, setCurrentStep] = useState<Step>('email');
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const [resendAvailable, setResendAvailable] = useState(false);
  const [timer, setTimer] = useState(34);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const handleClose = () => {
    setCurrentStep('email');
    setSubmittedEmail('');
    setOtp(Array(6).fill(""));
    setResendAvailable(false);
    setTimer(34);
    setShowPassword(false);
    setShowConfirmPassword(false);
    onClose();
  };

  const handleEmailSubmit = async (values: { email: string }) => {
    setSubmittedEmail(values.email);

    // Fake API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setCurrentStep("otp");
  };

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

  const handleOtpSubmit = () => {
    const finalOtp = otp.join("");
    console.log("Entered OTP:", finalOtp);
    setCurrentStep("password");
  };

  const handleResend = () => {
    if (!resendAvailable) return;
    setOtp(Array(6).fill(""));
    setTimer(34);
    setResendAvailable(false);
    inputsRef.current[0]?.focus();
  };


  const handlePasswordSubmit = async (values: { password: string }) => {
    // Fake API update
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setCurrentStep("success");
  };


  const renderEmailStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="mx-auto w-12 h-12 bg-[#9CC5CA33] rounded-full flex items-center justify-center mb-4">
          <Mail className="h-6 w-6 text-[#144E5A] dark:text-[#7EC7CE]" />
        </div>

        <SubTitle className="text-lg font-semibold text-[#033043] dark:text-white">Enter your email</SubTitle>

        <p className="text-sm text-[#033043B2] dark:text-[#E8E2D9] mt-1">
          We'll send a verification code to your email address
        </p>
      </div>

      <Formik
        initialValues={{ email: '' }}
        validationSchema={emailValidationSchema}
        onSubmit={handleEmailSubmit}
      >
        {({ isSubmitting }) => (
          <Form className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="email" className="block mb-1 text-sm text-[#033043] dark:text-white">Email Address</label>
              <Field
                id="email"
                name="email"
                type="email"
                autoComplete="off"
                placeholder="JohnDoe@gmail.com"
                className="w-full px-4 py-2 border rounded-md bg-transparent dark:text-white dark:border-gray-700 focus:outline-none"
              />
              <ErrorMessage name="email" component="p" className="text-sm text-red-500" />
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-[#E27E36] hover:bg-[#775841] text-white py-2 rounded-md transition"
              >
                Send Code
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );

  const renderOtpStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="mx-auto w-12 h-12 bg-[#9CC5CA33] rounded-full flex items-center justify-center mb-4">
          <Support className="h-6 w-6 text-[#144E5A] dark:text-[#7EC7CE]" />
        </div>

        <SubTitle className="text-lg font-semibold text-[#033043] dark:text-white">Enter verification code</SubTitle>

        <p className="text-sm text-[#033043B2] dark:text-[#E8E2D9] mt-1">
          We sent a 6-digit code to <span className="font-medium">{submittedEmail}</span>
        </p>
      </div>
      <div className="space-y-2">
        <label htmlFor="otp-0" className="block mb-1 text-sm text-[#033043] dark:text-white">
          Verification Code
        </label>

        <div className="flex justify-center gap-1">
          {otp.map((value, i) => (
            <input
              key={i}
              id={`otp-${i}`}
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

      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => setCurrentStep('email')}
          className="flex-1"
        >
          Back
        </Button>
        <Button
          type="submit"
          onClick={handleOtpSubmit}
          className="flex-1 bg-[#E27E36] hover:bg-[#775841] text-white py-2 rounded-md transition"
        >
          Verify
        </Button>
      </div>
    </div>
  );

  const renderPasswordStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="mx-auto w-12 h-12 bg-[#9CC5CA33] rounded-full flex items-center justify-center mb-4">
          <Support className="h-6 w-6 text-[#144E5A] dark:text-[#7EC7CE]" />
        </div>

        <SubTitle className="text-lg font-semibold text-[#033043] dark:text-white">Set new password</SubTitle>

        <p className="text-sm text-[#033043B2] dark:text-[#E8E2D9] mt-1">
          Choose a strong password for your account
        </p>
      </div>

      <Formik
        initialValues={{ password: '', confirmPassword: '' }}
        validationSchema={passwordValidationSchema}
        onSubmit={handlePasswordSubmit}
      >
        {({ isSubmitting, errors, touched }) => (
          <Form className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="password" className="block mb-1 text-sm text-[#033043] dark:text-white">New Password</label>
              <div className="relative">
                <Field
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••••"
                  className="w-full px-4 py-2 border rounded-md bg-transparent dark:text-white dark:border-gray-700 focus:outline-none pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showConfirmPassword ? (
                    <FiEyeOff className="h-4 w-4" />
                  ) : (
                    <BsEye className="h-4 w-4" />
                  )}
                </Button>
              </div>
              <ErrorMessage name="password" component="p" className="text-sm text-red-500" />
            </div>

            <div className="space-y-2">
              <label htmlFor="confirmPassword" className="block mb-1 text-sm text-[#033043] dark:text-white">Confirm Password</label>
              <div className="relative">
                <Field
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="••••••••••"
                  className="w-full px-4 py-2 border rounded-md bg-transparent dark:text-white dark:border-gray-700 focus:outline-none pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <FiEyeOff className="h-4 w-4" />
                  ) : (
                    <BsEye className="h-4 w-4" />
                  )}
                </Button>
              </div>
              <ErrorMessage name="confirmPassword" component="p" className="text-sm text-red-500" />
            </div>

            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-[#E27E36] hover:bg-[#775841] text-white py-2 rounded-md transition"
              >
                Update Password
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );

  const renderSuccessStep = () => (
    <div className="space-y-6 flex flex-col items-center">
      <img src={overlay} alt="logo2" className="w-[100px] h-[100px]" />

      <div>
        <SubTitle className="text-[#033043] dark:text-white text-2xl font-semibold mb-2 text-center">Congratulations!</SubTitle>

        <p className="text-[#033043B2] dark:text-[#E8E2D9] text-sm text-center">
          Your password has been successfully updated. You can now use your new password to sign in.
        </p>
      </div>
      <Button
        onClick={handleClose}
        className="w-full bg-[#E27E36] hover:bg-[#775841] text-white py-2 rounded-md transition"
      >
        Done
      </Button>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'email':
        return renderEmailStep();
      case 'otp':
        return renderOtpStep();
      case 'password':
        return renderPasswordStep();
      case 'success':
        return renderSuccessStep();
      default:
        return renderEmailStep();
    }
  };
  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md bg-white dark:bg-[#141B24]">
        <DialogHeader className="flex flex-row items-center justify-between pb-4">
          <DialogTitle className="text-xl font-semibold text-[#033043] dark:text-white">Change Password</DialogTitle>
          {/* {currentStep !== 'success' && (
            
          )} */}
        </DialogHeader>

        {renderCurrentStep()}
      </DialogContent>
    </Dialog>
  )
}

export default ChangePasswordModal