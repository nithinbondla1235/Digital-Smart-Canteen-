// src/App.jsx
import { useState, useEffect } from 'react';
import Header from './components/Header';
import Menu from './components/Menu';
import CartSidebar from './components/CartSidebar';
import CheckoutModal from './components/CheckoutModal';
import SuccessModal from './components/SuccessModal';
import { CartProvider } from './context/CartContext';
import { DBProvider } from './context/DBContext';
import './App.css'; // All original CSS ported here

function App() {
  const [showCheckout, setShowCheckout] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [tokenNumber, setTokenNumber] = useState(null);
  const [orderDetails, setOrderDetails] = useState(null);

  const handlePaymentSuccess = (token, details) => {
    setTokenNumber(token);
    setOrderDetails(details);
    setShowCheckout(false);
    setShowSuccess(true);
  };

  const handleNewOrder = () => {
    setShowSuccess(false);
    setTokenNumber(null);
    setOrderDetails(null);
  };

  return (
    <DBProvider>
      <CartProvider>
        <div className="min-h-screen bg-[#F8F7F5]">
          <Header onCartClick={() => {}} />

          <main className="main-layout max-w-[1200px] mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
            <Menu />
            <CartSidebar onProceedToPay={() => setShowCheckout(true)} />
          </main>

          {showCheckout && (
            <CheckoutModal 
              onClose={() => setShowCheckout(false)} 
              onSuccess={handlePaymentSuccess} 
            />
          )}

          {showSuccess && tokenNumber && (
            <SuccessModal 
              token={tokenNumber} 
              order={orderDetails} 
              onClose={handleNewOrder} 
            />
          )}
        </div>
      </CartProvider>
    </DBProvider>
  );
}

export default App;