import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logo2, GoogleLogo, Facebook, Apple } from '../assets';
import { SubTitle } from './ui/text';
import { FiEye, FiEyeOff } from 'react-icons/fi';

const LoginPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const savedUserId = localStorage.getItem('userId');
    if (savedUserId) {
      navigate(`/profile/${savedUserId}`);
    }
  }, [navigate]);

  const LoginSchema = Yup.object({
    email: Yup.string().email().required('Required'),
    password: Yup.string()
    .min(8, 'Password must be at least 8 characters')
    .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
    .matches(/\d/, 'Password must contain at least one number')
    .matches(/[@$!%*?&]/, 'Password must contain at least one special character (@$!%*?&)')
    .required('Required'),
  });

  return (
    <div className="flex items-center justify-center min-h-screen dark:bg-[#141B24] px-6">
      <div className="w-full max-w-md mx-auto bg-white dark:bg-[#2D3748] border border-[#F5EBE5] dark:border-[#B3A898] py-10 px-6 rounded-md space-y-6">
        <div className="flex flex-col items-center mb-5">
          <Link to="/" className="text-xl dark:text-white font-bold flex flex-row items-center gap-2">
            <img src={logo2} alt="logo2" className="w-[50px] h-[50px]" />
            <p className="text-[]">Envilon</p>
          </Link>
        </div>

        <div>
          <SubTitle className="text-[#033043] dark:text-white text-2xl font-semibold">
            Welcome Back
          </SubTitle>
        </div>

        <Formik
          initialValues={{ email: '', password: '', remember: false }}
          validationSchema={LoginSchema}
          onSubmit={(values) => {
            console.log('Email submitted:', values.email);

            // ✅ Fake ID until backend ready
            const fakeUserId = '12345';

            // ✅ Store for persistence
            localStorage.setItem('userId', fakeUserId);

            // ✅ Redirect to profile
            navigate(`/profile/${fakeUserId}`);
          }}
        >
          {() => (
            <Form className="space-y-4">
              {/* Email */}
              <div>
                <label htmlFor="email" className="block mb-1 text-sm text-[#033043] dark:text-white">
                  Your Email
                </label>
                <Field
                  name="email"
                  id="email"
                  type="email"
                  autoComplete="off"
                  className="w-full px-4 py-2 border rounded-md bg-transparent dark:text-white dark:border-gray-700 focus:outline-none"
                  placeholder="JohnDoe@gmail.com"
                />
                <ErrorMessage name="email" component="div" className="text-xs text-red-500 mt-1" />
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="block mb-1 text-sm text-[#033043] dark:text-white">
                  Password
                </label>
                <div className="relative">
                  <Field
                    name="password"
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    className="w-full px-4 py-2 border rounded-md bg-transparent dark:text-white dark:border-gray-700 focus:outline-none pr-10"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-2.5 text-gray-500 dark:text-gray-300"
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                <ErrorMessage name="password" component="div" className="text-xs text-red-500 mt-1" />
              </div>

              {/* Remember & Forgot */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                  <Field type="checkbox" name="remember" className="w-4 h-4 text-[#033043] dark:text-white" />
                  Remember me
                </label>
                
                <Link to="/forgot-password" className="text-[#7EC7CE] hover:text-[#a4cbcf]">
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#E27E36] hover:bg-[#775841] text-white py-2 rounded-md transition"
              >
                Log In
              </button>

              {/* Divider */}
              <div className="flex items-center gap-2 my-3">
                <hr className="flex-1 border-t border-gray-300" />
                <span className="text-gray-500 text-sm dark:text-gray-400">or</span>
                <hr className="flex-1 border-t border-gray-300" />
              </div>

              {/* Social Buttons */}
              <div className="flex items-center justify-center gap-10">
                <button className="w-[20px]">
                  <img src={GoogleLogo} alt="GoogleLogo" className="w-full" />
                </button>
                <button className="w-[20px]">
                  <img src={Facebook} alt="Facebook" className="w-full" />
                </button>
                <button className="w-[20px]">
                  <img src={Apple} alt="Apple" className="w-full" />
                </button>
              </div>
            </Form>
          )}
        </Formik>


        <div className="text-center text-sm text-[#033043] dark:text-white mt-4">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-[#7EC7CE] hover:text-[#a4cbcf]">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  )
}

export default LoginPage

