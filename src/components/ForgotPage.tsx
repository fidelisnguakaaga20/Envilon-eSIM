import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { logo2 } from "../assets";
import { SubText, SubTitle } from "./ui/text";
import api from "../lib/api";

const ForgotPage = () => {
  const navigate = useNavigate();

  const ForGotSchema = Yup.object({
    email: Yup.string().email().required("Required"),
  });

  return (
    <div className="flex items-center justify-center min-h-screen dark:bg-[#141B24] px-6">
      <div className="w-full max-w-md mx-auto bg-white dark:bg-[#2D3748] border border-[#F5EBE5] dark:border-[#B3A898] py-10 px-6 rounded-md space-y-6">
        <div className="flex flex-col items-center mb-5">
          <Link
            to="/"
            className="text-xl dark:text-white font-bold flex flex-row items-center gap-2"
          >
            <img src={logo2} alt="logo2" className="w-[50px] h-[50px]" />
            <p>Envilon</p>
          </Link>
        </div>

        <div>
          <SubTitle className="text-[#033043] dark:text-white text-2xl font-semibold mb-2">
            Forget Password
          </SubTitle>
          <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm">
            Please enter your Email to get OTP
          </SubText>
        </div>

        <Formik
          initialValues={{ email: "" }}
          validationSchema={ForGotSchema}
          onSubmit={async (values) => {
            try {
              // api baseURL already includes /api/v1
              await api.post("/user_forgot_password/forgot-password", {
                email: values.email,
              });

              localStorage.setItem("resetEmail", values.email);
              navigate("/verify-otp");
            } catch (error: any) {
              alert(error?.response?.data?.message || "Failed to send OTP");
            }
          }}
        >
          {() => (
            <Form className="space-y-4">
              <div>
                <label className="block mb-1 text-sm text-[#033043] dark:text-white">
                  Your Email
                </label>
                <Field
                  name="email"
                  type="email"
                  className="w-full px-4 py-2 border rounded-md bg-transparent dark:text-white"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-xs text-red-500 mt-1"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#E27E36] text-white py-2 rounded-md"
              >
                Send
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default ForgotPage;