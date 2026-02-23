import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { logo2 } from "../assets";
import { SubText, SubTitle } from "./ui/text";
import { FiEye, FiEyeOff } from "react-icons/fi";
import api from "../lib/api";

const SignUpPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const savedUserId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");
    if (savedUserId && token) {
      navigate(`/profile/${savedUserId}`);
    }
  }, [navigate]);

  const SignupSchema = Yup.object({
    firstname: Yup.string().required("Required"),
    lastname: Yup.string().required("Required"),
    email: Yup.string().email().required("Required"),
    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
      .matches(/[a-z]/, "Password must contain at least one lowercase letter")
      .matches(/\d/, "Password must contain at least one number")
      .matches(
        /[@$!%*?&]/,
        "Password must contain at least one special character (@$!%*?&)"
      )
      .required("Required"),
    terms: Yup.boolean().oneOf([true], "You must accept the terms"),
  });

  return (
    <div className="min-h-[100vh] dark:bg-[#141B24] pt-12 px-6">
      <div className="w-full max-w-md mx-auto bg-white dark:bg-[#2D3748] border py-10 px-6 rounded-md space-y-6">
        <div className="flex flex-col items-center mb-5">
          <Link to="/" className="text-xl dark:text-white font-bold flex items-center gap-2">
            <img src={logo2} alt="logo2" className="w-[50px] h-[50px]" />
            <p>Envilon</p>
          </Link>
        </div>

        <div>
          <SubText className="text-sm mb-2">LET'S GET YOU STARTED</SubText>
          <SubTitle className="text-2xl font-semibold">Create an Account</SubTitle>
        </div>

        <Formik
          initialValues={{
            firstname: "",
            lastname: "",
            email: "",
            password: "",
            terms: false,
          }}
          validationSchema={SignupSchema}
          onSubmit={async (values) => {
            try {
              const response = await api.post("/api/v1/user_auth/register", {
                first_name: values.firstname,
                last_name: values.lastname,
                email: values.email,
                password: values.password,
              });

              const data = response.data;

              localStorage.setItem("token", data.token);
              localStorage.setItem("userId", data.data.id);

              navigate(`/profile/${data.data.id}`);
            } catch (error: any) {
              const msg =
                error?.response?.data?.message ||
                error?.response?.data?.errors ||
                "Signup failed";
              alert(msg);
            }
          }}
        >
          {() => (
            <Form className="space-y-4">
              <div>
                <label>First Name</label>
                <Field name="firstname" className="w-full px-4 py-2 border rounded-md" />
                <ErrorMessage name="firstname" component="div" className="text-xs text-red-500" />
              </div>

              <div>
                <label>Last Name</label>
                <Field name="lastname" className="w-full px-4 py-2 border rounded-md" />
                <ErrorMessage name="lastname" component="div" className="text-xs text-red-500" />
              </div>

              <div>
                <label>Email</label>
                <Field name="email" type="email" className="w-full px-4 py-2 border rounded-md" />
                <ErrorMessage name="email" component="div" className="text-xs text-red-500" />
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
                <ErrorMessage name="password" component="div" className="text-xs text-red-500" />
              </div>

              <div className="flex items-center">
                <Field type="checkbox" name="terms" className="mr-2" />
                <label>I agree to Terms</label>
              </div>
              <ErrorMessage name="terms" component="div" className="text-xs text-red-500" />

              <button type="submit" className="w-full bg-[#E27E36] text-white py-2 rounded-md">
                Sign Up
              </button>

              {/* Added: login link (no redesign) */}
              <div className="text-center text-sm mt-4">
                Already have an account?{" "}
                <Link to="/login" className="text-[#7EC7CE]">
                  Log in
                </Link>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default SignUpPage;