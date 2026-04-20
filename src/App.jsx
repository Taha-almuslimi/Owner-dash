import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import OwnerLayout from './components/OwnerLayout';
import Overview from './pages/Overview';
import MyEquipment from './pages/MyEquipment';
import AddEquipment from './pages/AddEquipment';
import Requests from './pages/Requests';
import Rentals from './pages/Rentals';
import Delivery from './pages/Delivery';
import Insurance from './pages/Insurance';
import Earnings from './pages/Earnings';
import Contracts from './pages/Contracts';
import Notifications from './pages/Notifications';
import Reviews from './pages/Reviews';
import Profile from './pages/Profile';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<OwnerLayout />}>
          <Route index element={<Navigate to="/overview" replace />} />
          <Route path="overview" element={<Overview />} />
          <Route path="equipment" element={<MyEquipment />} />
          <Route path="equipment/add" element={<AddEquipment />} />
          <Route path="requests" element={<Requests />} />
          <Route path="rentals" element={<Rentals />} />
          <Route path="delivery" element={<Delivery />} />
          <Route path="insurance" element={<Insurance />} />
          <Route path="earnings" element={<Earnings />} />
          <Route path="contracts" element={<Contracts />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
