import React from 'react'
import HeroPrivacy from '../../layouts/HeroPrivacy'
import Terms from '../../components/icon/Terms'
import { SubText, SubTitle } from '../../components/ui/text'
import Container from '../../layouts/Container'
import Support from '../../components/icon/Support'
import Digital from '../../components/icon/Digital'
import Warning from '../../components/icon/Warning'
import Global from '../../components/icon/Global'
import Mail from '../../components/icon/Mail'
import Document from '../../components/icon/Document'

interface SectionProps {
  icon: React.ElementType;
  iconColor?: string; // new prop for icon colour
  title: string;
  content: {
    subtitle: string;
    items: string[];
  }[];
  extra?: React.ReactNode;
  bgColor?: string;
  bgColorDark?: string;
}

const TermSection: React.FC<SectionProps> = ({
  icon: Icon,
  bgColor = "bg-transparent", // default
  bgColorDark = "dark:bg-[#2D3748]", // default dark
  iconColor = "text-[#144E5A] dark:text-[#7EC7CE]",
  title,
  content,
  extra,
}) => (
  <div className={`${bgColor} ${bgColorDark} border border-[#BFD2D9] rounded-xl dark:bg-[#2D3748] py-5 px-3`}>
    <div className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <Icon className={`w-6 h-6 ${iconColor}`} />
        <SubTitle className="font-semibold text-[#033043] dark:text-white text-lg md:text-xl">
          {title}
        </SubTitle>
      </div>

      {/* Section Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-3 gap-y-3.5">
        {content.map((block, idx) => (
          <div key={idx} className="space-y-2">
            <SubTitle className="font-medium text-[#033043] dark:text-white text-base md:text-lg">
              {block.subtitle}
            </SubTitle>
            <ul className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base list-disc pl-5">
              {block.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Optional Extra (like contact info) */}
      {extra}
    </div>
  </div>
);

const TermsOfService = () => {
  return (
    <div>
      <HeroPrivacy
        icon={Terms}
        describe="Terms & Conditions"
        title="Terms of Service"
        subtitle="Please read these terms carefully before using EnvilonTechX services. By using our services, you agree to these terms."
      />

      <Container className="py-14 md:py-22 px-4 lg:px-6 max-w-[900px] mx-auto space-y-8">
        <TermSection
          icon={Warning}
          bgColor="bg-[#F5EBE5]"
          bgColorDark="dark:bg-[#EB96531A]" 
          iconColor="text-red-500"
          title="Important Agreement"
          content={[]}
          extra={
            <div className="space-y-2.5">
              <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                By creating an account, purchasing services, or using our
                platform, you acknowledge that you have read, understood, and
                agree to be bound by these Terms of Service and our Privacy
                Policy.
              </SubText>
            </div>
          }
        />

        <TermSection
          icon={Document}
          title="Service Description"
          content={[
            {
              subtitle: "What We Provide",
              items: [
                "eSIM profiles for mobile data connectivity in 190+ countries",
                "Digital SIM card activation and management services",
                "Customer support for eSIM installation and usage",
                "Online platform for purchasing and managing eSIM plans",
              ],
            },
            {
              subtitle: "Service Availability",
              items: [
                "Services are subject to local network coverage and regulations",
                "Not all device models support eSIM technology",
                "Service quality may vary based on local network conditions",
                "Some destinations may have limited data speeds or coverage",
              ],
            },
          ]}
        />

        <TermSection
          icon={Digital}
          title="Payment and Billing"
          content={[
            {
              subtitle: "Payment Terms",
              items: [
                "All payments must be made in advance before service activation",
                "Prices are displayed in USD unless otherwise specified",
                "Payment processing is handled by secure third-party providers",
                "Additional taxes or fees may apply based on your location",
              ],
            },
            {
              subtitle: "Refund Policy",
              items: [
                "Refunds available within 10-15 days if eSIM cannot be activated",
                "No refunds for unused data after successful activation",
                "Refunds processed within 5-10 business days to original payment method",
                "Service credits may be offered for technical issues beyond our control",
              ],
            },
          ]}
        />

        <TermSection
          icon={Support}
          title="User Responsibilities"
          content={[
            {
              subtitle: "Account Security",
              items: [
                "Maintain confidentiality of your account credentials",
                "Notify us immediately of any unauthorized account access",
                "Use strong passwords and enable two-factor authentication",
                "You are responsible for all activities under your account",
              ],
            },
            {
              subtitle: "Acceptable Use",
              items: [
                "Use services only for lawful purposes and in compliance with local laws",
                "Do not share, resell, or redistribute eSIM profiles",
                "Respect network fair usage policies and data limits",
                "Do not attempt to circumvent security measures or access restrictions",
              ],
            },
          ]}
        />

        <TermSection
          icon={Warning}
          title="Service Limitations"
          content={[
            {
              subtitle: "Technical Limitations",
              items: [
                "Service depends on third-party network infrastructure",
                "Data speeds and coverage vary by location and network conditions",
                "Some services (calls, SMS) may not be available with data-only plans",
                "Emergency services access may be limited or unavailable",
              ],
            },
            {
              subtitle: "Geographic Restrictions",
              items: [
                "Services may be restricted in certain countries due to regulations",
                "Roaming agreements may change without notice",
                "Some destinations may have temporary service interruptions",
                "Government restrictions may affect service availability",
              ],
            },
          ]}
        />

        <TermSection
          icon={Support}
          title="Liability and Disclaimers"
          content={[]}
          extra={
            <div className="space-y-2.5">
              <div className="pb-5 border-b border-b-[#BFD2D9] space-y-1">
                <SubTitle className="font-medium text-[#033043] dark:text-white text-lg md:text-xl">
                  Service Disclaimer
                </SubTitle>

                <p className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                  EnvilonTechX provides eSIM services "as is" without warranties of any kind. We do not guarantee uninterrupted service, specific
                  data speeds, or coverage in all areas. Service quality depends on third-party network providers and local conditions beyond our
                  control.
                </p>
              </div>

              <div className="pb-5 border-b border-b-[#BFD2D9] space-y-1">
                <SubTitle className="font-medium text-[#033043] dark:text-white text-lg md:text-xl">
                  Limitation of Liability
                </SubTitle>

                <p className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                  Our liability is limited to the amount you paid for the specific service. We are not liable for indirect, incidental, or consequential
                  damages, including but not limited to lost profits, data loss, or business interruption.
                </p>
              </div>

              <div className="space-y-1">
                <SubTitle className="font-medium text-[#033043] dark:text-white text-lg md:text-xl">
                  Force Majeure
                </SubTitle>

                <p className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                  We are not liable for any delay or failure in performance resulting from events beyond our reasonable control. Such events include, but are not limited to, natural disasters, acts of government, pandemics, labor disputes, network or power outages, or any other circumstances that constitute force majeure.
                </p>
              </div>
            </div>
          }
        />


        <TermSection
          icon={Global}
          title="Governing Law and Disputes"
          content={[]}
          extra={
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-3 gap-y-3.5">
              <div className="space-y-2">
                <SubTitle className="font-medium text-[#033043] dark:text-white text-lg md:text-xl">
                  Governing Law
                </SubTitle>

                <p className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                  These terms are governed by the laws of Delaware, United States, without regard to conflict of law principles.
                </p>
              </div>

              <div className="space-y-2">
                <SubTitle className="font-medium text-[#033043] dark:text-white text-lg md:text-xl">
                  Dispute Resolution
                </SubTitle>

                <p className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                  Disputes will be resolved through binding arbitration in
                  accordance with the rules of the American Arbitration
                  Association.
                </p>
              </div>
            </div>
          }
        />

        <TermSection
          icon={Terms}
          title="Changes to Terms"
          content={[]}
          extra={
            <div className="space-y-2">
              <p className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                We may update these Terms of Service from time to time. We will notify you of significant changes by email or through our platform. Continued use of our services after changes constitutes acceptance of the new terms.
              </p>

              <div className="space-y-1.5 bg-[#E8E2D94D] p-3 rounded-xl">
                <SubTitle className="font-medium text-[#033043] dark:text-white text-base md:text-lg">
                  Version History:
                </SubTitle>

                <p className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                   You can view previous versions of our terms by contacting our support team.
                </p>
              </div>
            </div>
          }
        />

        <TermSection
          icon={Mail}
          title="Contact Us About Privacy"
          content={[]}
          extra={
            <div className="space-y-2.5">
              <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                If you have questions about these Terms of Service, please contact us:
              </SubText>

              <div className="pb-3 grid grid-cols-1 md:grid-cols-2 gap-x-3 gap-y-3.5">
                <div>
                  <SubTitle className="font-medium text-[#033043] dark:text-white text-base">
                    Legal Department
                  </SubTitle>
                  <a
                    href="mailto:legal@envilon.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#033043B2] dark:text-[#E8E2D9] text-sm"
                  >
                    legal@envilontech.com
                  </a>
                </div>

                <div>
                  <SubTitle className="font-medium text-[#033043] dark:text-white text-base">
                    Customer Support
                  </SubTitle>
                  <a
                    href="mailto:Support@envilon.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base"
                  >
                    Support@envilontech.com
                  </a>
                </div>

                <div>
                  <SubTitle className="font-medium text-[#033043] dark:text-white text-base">
                    Mailing Address
                  </SubTitle>
                  <a
                    href="mailto:Support@envilon.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base"
                  >
                    Support@envilontech.com
                  </a>
                </div>
              </div>

              <p className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base pt-5 border-t border-t-[#BFD2D9]">
                We will respond to your term-related requests within 30 days. For urgent security matters, please contact our support team immediately.
              </p>
            </div>
          }
        />
      </Container>
    </div>
  )
}

export default TermsOfService