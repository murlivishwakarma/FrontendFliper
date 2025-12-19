import { useState } from 'react'
import './App.css'
import LandingPage from './pages/LandingPage'
import { Routes, Route } from "react-router-dom";
import AdminPanel from './pages/AdminPage';


function App() {
 

  return (
    <>
   
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/adminPanel" element={<AdminPanel />} />
      
      </Routes>
    </>
  );
}

export default App
