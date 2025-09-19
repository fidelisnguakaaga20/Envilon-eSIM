import React from "react";
import { SubText, SubTitle, Title } from "../components/ui/text";
import Container from "./Container";
import Trend from "../components/icon/Trend";

interface HeroProps {
  title: string;
  subtitle?: string;
  describe?: string;
  icon?: React.ElementType;
}

const HeroPrivacy: React.FC<HeroProps> = ({
  title,
  subtitle,
  describe,
  icon: Icon = Trend, // default icon if none passed
}) => {
  return (
    <section
      className="text-white bg-gradient-to-r from-[#E9E3D5] to-[#ffffff] dark:from-[#2D3748] dark:to-[#141B24] py-14 md:py-22"
    >
      <Container className="px-4 lg:px-6 flex flex-col items-center justify-center text-center gap-3">
        <div className="bg-[#1654691A] dark:bg-[#1654691A]  border border-[#16546933] dark:border-[#16546933] py-1.5 px-3 rounded-full flex flex-row items-center gap-3">
          <Icon className="w-5 h-5 text-[#144E5A] dark:text-[#165469]" />
          {describe && <p className="text-sm text-[#144E5A] dark:text-[#165469]">{describe}</p>}
        </div>

        <Title className="text-2xl md:text-4xl font-semibold text-[#033043] dark:text-white">{title}</Title>

        <SubTitle className="text-[#033043B2] dark:text-[#E8E2D9] text-base lg:text-lg max-w-[600px]">{subtitle}</SubTitle>

        <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm lg:text-base font-light">
          Last updated:{" "}
          {new Date().toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        </SubText>
      </Container>
    </section>
  );
};

export default HeroPrivacy;
