import React from 'react'
import Container from '../../layouts/Container'
import { SubText, SubTitle } from '../ui/text'
import Phone from '../icon/Phone'
import { Partnership } from '../../assets';
import { useNavigate } from 'react-router-dom';
import { DEVICES, type DeviceItem } from '../../hooks/devices';
import Done from '../icon/Done';

const Device = () => {
  const navigate = useNavigate();

  const rawDevices = [
    DEVICES.find((d) => d.brand === "Xiaomi"),
    DEVICES.find((d) => d.brand === "Huawei"),
    DEVICES.find((d) => d.brand === "Oppo")
  ].filter(Boolean); 

  const deviceData: DeviceItem[] = rawDevices.filter(
  (d): d is DeviceItem => Boolean(d)
);

  return (
    <Container className="py-14 md:pb-22 px-4">
      <div className="flex flex-col lg:flex-row gap-8 max-w-5xl mx-auto">
        <div className="w-full lg:w-2/4 flex flex-col items-start gap-3">
          <div className="p-3 bg-[#9CC5CA33] dark:bg-[#2D465380] rounded-full">
            <Phone className="w-6 h-6 text-[#144E5A] dark:text-[#E8E2D9]" />
          </div>

          <SubTitle className="text-2xl font-semibold text-[#033043] dark:text-white">
            Is your phone compatible
          </SubTitle>

          <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-lg max-w-2xl">
            Most modern smartphones support eSIM including iPhone, Pixel, and Galaxy models from recent years.
          </SubText>

          <div className="space-y-2 pb-3">
            {deviceData.map((device) => (
              <div key={device.id} className="flex items-center gap-2">
                <Done className="w-5 h-5 text-[#033043] dark:text-white" />
                <SubText className="text-[#033043B2] dark:text-[#E8E2D9]">
                  {device.family} {device.model}
                  <span className="pl-1">and newer</span>
                </SubText>
              </div>
            ))}
          </div>

          <button onClick={() => navigate("/device-compatibility")}
            className="bg-[#E27E36] text-white text-sm tracking-wider py-3 px-7 rounded-sm transition-all duration-300 transform hover:scale-105 hover:bg-[#c45e15]">
            Check My Device
          </button>
        </div>

        <div className="w-full lg:w-2/4">
          <img
            src={Partnership}
            alt="Partnership"
            className="w-full h-full object-cover"
          />

          <div className="flex items-center gap-3 mt-3">
            {deviceData.map((device) => (
              <div key={device.id} className="border border-[#144E5A] rounded-lg dark:border-[#BFD2D9] py-1 px-2">
                <SubText className="text-[#033043B2] dark:text-[#E8E2D9] font-bold">
                   {device.model}
                  <span className="pl-1">and newer</span>
                </SubText>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Container>
  )
}

export default Device