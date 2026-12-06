 import React from 'react'
 import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Layout from './Layout/Layout';
import Sync from './components/Sync';
import MockApi from './components/MockApi';



 const App = () => {
  const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    children : [
      {
        index :true,
        element : <Sync/>
      },
      {
path : 'mockapi',
element : <MockApi/>
      }
    ]
  },
]);


   return (
      <RouterProvider router={router} />
   )
 }
 
 export default App