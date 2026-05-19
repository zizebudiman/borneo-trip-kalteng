import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import AdminLayout from './components/AdminLayout.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Destinations from './pages/Destinations.jsx';
import DestinationForm from './pages/DestinationForm.jsx';
import Categories from './pages/Categories.jsx';
import Regions from './pages/Regions.jsx';
import Events from './pages/Events.jsx';
import Bookings from './pages/Bookings.jsx';
import Reviews from './pages/Reviews.jsx';
import Messages from './pages/Messages.jsx';
import Settings from './pages/Settings.jsx';

function Protected({ children }) {
  return localStorage.getItem('admin_token') ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Protected><AdminLayout /></Protected>}>
        <Route index element={<Dashboard />} />
        <Route path="destinations" element={<Destinations />} />
        <Route path="destinations/new" element={<DestinationForm />} />
        <Route path="destinations/:id/edit" element={<DestinationForm />} />
        <Route path="categories" element={<Categories />} />
        <Route path="regions" element={<Regions />} />
        <Route path="events" element={<Events />} />
        <Route path="bookings" element={<Bookings />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="messages" element={<Messages />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
