import React from "react";
import HeroPrivacy from "../../layouts/HeroPrivacy";
import Support from "../../components/icon/Support";
import Container from "../../layouts/Container";
import { Eye, Lock } from "lucide-react";
import { SubText, SubTitle } from "../../components/ui/text";
import Profile from "../../components/icon/Profile";
import Global from "../../components/icon/Global";
import Mail from "../../components/icon/Mail";

// 🔹 Reusable Section Component
interface SectionProps {
  icon: React.ElementType;
  title: string;
  content: {
    subtitle: string;
    items: string[];
  }[];
  extra?: React.ReactNode; // optional extra content (like contact block)
}

const PolicySection: React.FC<SectionProps> = ({ icon: Icon, title, content, extra }) => (
  <div className="border border-[#BFD2D9] rounded-xl dark:bg-[#2D3748] py-5 px-3">
    <div className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <Icon className="w-6 h-6 text-[#144E5A] dark:text-[#7EC7CE]" />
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

const PrivacyPolicy = () => {
  return (
    <div>
      {/* Hero Section */}
      <HeroPrivacy
        icon={Support}
        describe="Privacy Policy"
        title="Your Privacy Matters to Us"
        subtitle="We're committed to protecting your personal information and being transparent about how we collect, use, and share your data."
      />

      <Container className="py-14 md:py-22 px-4 lg:px-6 max-w-[900px] mx-auto space-y-8">
        <PolicySection
          icon={Eye}
          title="Privacy at a Glance"
          content={[
            {
              subtitle: "What We Collect",
              items: [
                "Contact and account information",
                "Device and usage data for service provision",
                "Payment information (securely processed)",
              ],
            },
            {
              subtitle: "How We Protect You",
              items: [
                "End-to-end encryption",
                "No selling of personal data",
                "Secure data centers and regular audits",
              ],
            },
          ]}
        />

        <PolicySection
          icon={Profile}
          title="Information We Collect"
          content={[
            {
              subtitle: "Personal Information",
              items: [
                "Name and contact information (email address, phone number)",
                "Payment information (processed securely through third-party providers)",
                "Account credentials and preferences",
                "Customer support communications",
              ],
            },
            {
              subtitle: "Device and Usage Information",
              items: [
                "Device identifiers (IMEI, device model, operating system)",
                "eSIM activation and usage data",
                "Network connection logs and performance metrics",
                "Location data (when necessary for service provision)",
              ],
            },
            {
              subtitle: "Automatically Collected Information",
              items: [
                "IP address and browser information",
                "Website usage analytics and cookies",
                "Service performance and error logs",
                "Marketing campaign effectiveness data",
              ],
            },
          ]}
        />

        <PolicySection
          icon={Profile}
          title="How We Use Your Information"
          content={[
            {
              subtitle: "Service Provision",
              items: [
                "Activate and manage your eSIM services",
                "Process payments and billing",
                "Provide customer support and technical assistance",
                "Monitor service quality and network performance",
              ],
            },
            {
              subtitle: "Communication",
              items: [
                "Send service-related notifications and updates",
                "Respond to your inquiries and support requests",
                "Share important account and security information",
                "Provide marketing communications (with your consent)",
              ],
            },
            {
              subtitle: "Improvement and Analytics",
              items: [
                "Analyze usage patterns to improve our services",
                "Develop new features and destinations",
                "Conduct research and analytics",
                "Ensure security and prevent fraud",
              ],
            },
          ]}
        />

        <PolicySection
          icon={Global}
          title="Information Sharing"
          content={[
            {
              subtitle: "We Share Information With:",
              items: [
                "Mobile network operators (to provide eSIM services)",
                "Payment processors (to handle transactions securely)",
                "Cloud service providers (for data storage and processing)",
                "Analytics providers (to improve our services)",
              ],
            },
            {
              subtitle: "We Do NOT:",
              items: [
                "Sell your personal information to third parties",
                "Share your data for advertising purposes without consent",
                "Provide access to your communications content",
                "Share location data except as required for service provision",
              ],
            },
          ]}
        />

        <PolicySection
          icon={Lock}
          title="Data Security"
          content={[
            {
              subtitle: "Security Measures",
              items: [
                "End-to-end encryption for sensitive data transmission",
                "Secure data centers with 24/7 monitoring",
                "Regular security audits and penetration testing",
                "Employee access controls and training",
              ],
            },
            {
              subtitle: "Data Retention",
              items: [
                "Account information: Retained while your account is active",
                "Usage logs: Retained for 12 months for service improvement",
                "Payment information: Retained as required by law",
                "Marketing data: Retained until you opt out",
              ],
            },
          ]}
        />

        <PolicySection
          icon={Profile}
          title="Your Rights and Choices"
          content={[
            {
              subtitle: "Data Rights",
              items: [
                "Access: Request a copy of your personal data",
                "Correction: Update or correct your information",
                "Deletion: Request deletion of your data",
                "Portability: Export your data in a standard format",
              ],
            },
            {
              subtitle: "Communication Preferences",
              items: [
                "Opt out of marketing communications",
                "Manage cookie preferences",
                "Control location data sharing",
                "Update notification settings",
              ],
            },
          ]}
        />

        <PolicySection
          icon={Mail}
          title="Contact Us About Privacy"
          content={[]}
          extra={
            <div className="space-y-2.5">
              <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                If you have questions about this Privacy Policy or want to exercise your rights, please contact us:
              </SubText>

              <div className="space-y-1.5 pb-3">
                <div>
                  <SubTitle className="font-medium text-[#033043] dark:text-white text-base">
                    Privacy Officer
                  </SubTitle>
                  <a
                    href="mailto:privacy@envilon.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#033043B2] dark:text-[#E8E2D9] text-sm"
                  >
                    privacy@envilontech.com
                  </a>
                </div>

                <div>
                  <SubTitle className="font-medium text-[#033043] dark:text-white text-base">
                    Data Protection
                  </SubTitle>
                  <a
                    href="mailto:dpo@envilon.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base"
                  >
                    dpo@envilontech.com
                  </a>
                </div>
              </div>

              <p className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base pt-5 border-t border-t-[#BFD2D9]">
                We will respond to your privacy-related requests within 30 days. For urgent security matters, please contact our support team immediately.
              </p>
            </div>
          }
        />
      </Container>
    </div>
  );
};

export default PrivacyPolicy;
