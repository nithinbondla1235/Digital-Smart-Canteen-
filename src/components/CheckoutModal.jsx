// src/components/CheckoutModal.jsx
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useDB } from '../context/DBContext';

export default function CheckoutModal({ onClose, onSuccess }) {
  const { cart, getGrandTotal, clearCart } = useCart();
  const { addOrder } = useDB();
  const [formData, setFormData] = useState({
    name: '',
    id: '',
    phone: '',
    payMethod: 'upi',
    upiId: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.id) return alert("Name and ID are required");

    setIsProcessing(true);

    setTimeout(() => {
      const order = {
        customerName: formData.name,
        customerId: formData.id,
        items: cart,
        grandTotal: getGrandTotal(),
        payMethod: formData.payMethod
      };

      const savedOrder = addOrder(order);
      clearCart();
      setIsProcessing(false);
      onSuccess(savedOrder.token, savedOrder);
    }, 1800);
  };

  return (
    <div className="modal-overlay fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4">
      <div className="modal bg-white rounded-3xl p-8 max-w-md w-full max-h-[90vh] overflow-auto">
        <button onClick={onClose} className="absolute top-6 right-6 text-2xl text-gray-400 hover:text-black">✕</button>
        
        <h2 className="text-2xl font-bold mb-8">Complete Payment</h2>

        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Your Name *</label>
              <input 
                type="text" 
                required
                className="w-full border-2 border-gray-200 rounded-2xl px-5 py-3 focus:border-[#E65C00]"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Employee / Student ID *</label>
              <input 
                type="text" 
                required
                className="w-full border-2 border-gray-200 rounded-2xl px-5 py-3 focus:border-[#E65C00]"
                placeholder="e.g. EMP-2341 or STU-9812"
                value={formData.id}
                onChange={(e) => setFormData({...formData, id: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Phone (optional)</label>
              <input 
                type="tel" 
                className="w-full border-2 border-gray-200 rounded-2xl px-5 py-3 focus:border-[#E65C00]"
                placeholder="For SMS notification"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-3">Payment Method</label>
              <div className="grid grid-cols-2 gap-3">
                {['upi', 'card', 'wallet', 'cash'].map(method => (
                  <div 
                    key={method}
                    onClick={() => setFormData({...formData, payMethod: method})}
                    className={`pay-card border-2 p-4 rounded-2xl text-center cursor-pointer transition-all ${formData.payMethod === method ? 'border-[#E65C00] bg-orange-50' : 'border-gray-200'}`}
                  >
                    <span className="text-3xl block mb-1">
                      {method === 'upi' && '📱'}
                      {method === 'card' && '💳'}
                      {method === 'wallet' && '👛'}
                      {method === 'cash' && '💵'}
                    </span>
                    <span className="capitalize font-medium">{method}</span>
                  </div>
                ))}
              </div>
            </div>

            {formData.payMethod === 'upi' && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest mb-2">UPI ID</label>
                <input 
                  type="text" 
                  className="w-full border-2 border-gray-200 rounded-2xl px-5 py-3 focus:border-[#E65C00]"
                  placeholder="yourname@upi"
                  value={formData.upiId}
                  onChange={(e) => setFormData({...formData, upiId: e.target.value})}
                />
              </div>
            )}

            <button 
              type="submit"
              disabled={isProcessing}
              className="w-full py-4 bg-[#E65C00] hover:bg-[#d14f00] text-white font-bold text-xl rounded-2xl disabled:opacity-70 transition"
            >
              {isProcessing ? 'Processing...' : `Pay ₹${getGrandTotal()}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}