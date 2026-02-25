import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { logo2 } from "../assets";
import { SubTitle } from "./ui/text";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../store";
import { setUser } from "../redux/userSlice";
import api from "../lib/api";

const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const savedUserId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");
    if (savedUserId && token) {
      navigate(`/profile/${savedUserId}`);
    }
  }, [navigate]);

  const LoginSchema = Yup.object({
    email: Yup.string().email().required("Required"),
    password: Yup.string().required("Required"),
  });

  return (
    <div className="flex items-center justify-center min-h-screen px-6">
      <div className="w-full max-w-md mx-auto bg-white py-10 px-6 rounded-md space-y-6">
        <div className="flex flex-col items-center mb-5">
          <Link
            to="/"
            className="text-xl font-bold flex flex-row items-center gap-2"
          >
            <img src={logo2} alt="logo2" className="w-[50px] h-[50px]" />
            <p>Envilon</p>
          </Link>
        </div>

        <SubTitle className="text-2xl font-semibold">Welcome Back</SubTitle>

        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={LoginSchema}
          onSubmit={async (values) => {
            try {
              // IMPORTANT: api baseURL already includes /api/v1
              const response = await api.post("/user_auth/login", values);
              const data = response.data;

              localStorage.setItem("token", data.token);
              localStorage.setItem("userId", data.data.id);
              localStorage.setItem("user", JSON.stringify(data.data));

              dispatch(
                setUser({
                  id: data.data.id,
                  firstName: data.data.first_name,
                  lastName: data.data.last_name,
                  email: data.data.email,
                  phoneNumber: "",
                  gender: "Male",
                  timezone: "",
                  language: "",
                  currency: "",
                  avatar: "",
                })
              );

              navigate(`/profile/${data.data.id}`);
            } catch (error: any) {
              const msg =
                error?.response?.data?.message ||
                error?.response?.data?.errors ||
                "Login failed";
              alert(msg);
            }
          }}
        >
          {() => (
            <Form className="space-y-4">
              <div>
                <label>Email</label>
                <Field
                  name="email"
                  type="email"
                  className="w-full px-4 py-2 border rounded-md"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-xs text-red-500"
                />
              </div>

              <div>
                <label>Password</label>
                <div className="relative">
                  <Field
                    name="password"
                    type={showPassword ? "text" : "password"}
                    className="w-full px-4 py-2 border rounded-md"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5"
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-xs text-red-500"
                />

                {/* restore forgot password entry point (no redesign) */}
                <div className="mt-2 text-right">
                  <Link to="/forgot-password" className="text-sm text-[#7EC7CE]">
                    Forgot password?
                  </Link>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#E27E36] text-white py-2 rounded-md"
              >
                Log In
              </button>
            </Form>
          )}
        </Formik>

        <div className="text-center text-sm mt-4">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-[#7EC7CE]">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;