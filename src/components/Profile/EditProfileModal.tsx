import React from 'react'
import * as Yup from 'yup';
import { currencies, languages, timezones, type UserProfile } from '../../redux/userSlice';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onSave: (updatedProfile: UserProfile) => void;
}

const validationSchema = Yup.object({
  firstName: Yup.string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be less than 50 characters')
    .required('First name is required'),
  lastName: Yup.string()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be less than 50 characters')
    .required('Last name is required'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  phoneNumber: Yup.string()
    .matches(/^\+?[\d\s\-\(\)]+$/, 'Invalid phone number format')
    .min(10, 'Phone number must be at least 10 digits')
    .required('Phone number is required'),
  gender: Yup.string().required('Gender is required'),
  timezone: Yup.string().required('Timezone is required'),
  language: Yup.string().required('Language is required'),
  currency: Yup.string().required('Currency is required'),
});

const EditProfileModal = ({ isOpen, onClose, user, onSave }: EditProfileModalProps) => {
  const handleSubmit = (values: Omit<UserProfile, 'avatar'>) => {
    onSave({ ...values, avatar: user.avatar });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-full h-full max-h-[95vh] overflow-y-auto scrollbar-none sm:max-w-[425px] sm:h-auto sm:max-h-[90vh] lg:max-w-[600px] bg-white dark:bg-[#141B24]">
        <DialogHeader className="">
          <DialogTitle className="text-xl font-medium mb-1 text-[#033043] dark:text-white">Edit Profile</DialogTitle>

          <DialogDescription className="text-sm mb-2 text-[#033043B2] dark:text-[#E8E2D9]">
            Update your personal information and preferences
          </DialogDescription>
        </DialogHeader>

        <Formik
          initialValues={{
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            phoneNumber: user.phoneNumber,
            gender: user.gender,
            timezone: user.timezone,
            language: user.language,
            currency: user.currency,
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, setFieldValue, isSubmitting, errors, touched }) => (
            <Form className="space-y-6">
              {/* Name Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label htmlFor="firstName" className="text-[#033043] dark:text-white">First Name</label>
                  <Field
                    id="firstName"
                    name="firstName"
                    placeholder="Enter your first name"
                    className="w-full px-4 py-2 border rounded-md bg-transparent text-[#033043B2] dark:text-[#E8E2D9] dark:border-gray-700 focus:outline-none"
                  />
                  <ErrorMessage name="firstName" component="p" className="text-sm text-red-500" />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="lastName" className="text-[#033043] dark:text-white">Last Name</label>
                  <Field
                    id="lastName"
                    name="lastName"
                    placeholder="Enter your last name"
                    className="w-full px-4 py-2 border rounded-md bg-transparent text-[#033043B2] dark:text-[#E8E2D9] dark:border-gray-700 focus:outline-none"
                  />
                  <ErrorMessage name="lastName" component="p" className="text-sm text-red-500" />
                </div>
              </div>

              {/* Contact Fields */}
              <div className="space-y-4">
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-[#033043] dark:text-white">Email Address</label>
                  <Field
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="off"
                    placeholder="Enter your email address"
                    className="w-full px-4 py-2 border rounded-md bg-transparent text-[#033043B2] dark:text-[#E8E2D9] dark:border-gray-700 focus:outline-none"
                  />
                  <ErrorMessage name="email" component="p" className="text-sm text-red-500" />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="phoneNumber" className="text-[#033043] dark:text-white">Phone Number</label>
                  <Field
                    id="phoneNumber"
                    name="phoneNumber"
                    placeholder="Enter your phone number"
                    className="w-full px-4 py-2 border rounded-md bg-transparent text-[#033043B2] dark:text-[#E8E2D9] dark:border-gray-700 focus:outline-none"
                  />
                  <ErrorMessage name="phoneNumber" component="p" className="text-sm text-red-500" />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="gender" className="text-[#033043] dark:text-white">Gender</label>
                  
                  <Select
                    name="gender"
                    value={values.gender}
                    onValueChange={(value) => setFieldValue('gender', value)}
                  >
                    <SelectTrigger id="gender" className={errors.gender && touched.gender ? 'border-red-500' : 'w-full bg-transparent'}>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>

                    <SelectContent className="text-[#033043B2] dark:text-[#E8E2D9] dark:border-gray-700">
                      <SelectItem value="Male" className="bg-white dark:bg-[#141B24] dark:border-gray-700">
                        Male
                      </SelectItem>

                      <SelectItem value="Female" className="bg-white dark:bg-[#141B24] dark:border-gray-700">
                        Female
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <ErrorMessage name="gender" component="div" className="text-sm text-red-500" />
                </div>
              </div>

              {/* Preferences */}
              <div className="space-y-4">
                <div className="flex flex-col gap-2">
                  <label htmlFor="timezone" className="text-[#033043] dark:text-white">Timezone</label>

                  <Select
                    name="timezone"
                    value={values.timezone}
                    onValueChange={(value) => setFieldValue('timezone', value)}
                  >
                    <SelectTrigger id="timezone" className={errors.timezone && touched.timezone ? 'border-red-500' : 'w-full bg-transparent'}>
                      <SelectValue className="text-[#033043B2] dark:text-[#E8E2D9]" placeholder="Select your timezone" />
                    </SelectTrigger>
                    
                    <SelectContent className="text-[#033043B2] dark:text-[#E8E2D9] dark:border-gray-700">
                      {timezones.map((timezone) => (
                        <SelectItem key={timezone.value} value={timezone.value} className="text-[#033043B2] dark:text-[#E8E2D9]">
                          {timezone.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <ErrorMessage name="timezone" component="div" className="text-sm text-red-500" />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="language" className="text-[#033043] dark:text-white">Language</label>
                  <Select
                    name="language"
                    value={values.language}
                    onValueChange={(value) => setFieldValue('language', value)}
                  >
                    <SelectTrigger id="language" className={errors.language && touched.language ? 'border-red-500' : 'w-full bg-transparent'}>
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-[#141B24] dark:border-gray-700">
                      {languages.map((language) => (
                        <SelectItem key={language.value} value={language.value} className="text-[#033043B2] dark:text-[#E8E2D9]">
                          {language.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <ErrorMessage name="language" component="div" className="text-sm text-red-500" />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="currency" className="text-[#033043] dark:text-white">Currency</label>
                  <Select
                    name="currency"
                    value={values.currency}
                    onValueChange={(value) => setFieldValue('currency', value)}
                  >
                    <SelectTrigger id="currency" className={errors.currency && touched.currency ? 'border-red-500' : 'w-full bg-transparent'}>
                      <SelectValue placeholder="Select currency" />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-[#141B24] dark:border-gray-700">
                      {currencies.map((currency) => (
                        <SelectItem key={currency.value} value={currency.value} className="text-[#033043B2] dark:text-[#E8E2D9]">
                          {currency.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <ErrorMessage name="currency" component="div" className="text-sm text-red-500" />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  className="flex-1 order-2 sm:order-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 order-1 sm:order-2 text-white bg-[#EB9653] hover:bg-orange-500"
                >
                  {isSubmitting ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  )
}

export default EditProfileModal
