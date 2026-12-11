 import React from 'react'
import Countrer from './components/Counter'
 import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Layout from './Layout/Layout';
import Home from './components/Home';
import Counter from './components/Counter';
import NotFound from './NotFound';

 const App = () => {
  const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    children : [
      {
        index : true, 
        element : <Home/>
      }, 
      {
        path : 'counter', 
        element : <Counter/>
      }, 
    ]
  },
  {
    path : '*',
    element : <NotFound/>
  }
]);
   return (
     <div>
        <RouterProvider router={router} />
</div>
   )
 }
 
 export default App