import { Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Signin from './signin.jsx';
import Signup from './signup.jsx';
import Home from './Home.jsx';
import Cart from './Cart.jsx';
import Checkout from './Checkout.jsx';

function App() {
  const [user, setUser] = useState(null);

  // Check if user is logged in
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Protected Route component
  const ProtectedRoute = ({ children }) => {
    return user ? children : <Navigate to="/signin" replace />;
  };

  return (
    <Routes>
      {/* Default route */}
      <Route 
        path="/" 
        element={user ? <Navigate to="/home" replace /> : <Navigate to="/signin" replace />} 
      />
      
      {/* Signin route */}
      <Route 
        path="/signin" 
        element={!user ? <Signin setUser={setUser} /> : <Navigate to="/home" replace />} 
      />
      
      {/* Signup route */}
      <Route 
        path="/signup" 
        element={!user ? <Signup /> : <Navigate to="/home" replace />} 
      />
      
      {/* Protected Home route */}
      <Route 
        path="/home" 
        element={
          <ProtectedRoute>
            <Home setUser={setUser} />
          </ProtectedRoute>
        } 
      />

      {/* Protected Cart route */}
      <Route 
        path="/cart" 
        element={
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        } 
      />

      {/* Protected Checkout route */}
      <Route 
        path="/checkout" 
        element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
}

export default App;