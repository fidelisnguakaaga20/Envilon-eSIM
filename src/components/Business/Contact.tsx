import React from 'react'
import Container from '../../layouts/Container'
import { SubText, SubTitle } from '../ui/text'
import Mail from '../icon/Mail'
import Call from '../icon/Call'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import * as Yup from 'yup';

// Initial values
const initialValues = {
  name: '',
  email: '',
  phone: '',
  company: '',
  teamSize: '',
  planDuration: '',
  message: '',
};

// Validation schema
const validationSchema = Yup.object({
  name: Yup.string().required('Name is required'),
  email: Yup.string()
    .email('Invalid email format')
    .required('Email is required'),
  phone: Yup.string()
    .matches(/^[0-9+\-\s()]*$/, 'Invalid phone number')
    .required('Phone number is required'),
  company: Yup.string().required('Company name is required'),
  teamSize: Yup.number()
    .typeError('Team number must be a number')
    .positive('Must be greater than 0')
    .integer('Must be a whole number')
    .required('Team number is required'),
  planDuration: Yup.string().required('Please select a plan duration'),
  message: Yup.string().required('Message is required'),
});

// Contact details array for DRY code
const contactDetails = [
  {
    icon: Mail,
    title: 'Email',
    content: (
      <a
        href="mailto:business@envilonesim.com"
        className="hover:underline text-sm md:text-base text-[#033043B2] dark:text-[#E8E2D9]"
      >
        business@envilonesim.com
      </a>
    ),
  },
  {
    icon: Call,
    title: 'Phone Number',
    content: (
      <div className="flex flex-col space-y-1.5">
        <a href="tel:+447917986406" className="hover:underline text-sm md:text-base text-[#033043B2] dark:text-[#E8E2D9]">
          +44 791-798-6406
        </a>
      </div>
    ),
  },

];

const Contact = () => {
  const handleSubmit = (values: typeof initialValues) => {
    console.log(values);
    alert('Form submitted successfully!');
  };

  return (
    <Container id="contact" className="pt-14 md:pt-22 pb-14 px-4 lg:px-6">
      <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-12 items-start">
        <div className="space-y-6">
          <div className="flex flex-col items-start gap-2">
            <SubTitle className="text-xl md:text-2xl font-semibold text-[#033043] dark:text-white">
              Let’s build the future of connectivity Together.
            </SubTitle>

            <SubText className="text-base lg:text-lg font-normal text-[#033043B2] dark:text-[#E8E2D9]">
              Get in touch with our team to discuss partnership opportunities, integration options, or any questions about our eSIM solutions.
            </SubText>
          </div>

          <div className="space-y-6">
            {contactDetails.map(({ icon: Icon, title, content }, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="bg-[#16546933] dark:bg-[#2D465380] rounded-lg p-4">
                    <Icon className="w-6 h-6 text-[#144E5A] dark:text-[#7EC7CE]" />
                  </div>

                  <div>
                    <SubTitle className="text-base md:text-lg font-semibold text-[#033043] dark:text-white">
                      {title}
                    </SubTitle>

                    <SubText className="text-sm md:text-base font-semibold text-[#033043B2] dark:text-[#E8E2D9]">
                      {content}
                    </SubText>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-[#2D3748] border border-[#144E5A] dark:border-[#7EC7CE] rounded-xl py-5 px-3">
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {() => (
              <Form className="space-y-3">
                {/* Name */}
                <div className="w-full space-y-2">
                  <label htmlFor="name" className="block mb-1 text-sm text-[#033043] dark:text-white">Name</label>

                  <Field
                    name="name"
                    id="name"
                    type="text"
                    placeholder="Full Name"
                    autoComplete="off"
                    className="w-full px-4 py-2 border rounded-md bg-transparent dark:text-white border-[#BFD2D9] focus:outline-none"
                  />
                  <ErrorMessage name="name" component="div" className="text-red-600 text-sm" />
                </div>

                {/* Email */}
                <div className="w-full space-y-2">
                  <label htmlFor="email" className="block mb-1 text-sm text-[#033043] dark:text-white">Email</label>
                  <Field
                    name="email"
                    id="email"
                    type="email"
                    placeholder="Yourmail@gmail.com"
                    autoComplete="off"
                    className="w-full px-4 py-2 border rounded-md bg-transparent dark:text-white dark:border-[#BFD2D9] focus:outline-none"
                  />
                  <ErrorMessage name="email" component="div" className="text-red-600 text-sm" />
                </div>

                {/* Phone Number */}
                <div className="w-full space-y-2">
                  <label htmlFor="phone" className="block mb-1 text-sm text-[#033043] dark:text-white">Phone Number</label>
                  <Field
                    name="phone"
                    id="phone"
                    type="tel"
                    placeholder="+234 801 000 5078"
                    autoComplete="off"
                    className="w-full px-4 py-2 border rounded-md bg-transparent dark:text-white dark:border-[#BFD2D9] focus:outline-none"
                  />
                  <ErrorMessage name="phone" component="div" className="text-red-600 text-sm" />
                </div>

                {/* Company Name */}
                <div className="w-full space-y-2">
                  <label htmlFor="company" className="block mb-1 text-sm text-[#033043] dark:text-white">Company Name</label>
                  <Field
                    name="company"
                    id="company"
                    type="text"
                    placeholder="Company Name"
                    autoComplete="off"
                    className="w-full px-4 py-2 border rounded-md bg-transparent dark:text-white dark:border-[#BFD2D9] focus:outline-none"
                  />
                  <ErrorMessage name="company" component="div" className="text-red-600 text-sm" />
                </div>

                {/* Team Size */}
                <div className="w-full space-y-2">
                  <label htmlFor="teamSize" className="block mb-1 text-sm text-[#033043] dark:text-white">Team Number</label>
                  <Field
                    name="teamSize"
                    id="teamSize"
                    type="number"
                    placeholder="e.g., 25"
                    className="w-full px-4 py-2 border rounded-md bg-transparent dark:text-white dark:border-[#BFD2D9] focus:outline-none"
                  />
                  <ErrorMessage name="teamSize" component="div" className="text-red-600 text-sm" />
                </div>

                {/* Preferred Plan Duration */}
                <div className="w-full space-y-2">
                  <label htmlFor="planDuration" className="block mb-1 text-sm text-[#033043] dark:text-white">Preferred Plan Duration</label>
                  <Field
                    as="select"
                    name="planDuration"
                    id="planDuration"
                    className="w-full px-4 py-2 border rounded-md bg-transparent dark:text-white dark:border-[#BFD2D9] focus:outline-none"
                  >
                    <option value="">Select Duration</option>
                    <option value="1-month">1 Month</option>
                    <option value="3-months">3 Months</option>
                    <option value="6-months">6 Months</option>
                    <option value="1-year">1 Year</option>
                  </Field>
                  <ErrorMessage name="planDuration" component="div" className="text-red-600 text-sm" />
                </div>

                {/* Message */}
                <div className="w-full space-y-2">
                  <label htmlFor="message" className="block mb-1 text-sm text-[#033043] dark:text-white">Message</label>
                  <Field
                    name="message"
                    id="message"
                    as="textarea"
                    rows={3}
                    placeholder="Tell us how we can help you"
                    className="w-full px-4 py-2 border rounded-md bg-transparent dark:text-white dark:border-[#BFD2D9] focus:outline-none"
                  />
                  <ErrorMessage name="message" component="div" className="text-red-600 text-sm" />
                </div>

                {/* Submit Button */}
                <div>
                  <button
                    type="submit"
                    className="w-full bg-[#E27E36] hover:bg-[#775841] text-white py-2 rounded-md transition"
                  >
                    Submit
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </Container>
  )
}

export default Contact