import React from 'react';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import mainRouter from './router/mainRouter.jsx';

const router = createBrowserRouter([mainRouter]);

function App() {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App