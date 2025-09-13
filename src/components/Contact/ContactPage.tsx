import React from 'react'
import Container from '../../layouts/Container'
import { SubText, SubTitle, Title } from '../ui/text'
import Location from '../icon/Location'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import * as Yup from 'yup';
import Time from '../icon/Time'
import Business from '../icon/Business'
import Mail from '../icon/Mail'
import Call from '../icon/Call'

// Initial values
const initialValues = {
  name: '',
  email: '',
  message: '',
};

// Validation schema
const validationSchema = Yup.object({
  name: Yup.string().required('Name is required'),
  email: Yup.string()
    .email('Invalid email format')
    .required('Email is required'),
  message: Yup.string().required('Message is required'),
});

// Contact details array for DRY code
const contactDetails = [
  {
    icon: Location,
    title: 'Visit Our Office',
    content: (
      <a
        href="https://www.google.com/maps/search/?api=1&query=218+Broad+Street,+Birmingham,+United+Kingdom,+B15+1FF"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:underline text-sm md:text-base text-[#033043B2] dark:text-[#E8E2D9]"
      >
        218 Broad street, Birmingham, United Kingdom, B15 1FF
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
        <a href="tel:+447917986406" className="hover:underline text-sm md:text-base text-[#033043B2] dark:text-[#E8E2D9]">
          +44 791-798-6406
        </a>
      </div>
    ),
  },
  {
    icon: Mail,
    title: 'Email',
    content: (
      <a
        href="mailto:info@envilonesim.com"
        className="hover:underline text-sm md:text-base text-[#033043B2] dark:text-[#E8E2D9]"
      >
        info@envilonesim.com
      </a>
    ),
  },
  {
    icon: Time,
    title: 'Business Hours',
    content: (
      <div className="space-y-1">
        <p className="text-sm md:text-base text-[#033043B2] dark:text-[#E8E2D9]">Mon–Fri: 9:00 AM – 6:00 PM PST</p>
        <p className="text-sm md:text-base text-[#033043B2] dark:text-[#E8E2D9]">Saturday: 10:00 AM – 4:00 PM PST</p>
        <p className="text-sm md:text-base text-[#033043B2] dark:text-[#E8E2D9]">Sunday: Closed</p>
        <p className="text-sm md:text-base text-[#033043B2] dark:text-[#E8E2D9]">Customer support available 24/7</p>
      </div>
    ),
  },
];

const ContactPage = () => {
  const handleSubmit = (values: typeof initialValues) => {
    console.log(values);
    // send values to your backend here
  };
  return (
    <div className="py-14 md:py-22 bg-gradient-to-b from-[#E9E3D5] to-[#ffffff] dark:from-[#2D3748] dark:to-[#141B24]">
      <Container className="px-4 lg:px-6">
        <div className="flex flex-col items-center text-center gap-4 mb-10">
          <Title className="text-2xl md:text-4xl font-semibold text-[#033043] dark:text-white">
            Visit Our Office
          </Title>

          <SubTitle className="text-base lg:text-lg text-[#033043B2] dark:text-[#E8E2D9] max-w-[1000px]">
            While we operate globally, you can find us at our headquarters
          </SubTitle>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-12 items-start">
          <div className="space-y-6">
            {contactDetails.map(({ icon: Icon, title, content }, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center gap-2">
                  <Icon className="w-6 h-6 text-[#144E5A] dark:text-[#7EC7CE]" />
                  <SubTitle className="text-lg md:text-xl font-semibold text-[#033043] dark:text-white">
                    {title}
                  </SubTitle>
                </div>
                {content}
              </div>
            ))}
          </div>

          <div className="bg-white dark:bg-[#2D465380] border border-[#144E5A] dark:border-[#BFD2D9] rounded-xl py-5 px-3">
            <div className="space-y-2 text-center mb-6">
              <SubTitle className="text-xl font-semibold text-[#033043] dark:text-white">
                Send us a Message
              </SubTitle>

              <SubText className="text-base text-[#033043B2] dark:text-[#E8E2D9] max-w-[1000px]">
                Use the form below and we'll respond within 24 hours
              </SubText>
            </div>

            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}>
              {() => (
                <Form className="space-y-7">
                  <div className="w-full space-y-2">
                    <label htmlFor="name" className="block mb-1 text-sm text-[#033043] dark:text-white">Name</label>

                    <Field
                      name="name"
                      id="name"
                      type="text"
                      autoComplete="off"
                      placeholder="Full Name"
                      className="w-full px-4 py-2 border rounded-md bg-transparent dark:text-white dark:border-gray-700 focus:outline-none" />

                    <ErrorMessage name="name" component="div" className="text-red-600 text-sm" />
                  </div>

                  <div className="w-full space-y-2">
                    <label htmlFor="email" className="block mb-1 text-sm text-[#033043] dark:text-white">Email</label>

                    <Field
                      name="email"
                      id="email"
                      type="email"
                      autoComplete="off"
                      placeholder="Yourmail@gmail.com"
                      className="w-full px-4 py-2 border  rounded-md bg-transparent dark:text-white dark:border-gray-700 focus:outline-none" />

                    <ErrorMessage name="email" component="div" className="text-red-600 text-sm" />
                  </div>

                  <div className="w-full space-y-2">
                    <label htmlFor="message" className="block mb-1 text-sm text-[#033043] dark:text-white">Message</label>

                    <Field
                      name="message"
                      id="message"
                      as="textarea"
                      placeholder="Tell us how we can help you"
                      rows={3}
                      className="w-full px-4 py-2 border  rounded-md bg-transparent dark:text-white dark:border-gray-700 focus:outline-none" />

                    <ErrorMessage name="message" component="div" className="text-red-600 text-sm" />
                  </div>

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
    </div>
  )
}

export default ContactPage