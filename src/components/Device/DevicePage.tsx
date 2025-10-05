import React from 'react'
import Container from '../../layouts/Container'
import { SubText, SubTitle } from '../ui/text'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import type { DeviceItem, DeviceType } from '../../hooks/devices'
import DeviceList from './DeviceList'

interface DevicePageProps {
  type: DeviceType
  setType: (t: DeviceType) => void
  TYPES: { value: DeviceType; label: string }[]
  filtered: DeviceItem[]
}

const DevicePage: React.FC<DevicePageProps> = ({ type, setType, TYPES = [], filtered}) => {
  return (
    <Container className="py-14 md:py-22 px-4 lg:px-6">
      <div>
        <SubTitle className="text-[#033043] dark:text-white text-lg md:text-2xl pb-2">
          Full List of eSIM-Compatible Devices
        </SubTitle>

        <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-base md:text-lg">
          Note: Some devices may require carrier-unlocked status and support may vary by region.
        </SubText>
      </div>

      <div className="flex items-center justify-center mt-5">
        <Tabs value={type} onValueChange={(v) => setType(v as DeviceType)} className="">
        <TabsList className="bg-[#F5EBE5] dark:bg-[#568B8F4D]">
          {TYPES.map((t) => (
            <TabsTrigger key={t.value} value={t.value}>{t.label}</TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      </div>

      <div className="mt-6">
            <Tabs value={type} onValueChange={(v) => setType(v as DeviceType)}>
              {TYPES.map((t) => (
                <TabsContent key={t.value} value={t.value} className="mt-0">
                  <DeviceList devices={filtered} type={t.value as DeviceType} />
                </TabsContent>
              ))}
            </Tabs>
          </div>
    </Container>
  )
}

export default DevicePage