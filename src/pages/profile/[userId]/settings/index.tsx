import React from 'react'
import { useParams } from 'react-router-dom';
import SettingPage from '../../../../components/Profile/SettingPage';

const Setting = () => {
  const params = useParams<{ userId: string }>();
  const userId = params?.userId;
  
  return (
    <div>
      <SettingPage />
    </div>
  )
}

export default Setting
