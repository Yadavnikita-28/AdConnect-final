import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AdSpaces from './pages/AdSpaces';
import AdSpaceDetails from './pages/AdSpaceDetails'
import Dashboard from './pages/Dashboard'
import Listings from './pages/Listings'
import Bookings from './pages/Bookings'
import Earnings from './pages/Earnings'
import Profile from './pages/Profile'
import Settings from './pages/Settings'

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/list" element={<AdSpaces />} />
        <Route path="/list/:id" element={<AdSpaceDetails />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/listings" element={<Listings />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/earnings" element={<Earnings />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
