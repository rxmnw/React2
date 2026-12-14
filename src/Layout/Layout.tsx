
import React from 'react'
import { Link, Outlet } from 'react-router'

export const Layout = () => {
  return (
    <>
       <div className='flex justify-around items-center bg-slate-900 p-5 shadow-lg'>
         <Link className='text-green-400 font-bold hover:text-green-300  transition' to={'/'}>Zustand-Sync</Link>
         <Link className='text-green-400 font-bold hover:text-green-300 transition' to={'/zustand/async'}>Zustand-Async</Link>
         <Link className='text-blue-400 font-bold hover:text-blue-300 transition' to={'/jotai/sync'}>Jotai-Sync</Link>
         <Link className='text-blue-400 font-bold hover:text-blue-300 transition' to={'/jotai/async'}>Jotai-Async</Link>
         <Link className='text-purple-400 font-bold hover:text-purple-300 transition' to={'/redux/sync'}>Redux-Sync</Link>
         <Link className='text-purple-400 font-bold hover:text-purple-300 transition' to={'/redux/async'}>Redux-Async</Link>
       </div>

       <div className='min-h-screen bg-slate-950 p-5 text-white'>
          <Outlet/>
       </div>
    </>
  )
}
