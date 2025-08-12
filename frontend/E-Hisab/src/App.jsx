
import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import LoginHeader from './components/loginHeader.jsx';
import Register from './components/register.jsx';
import Login from './components/login.jsx';
import ProtectedRoute from './components/protectedRoute.jsx';
import MainPage from './components/main.jsx';
import { Retrive } from './components/retrive.jsx';
import { Hisabs } from './components/hisabs.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <LoginHeader />,
    children: [
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "",
        element: <Register />
      }
    ]
  }, 
  {
    path: '/main',
    element: <ProtectedRoute />, 
    children: [
      {
        path: '',
        element: <MainPage />,
        children: [
          {
            path: 'retrive',
            element: <Retrive />
          },
          {
            path: 'hisabs',
            element: <Hisabs />
          }
        ]
      }
    ],
  }
]);

function App() {
  return (
    <div className="min-h-screen bg-gray-900">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
