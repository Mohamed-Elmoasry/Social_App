import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './Components/Layout/Layout';
import Home from './Components/Home/Home';
import Profile from './Components/Profile/Profile';
import Login from './Components/Login/Login';
import Register from './Components/Register/Register';
import Notfound from './Components/Notfound/Notfound';
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import PostDetails from './Components/PostDetails/PostDetails';
import  { Toaster } from 'react-hot-toast';
import UserContextProvider from './Context/UserContext';

let query = new QueryClient();


function App() {

  let router = createBrowserRouter([
    {
      path: "", element: <Layout />,
      children: [
        { index: true, element: <ProtectedRoute  ><Home /></ProtectedRoute  > },
        { path: "profile", element: <ProtectedRoute  ><Profile /></ProtectedRoute  > },
        { path: "postdetails/:id", element: <ProtectedRoute  ><PostDetails /></ProtectedRoute  > },
        { path: "login", element: <Login /> },
        { path: "register", element: <Register /> },
        { path: "*", element: <Notfound /> },
      ]
    }
  ])

  return (
    <>

          
          <UserContextProvider>
            <QueryClientProvider client={query}>
            <RouterProvider router={router}></RouterProvider>
            <Toaster/>
          </QueryClientProvider>
          </UserContextProvider>
          
       



    </>
  )
}

export default App
