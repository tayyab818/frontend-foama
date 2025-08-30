import React from 'react';
import { Route, Routes } from 'react-router-dom';
import RegisterPage from './pages/register.page';
import Login from './pages/login';
import Home from './pages/home';
import Navbar from './component/Nav';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <>
      {/* Toast notifications */}
      <Toaster position="top-right" reverseOrder={false} />

      {/* Top navigation bar */}
      <Navbar />

      {/* Application routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;
