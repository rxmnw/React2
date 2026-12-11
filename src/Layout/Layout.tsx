import React from 'react'
import { Link, Outlet } from 'react-router'

const Layout = () => {
  return (
    <div className=''>
        <div className='flex justify-center gap-[20px] bg-[gray] p-[10px]'>
          <Link className='hover:underline font-medium' to={'/'}>Home</Link>
        <Link className='hover:underline font-medium' to={'/counter'}>Todo</Link>
       </div>
        <Outlet/>
    </div>
  )
}

export default Layout