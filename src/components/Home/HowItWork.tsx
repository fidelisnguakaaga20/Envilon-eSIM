import React from 'react';
import Container from '../../layouts/Container';
import { SubText, SubTitle, Title } from '../ui/text';
import { useNavigate } from 'react-router-dom';
import { Connected, InstallEsim, Plan } from '../../assets';
import Download from '../icon/Download';
import Phone from '../icon/Phone';
import Wifi from '../icon/Wifi';

const HowItWork = () => {
  const navigate = useNavigate();

  const features = [
    {
      name: "Choose Your Plan",
      value: "01",
      description: "Select your destination and pick the perfect data plan for your needs.",
      imageSrc: Plan,
      icon: Download,
      buttonText: "Learn More",
      buttonAction: () => navigate('/destination'),
      lightBg: "#E4E4E7",
      darkBg: "#2D465380",
      reverse: false,
    },
    {
      name: "Install eSIM",
      value: "02",
      description: "Scan the QR code we send you to install your eSIM instantly.",
      imageSrc: InstallEsim,
      icon: Phone,
      buttonText: "Learn More",
      buttonAction: () => navigate('/destination'),
      lightBg: "#7EC7CE",
      darkBg: "#2D465380",
      reverse: true,
    },
    {
      name: "Stay Connected",
      value: "03",
      description: "Activate your plan and enjoy high-speed internet worldwide.",
      imageSrc: Connected,
      icon: Wifi,
      buttonText: "Learn More",
      buttonAction: () => navigate('/destination'),
      lightBg: "#7EC7CE",
      darkBg: "#2D465380",
      reverse: false,
    }
  ];

  return (
    <div className="py-14 md:py-22 bg-gradient-to-b from-[#E9E3D54D] to-[#ffffff] dark:from-[#2D3748] dark:to-[#141B24]">
      <Container className="px-4 py-0">
        <div className="flex flex-col items-center text-center gap-4 mb-10">
          <button className="py-2 px-8 bg-[#2D4653] text-[#7EC7CE] rounded-full">
            How It Works
          </button>

          <Title className="text-2xl md:text-4xl font-semibold text-[#033043] dark:text-white">
            Get connected in
            <span className="text-[#7EC7CE]"> 3 simple steps</span>
          </Title>

          <SubTitle className="text-base lg:text-lg text-[#033043B2] dark:text-[#E8E2D9]">
            No physical SIM cards, no roaming fees, no complicated setup process.
          </SubTitle>
        </div>

        <div className="flex flex-col gap-10 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row items-center gap-6 border rounded-md pt-0 pb-6 md:py-6 px-0 md:px-6  ${feature.reverse ? 'md:flex-row-reverse' : ''
                }`}
            >
              <div className="md:w-[400px] md:h-[300px] bg-[#E4E4E7] dark:bg-[#2D465380] rounded-t-md md:rounded-b-md overflow-hidden">
                <img
                  src={feature.imageSrc}
                  alt={feature.name}
                  className="w-full h-full object-cover"
                />
              </div>


              <div className="flex-1 flex flex-col gap-4 px-5">
                <div className="flex items-center gap-3">
                  <div
                    className="p-4 rounded-2xl"
                    style={{
                      backgroundColor: feature.lightBg,
                    }}
                  >
                    <feature.icon className="w-8 h-8 text-[#144E5A]" />
                  </div>

                  <span
                    className="text-3xl font-semibold px-4 py-1 rounded-xl text-[#E8E2D9] dark:text-white"
                  >
                    {feature.value}
                  </span>
                </div>

                <SubTitle className="text-xl font-semibold text-[#033043] dark:text-white">
                  {feature.name}
                </SubTitle>

                <SubText className="text-[#033043B2] dark:text-[#E8E2D9]">
                  {feature.description}
                </SubText>

                <button onClick={feature.buttonAction} className="w-[60%] lg:w-[40%] bg-[#E27E36] text-white text-sm uppercase tracking-wider py-3 px-4 lg:px-7 rounded-sm transition-all duration-300 transform hover:scale-105 hover:bg-[#c45e15]">
                  {feature.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default HowItWork;
