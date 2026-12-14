
import { createBrowserRouter, RouterProvider } from 'react-router'

import ZustandSync from './pages/zustand/Sync'
import ZustandAsync from './pages/zustand/Async'

import ReduxSync from './pages/redux/Sync'
import ReduxAsync from './pages/redux/Async'

import JotaiSync from './pages/jotai/Sync'
import JotaiAsync from './pages/jotai/Async'
import { Layout } from './Layout/Layout'
import NotFound from './NotFound'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout/>, 
    children : [
      {
        index : true,
        element: <ZustandSync />
      },
      {
        path: '/zustand/async',
        element: <ZustandAsync />
      },
      {
        path: '/redux/sync',
        element: <ReduxSync />
      },
      {
        path: '/redux/async',
        element: <ReduxAsync />
      },
      {
        path: '/jotai/sync',
        element: <JotaiSync />
      },
      {
        path: '/jotai/async',
        element: <JotaiAsync />
      }
    ], 
  },
  {
    path : "*",
    element : <NotFound/>
  }
])

export default function App() {
  return <RouterProvider router={router} />
}
