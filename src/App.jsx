import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CmsProvider } from './context/CmsContext.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import AdminLayout from './components/AdminLayout/AdminLayout.jsx';
import Dashboard from './admin/Dashboard.jsx';
import ManageSliders from './admin/ManageSliders.jsx';
import ManageContent from './admin/ManageContent.jsx';
import ManageCards from './admin/ManageCards.jsx';
import ManageEvents from './admin/ManageEvents.jsx';

function App() {
  return (
    <CmsProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="sliders" element={<ManageSliders />} />
            <Route path="content" element={<ManageContent />} />
            <Route path="cards" element={<ManageCards />} />
            <Route path="events" element={<ManageEvents />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CmsProvider>
  );
}

export default App;
