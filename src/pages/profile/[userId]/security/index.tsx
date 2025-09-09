import React from 'react'
import { useParams } from 'react-router-dom';
import { SecurityPage } from '../../../../components/Profile/SecurityPage';

const Security = () => {
  const params = useParams<{ userId: string }>();
  const userId = params?.userId;
  return (
    <div>
      <SecurityPage />
    </div>
  )
}

export default Security