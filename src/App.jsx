import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider } from './context/AuthContext'
import TopBar from './components/TopBar'
import ProtectedRoute from './components/ProtectedRoute'
import './styles/globals.css'
import React, { createContext, useContext, useState } from 'react';

// Pages
import Landing from './pages/Landing'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import Home from './pages/Home'
import Profile from './pages/Profile'
import PostTrip from './pages/PostTrip'
import PostRequest from './pages/PostRequest'

import ConfirmOfferPage from './components/ConfirmOfferPage';
import ConfirmDeliveryPage from './components/ConfirmDeliveryPage';
import PaymentPage from './components/PaymentPage';
import RatingPage from './components/RatingPage';
import ConfirmDeliveryAndReviewPage from './pages/ConfirmDeliveryAndReviewPage';


// TopBar visibility context
const TopBarVisibilityContext = createContext({
  visible: true,
  setVisible: () => {},
});

export const useTopBarVisibility = () => useContext(TopBarVisibilityContext);

const AnimatedRoutes = () => {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/confirm-delivery/:requestId" element={<ConfirmDeliveryAndReviewPage />} />

        {/* Protected Routes */}
        <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/posttrip" element={<ProtectedRoute><PostTrip /></ProtectedRoute>} />
        <Route path="/postrequest" element={<ProtectedRoute><PostRequest /></ProtectedRoute>} />
        <Route path="/confirm-offer/:requestId" element={<ConfirmOfferPage />} />

        <Route path='/rate/:offerId' element={<RatingPage />} />
        

        {/* Catch-all route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  const [topBarVisible, setTopBarVisible] = useState(true);
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <TopBarVisibilityContext.Provider value={{ visible: topBarVisible, setVisible: setTopBarVisible }}>
            <div className="app">
              {topBarVisible && <TopBar />}
              <main className="main-content">
                <AnimatedRoutes />
              </main>
            </div>
          </TopBarVisibilityContext.Provider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}

export default App;