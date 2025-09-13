import React from 'react'
import Hero from '../../layouts/Hero';
import HeroBg from '../../assets/HeroBg.jpg'
import Support from '../../components/Contact/Support';
import ContactPage from '../../components/Contact/ContactPage';

const Contact = () => {
  return (
    <div>
      <Hero
        backgroundImage={HeroBg}
        title="Get in Touch"
        subtitle="Need help or want to partner with us? We're here to help an`d respond to all inquiries within 24 hours."
      />

      <Support />
      <ContactPage />
    </div>
  )
}

export default Contact;
