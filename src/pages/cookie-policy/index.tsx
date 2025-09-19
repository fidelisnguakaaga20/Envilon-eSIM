import React from "react";
import HeroPrivacy from "../../layouts/HeroPrivacy";
import Cookie from "../../components/icon/Cookie";
import { SubText, SubTitle } from "../../components/ui/text";
import Container from "../../layouts/Container";
import Mail from "../../components/icon/Mail";
import Settings from "../../components/icon/Settings";
import { Button } from "../../components/ui/button";
import Support from "../../components/icon/Support";
import BarChart from "../../components/icon/BarChart";
import Global from "../../components/icon/Global";

interface SectionProps {
  icon: React.ElementType;
  title: string;
  content?: {
    subtitle: string;
    items: string[];
  }[];
  extra?: React.ReactNode;
}

const CookieSection: React.FC<SectionProps> = ({ icon: Icon, title, content, extra }) => (
  <div className="border border-[#BFD2D9] rounded-xl dark:bg-[#2D3748] dark:border-[#4A5568] bg-[#F9FAFB] py-5 px-3">
    <div className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <Icon className="w-6 h-6 text-[#144E5A] dark:text-[#7EC7CE]" />
        <SubTitle className="font-semibold text-[#033043] dark:text-white text-lg md:text-xl">
          {title}
        </SubTitle>
      </div>

      {/* Section Content */}
      {content && (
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
      )}

      {/* Extra Content */}
      {extra}
    </div>
  </div>
);

const CookiePolicy = () => {
  return (
    <div>
      <HeroPrivacy
        icon={Cookie}
        describe="Cookie Policy"
        title="Cookie Policy"
        subtitle="Learn about how we use cookies and similar technologies to improve your
        experience on our website."
      />

      <Container className="py-14 md:py-22 px-4 lg:px-6 max-w-[900px] mx-auto space-y-8">
        {/* What Are Cookies */}
        <CookieSection
          icon={Cookie}
          title="What Are Cookies?"
          extra={
            <div className="space-y-1">
              <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                Cookies are small text files stored on your device when you visit our website.
              </SubText>
              <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                We use both first-party cookies and third-party cookies to enhance your browsing experience.
              </SubText>
            </div>
          }
        />

        {/* Types of Cookies */}
        <div>
          <SubTitle className="font-semibold text-[#033043] dark:text-white text-xl md:text-2xl text-center">
            Types of Cookies We Use
          </SubTitle>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-3 gap-y-3.5 mt-7">
            {/* Essential Cookies */}
            <CookieSection
              icon={Support}
              title="Essential Cookies"
              extra={
                <div className="space-y-3">
                  <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                    Required for basic website functionality
                  </SubText>
                  <ul className="text-[#033043B2] dark:text-[#E8E2D9] list-disc pl-5 text-sm md:text-base">
                    <li>Authentication</li>
                    <li>Security</li>
                    <li>Load balancing</li>
                    <li>Form submissions</li>
                  </ul>
                  <div className="flex items-center justify-between mt-5">
                    <p className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                      Always active
                    </p>
                    <p className="text-[#144E5A] text-sm bg-[#16546933] rounded-full py-1 px-4">
                      Required
                    </p>
                  </div>
                </div>
              }
            />

            {/* Analytics Cookies */}
            <CookieSection
              icon={BarChart}
              title="Analytics Cookies"
              extra={
                <div className="space-y-3">
                  <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                    Help us understand how visitors use our website
                  </SubText>
                  <ul className="text-[#033043B2] dark:text-[#E8E2D9] list-disc pl-5 text-sm md:text-base">
                    <li>Google Analytics</li>
                    <li>Page views</li>
                    <li>User behavior</li>
                    <li>Performance metrics</li>
                  </ul>
                  <div className="flex items-center justify-between mt-5">
                    <p className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                      Can be disabled
                    </p>
                    <p className="text-[#EB9653] text-sm bg-[#EB965333] rounded-full py-1 px-4">
                      Optional
                    </p>
                  </div>
                </div>
              }
            />

            {/* Functional Cookies */}
            <CookieSection
              icon={Settings}
              title="Functional Cookies"
              extra={
                <div className="space-y-3">
                  <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                    Remember your preferences and settings
                  </SubText>
                  <ul className="text-[#033043B2] dark:text-[#E8E2D9] list-disc pl-5 text-sm md:text-base">
                    <li>Language preference</li>
                    <li>Theme selection</li>
                    <li>Region settings</li>
                    <li>Currency choice</li>
                  </ul>
                  <div className="flex items-center justify-between mt-5">
                    <p className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                      Can be disabled
                    </p>
                    <p className="text-[#EB9653] text-sm bg-[#EB965333] rounded-full py-1 px-4">
                      Optional
                    </p>
                  </div>
                </div>
              }
            />

            {/* Marketing Cookies */}
            <CookieSection
              icon={Global}
              title="Marketing Cookies"
              extra={
                <div className="space-y-3">
                  <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                    Used to deliver relevant advertisements
                  </SubText>
                  <ul className="text-[#033043B2] dark:text-[#E8E2D9] list-disc pl-5 text-sm md:text-base">
                    <li>Ad targeting</li>
                    <li>Campaign tracking</li>
                    <li>Social media integration</li>
                    <li>Re-marketing</li>
                  </ul>
                  <div className="flex items-center justify-between mt-5">
                    <p className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                      Can be disabled
                    </p>
                    <p className="text-[#EB9653] text-sm bg-[#EB965333] rounded-full py-1 px-4">
                      Optional
                    </p>
                  </div>
                </div>
              }
            />
          </div>
        </div>

        {/* Manage Preferences */}
        <CookieSection
          icon={Settings}
          title="Managing Your Cookie Preferences"
          extra={
            <div className="pb-3 grid grid-cols-1 md:grid-cols-2 gap-x-3 gap-y-3.5">
              <div className="space-y-2">
                <SubTitle className="font-medium text-[#033043] dark:text-white text-base">
                  Browser Settings
                </SubTitle>
                <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm">
                  You can control cookies through your browser settings. Most browsers allow you to:
                </SubText>
                <ul className="text-[#033043B2] dark:text-[#E8E2D9] list-disc pl-5 text-sm md:text-base">
                  <li>View and delete existing cookies</li>
                  <li>Block cookies from specific sites</li>
                  <li>Block third-party cookies</li>
                  <li>Clear cookies when you close the browser</li>
                </ul>
              </div>

              <div className="space-y-2">
                <SubTitle className="font-medium text-[#033043] dark:text-white text-base">
                  Our Cookie Preferences
                </SubTitle>
                <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm">
                  Use our cookie preference center to customize your experience:
                </SubText>
                <div className="flex items-center gap-2 mt-6">
                  <Button className="bg-[#EB9653] text-sm rounded-sm text-white hover:bg-transparent hover:border hover:border-[#E27E36] hover:text-[#EB9653] px-4 md:px-8">
                    Accept All Cookies
                  </Button>
                  <Button className="bg-transparent border-[#E27E36] text-[#EB9653] text-sm rounded-sm border hover:bg-[#E27E36] hover:text-white px-4 md:px-8">
                    Manage Cookie
                  </Button>
                </div>
              </div>
            </div>
          }
        />

        {/* Third-party Services */}
        <CookieSection
          icon={Cookie}
          title="Third-Party Services"
          extra={
            <div className="space-y-2.5">
              <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                We use several third-party services that may set their own cookies.
              </SubText>

              <div className="pb-3 grid grid-cols-1 md:grid-cols-2 gap-x-3 gap-y-3.5">
                <div className="space-y-2">
                  <SubTitle className="font-medium text-[#033043] dark:text-white text-base">
                    Analytics Services
                  </SubTitle>
                  <ul className="text-[#033043B2] dark:text-[#E8E2D9] list-disc pl-5 text-sm md:text-base">
                    <li>Google Analytics</li>
                    <li>Hot jar (user behavior)</li>
                    <li>Mixpanel (product analytics)</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <SubTitle className="font-medium text-[#033043] dark:text-white text-base">
                    Support & Communication
                  </SubTitle>
                  <ul className="text-[#033043B2] dark:text-[#E8E2D9] list-disc pl-5 text-sm md:text-base">
                    <li>Intercom (customer support)</li>
                    <li>Mailchimp (email marketing)</li>
                    <li>Zendesk (help desk)</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-2 bg-[#E8E2D94D] dark:bg-[#2D374850] py-5 px-3 rounded-xl">
                <SubTitle className="font-medium text-[#033043] dark:text-white text-sm md:text-base">
                  Note:{" "}
                  <span className="text-[#033043B2] dark:text-[#E8E2D9]">
                    Each third-party service has its own privacy policy and cookie practices.
                  </span>
                </SubTitle>
              </div>
            </div>
          }
        />

        {/* Questions */}
        <CookieSection
          icon={Mail}
          title="Questions About Cookies?"
          extra={
            <div className="space-y-2.5">
              <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                If you have any questions about our use of cookies or this Cookie Policy, please contact us:
              </SubText>

              <div className="pb-3 grid grid-cols-1 md:grid-cols-2 gap-x-3 gap-y-3.5">
                <div>
                  <SubTitle className="font-medium text-[#033043] dark:text-white text-base">
                    Privacy Team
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
                    Support Team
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

              <p className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base pt-5 border-t border-t-[#BFD2D9] dark:border-t-[#4A5568]">
                We will respond to your term-related requests within 30 days. For urgent security matters, please contact our support team immediately.
              </p>
            </div>
          }
        />
      </Container>
    </div>
  );
};

export default CookiePolicy;
