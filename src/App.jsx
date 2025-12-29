import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';

// COMPONENTS
import Navbar from './components/Navbar';

// PAGES
import Dashboard from './pages/Dashboard';
import WebsiteTeam from './pages/WebsiteTeam';
import BrandingTeam from './pages/BrandingTeam';
import SeoTeam from './pages/SeoTeam';
import CampaignTeam from './pages/CampaignTeam';
import TelecallerTeam from './pages/TelecallerTeam'; // New Import
import Efficiency from './pages/Efficiency';         // New Import
import TeamMembers from './pages/TeamMembers';
import ClientPage from './pages/ClientPage';
import Login from './pages/Login';
import EmployeeProfile from './pages/EmployeeProfile';

// --- 1. LAYOUT COMPONENT ---
// This controls the Navbar visibility so it doesn't show on the Login page
const Layout = ({ children }) => {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  return (
    <>
      {!isLoginPage && <Navbar />}
      <div className="main-content">
        {children}
      </div>
    </>
  );
};

// --- 2. PROTECTED ROUTE COMPONENT ---
// This prevents access to pages if the user is not logged in
const ProtectedRoute = ({ children }) => {
  // Simple check: looking for a "user" item in localStorage
  const user = localStorage.getItem("user"); 
  
  if (!user) {
    // If not logged in, force redirect to Login page
    return <Navigate to="/login" replace />;
  }
  
  // If logged in, allow access to the page
  return children;
};

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          
          {/* Public Route */}
          <Route path="/login" element={<Login />} />

          {/* --- PROTECTED DASHBOARD ROUTES --- */}
          <Route path="/" element={
            <ProtectedRoute><Dashboard /></ProtectedRoute>
          } />

          <Route path="/dashboard" element={
            <ProtectedRoute><Dashboard /></ProtectedRoute>
          } />

          {/* --- NEW EFFICIENCY PAGE --- */}
          <Route path="/efficiency" element={
            <ProtectedRoute><Efficiency /></ProtectedRoute>
          } />

          {/* --- TEAM PAGES --- */}
          <Route path="/branding-team" element={
            <ProtectedRoute><BrandingTeam /></ProtectedRoute>
          } />

          <Route path="/website-team" element={
            <ProtectedRoute><WebsiteTeam /></ProtectedRoute>
          } />

          <Route path="/seo-team" element={
            <ProtectedRoute><SeoTeam /></ProtectedRoute>
          } />

          <Route path="/campaign-team" element={
            <ProtectedRoute><CampaignTeam /></ProtectedRoute>
          } />

          <Route path="/telecaller-team" element={
            <ProtectedRoute><TelecallerTeam /></ProtectedRoute>
          } />

          {/* --- OTHER PAGES --- */}
          <Route path="/team-members" element={
            <ProtectedRoute><TeamMembers /></ProtectedRoute>
          } />

          <Route path="/client-page" element={
            <ProtectedRoute><ClientPage /></ProtectedRoute>
          } />
          
          <Route path="/employee-profile/:id" element={
            <ProtectedRoute><EmployeeProfile /></ProtectedRoute>
          } />

        </Routes>
      </Layout>
    </Router>
  );
}

export default App;