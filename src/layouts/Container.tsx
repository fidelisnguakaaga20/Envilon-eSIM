import React from 'react'
import { twMerge } from 'tailwind-merge';
interface Props {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

const Container = ({ children, className, id}: Props) => {
  const newClassName=twMerge('max-w-screen-xl mx-auto py-10 px-4', className)
  return (
    <div id={id} className={newClassName}>{children}</div>
  )
}

export default Container