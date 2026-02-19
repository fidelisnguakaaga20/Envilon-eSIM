import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logo2 } from '../assets';
import { SubText, SubTitle } from './ui/text';
import { FiEye, FiEyeOff } from 'react-icons/fi';

const CreatePasswordPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const PasswordSchema = Yup.object({
  password: Yup.string() 
    .min(8, 'Password must be at least 8 characters')   // at least 8 chars
    .matches(/[A-Z]/, 'Password must contain at least one uppercase letter') // 1 uppercase
    .matches(/[a-z]/, 'Password must contain at least one lowercase letter') // 1 lowercase
    .matches(/\d/, 'Password must contain at least one number') // 1 number
    .matches(/[@$!%*?&]/, 'Password must contain at least one special character (@$!%*?&)') // 1 special
    .required('Required'),

  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match') // must match password
    .required('Required'),
});

  return (
    <div className="flex items-center justify-center min-h-screen dark:bg-[#141B24] px-6">
      <div className="w-full max-w-md mx-auto bg-white dark:bg-[#2D3748] border border-[#F5EBE5] dark:border-[#B3A898] py-10 px-6 rounded-md space-y-6">
        <div className="flex flex-col items-center mb-5">
          <Link to="/" className="text-xl dark:text-white font-bold flex flex-row items-center gap-2">
            <img src={logo2} alt="logo2" className="w-[50px] h-[50px]" />
            <p className="">Envilon</p>
          </Link>
        </div>

        <div>
          <SubTitle className="text-[#033043] dark:text-white text-2xl font-semibold mb-2">
            Create New Password
          </SubTitle>

          <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm">
            Please enter your new password below.
          </SubText>
        </div>

        <Formik
          initialValues={{ password: '', confirmPassword: '' }}
          validationSchema={PasswordSchema}
          onSubmit={(values) => {
            console.log('New Password:', values);
            navigate('/success');
          }}
        >
          {() => (
            <Form className="space-y-4">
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
                    placeholder="••••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-gray-500 dark:text-gray-300"
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                <ErrorMessage name="password" component="div" className="text-xs text-red-500 mt-1" />
              </div>

              {/* Confirm Password */}
              <div>
                <label htmlFor="confirmPassword" className="block mb-1 text-sm text-[#033043] dark:text-white">
                  Confirm Password
                </label>
                <div className="relative">
                  <Field
                    name="confirmPassword"
                    id="confirmPassword"
                    type={showConfirm ? 'text' : 'password'}
                    className="w-full px-4 py-2 border rounded-md bg-transparent dark:text-white dark:border-gray-700 focus:outline-none pr-10"
                    placeholder="••••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-2.5 text-gray-500 dark:text-gray-300"
                  >
                    {showConfirm ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                <ErrorMessage name="confirmPassword" component="div" className="text-xs text-red-500 mt-1" />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-[#E27E36] hover:bg-[#775841] text-white py-2 rounded-md transition"
              >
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
