import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logo2, GoogleLogo,Facebook, Apple } from '../assets';
import { SubText, SubTitle } from './ui/text';
import { FiEye, FiEyeOff } from 'react-icons/fi';


const SignUpPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
      const savedUserId = localStorage.getItem('userId');
      if (savedUserId) {
        navigate(`/profile/${savedUserId}`);
      }
    }, [navigate]);

  const SignupSchema = Yup.object({
    firstname: Yup.string().required('Required'),
    lastname: Yup.string().required('Required'),
    email: Yup.string().email().required('Required'),
    password: Yup.string()
    .min(8, 'Password must be at least 8 characters')
    .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
    .matches(/\d/, 'Password must contain at least one number')
    .matches(/[@$!%*?&]/, 'Password must contain at least one special character (@$!%*?&)')
    .required('Required'),
    terms: Yup.boolean().oneOf([true], 'You must accept the terms'),
  });

  return (
    <div className="min-h-[100vh] dark:bg-[#141B24] pt-12 lg; px-6">
      <div className="w-full max-w-md mx-auto bg-white dark:bg-[#2D3748] border border-[#F5EBE5] dark:border-[#B3A898] py-10 px-6 rounded-md space-y-6">
        <div className="flex flex-col items-center mb-5">
          <Link to="/" className="text-xl dark:text-white font-bold flex flex-row items-center gap-2">
            <img src={logo2} alt="logo2" className="w-[50px] h-[50px]" />
            <p className="text-[]">Envilon</p>
          </Link>
        </div>

        <div>
          <SubText className="text-[#033043] dark:text-white text-sm mb-2">
            LET'S GET YOU STARTED
          </SubText>

          <SubTitle className="text-[#033043] dark:text-white text-2xl font-semibold">
            Create an Account
          </SubTitle>
        </div>

        <Formik
          initialValues={{ firstname: '', lastname: '', email: '', password: '', terms: false }}
          validationSchema={SignupSchema}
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
              <div>
                <label htmlFor="firstname" className="block mb-1 text-sm text-[#033043] dark:text-white">First Name</label>
                <Field
                  name="firstname"
                  type="text"
                  id="firstname"
                  autoComplete="off"
                  className="w-full px-4 py-2 border rounded-md bg-transparent dark:text-white dark:border-gray-700 focus:outline-none"
                  placeholder="John"
                />
                <ErrorMessage name="firstname" component="div" className="text-xs text-red-500 mt-1" />
              </div>

              <div>
                <label htmlFor="lastname" className="block mb-1 text-sm text-[#033043] dark:text-white">Last Name</label>
                <Field
                  name="lastname"
                  type="text"
                  id="lastname"
                  autoComplete="off"
                  className="w-full px-4 py-2 border rounded-md bg-transparent dark:text-white dark:border-gray-700 focus:outline-none"
                  placeholder="Doe"
                />
                <ErrorMessage name="lastname" component="div" className="text-xs text-red-500 mt-1" />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block mb-1 text-sm text-[#033043] dark:text-white">Your Email</label>
                <Field
                  name="email"
                  id="email"
                  type="email"
                  autoComplete="off"
                  className="w-full px-4 py-2 border  rounded-md bg-transparent dark:text-white dark:border-gray-700 focus:outline-none"
                  placeholder="John Doe@gmail.com"
                />
                <ErrorMessage name="email" component="div" className="text-xs text-red-500 mt-1" />
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="block mb-1 text-sm text-[#033043] dark:text-white">Password</label>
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

              {/* Terms */}
              <div className="flex items-center">
                <Field
                  type="checkbox"
                  name="terms"
                  id="terms"
                  className="mr-2 w-4 h-4 text-[#033043] focus:ring-[#033043] border-gray-300 rounded"
                />
                <label htmlFor="terms" className="text-sm text-[#033043] dark:text-white">
                  I agree to the <span className="underline cursor-pointer">Terms & Conditions</span>
                </label>
              </div>
              <ErrorMessage name="terms" component="div" className="text-xs text-red-500 mt-1" />

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-[#E27E36] hover:bg-[#775841] text-white py-2 rounded-md transition"
              >
                Sign Up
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
                  <img src={GoogleLogo} alt="GoogleLogo" className="w-full"/>
                </button>
                <button className="w-[20px]">
                  <img src={Facebook} alt="Facebook" className="w-full"/>
                </button>
                <button className="w-[20px]">
                  <img src={Apple} alt="Apple" className="w-full"/>
                </button>
              </div>
            </Form>
          )}
        </Formik>

        <div className="text-center text-sm text-[#033043] dark:text-white mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-[#7EC7CE] hover:underline">
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SignUpPage
