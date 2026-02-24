import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { logo2 } from "../assets";
import { SubText, SubTitle } from "./ui/text";
import { FiEye, FiEyeOff } from "react-icons/fi";
import api from "../lib/api";

const CreatePasswordPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const PasswordSchema = Yup.object({
    password: Yup.string().min(8).required("Required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords must match")
      .required("Required"),
  });

  return (
    <div className="flex items-center justify-center min-h-screen px-6">
      <div className="w-full max-w-md mx-auto bg-white py-10 px-6 rounded-md space-y-6">
        <div className="flex flex-col items-center mb-5">
          <Link to="/" className="text-xl font-bold flex gap-2">
            <img src={logo2} alt="logo2" className="w-[50px] h-[50px]" />
            <p>Envilon</p>
          </Link>
        </div>

        <SubTitle className="text-2xl font-semibold">
          Create New Password
        </SubTitle>

        <Formik
          initialValues={{ password: "", confirmPassword: "" }}
          validationSchema={PasswordSchema}
          onSubmit={async (values) => {
            const email = localStorage.getItem("resetEmail");

            try {
              await api.post("/api/v1/forgot_password_auth/reset-password", {
                email,
                password: values.password,
              });

              localStorage.removeItem("resetEmail");
              navigate("/login");
            } catch (error: any) {
              alert(error?.response?.data?.message || "Reset failed");
            }
          }}
        >
          {() => (
            <Form className="space-y-4">
              <Field
                name="password"
                type={showPassword ? "text" : "password"}
                className="w-full px-4 py-2 border rounded-md"
              />
              <ErrorMessage name="password" component="div" className="text-xs text-red-500" />

              <Field
                name="confirmPassword"
                type={showPassword ? "text" : "password"}
                className="w-full px-4 py-2 border rounded-md"
              />
              <ErrorMessage name="confirmPassword" component="div" className="text-xs text-red-500" />

              <button type="submit" className="w-full bg-[#E27E36] text-white py-2 rounded-md">
                Save Password
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default CreatePasswordPage;