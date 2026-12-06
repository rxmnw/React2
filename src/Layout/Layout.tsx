import React from 'react'
import { Link, Outlet } from 'react-router'

const Layout = () => {
  return (
    <>
    <div className='flex gap-10 justify-center p-2'>
     <Link className='hover:font-bold hover:underline' to={'/'}>MyAPI</Link>  
     <Link className='hover:font-bold hover:underline' to={'/mockapi'}>MockAPI</Link>  
 </div>   
 <Outlet/>
 </>
  )
}

export default Layout