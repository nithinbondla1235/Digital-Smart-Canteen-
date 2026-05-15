// src/components/Header.jsx
import { useCart } from '../../../canteen-react/src/context/CartContext';

export default function Header() {
  const { cart } = useCart();
  const itemCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <header className="header bg-white border-b border-[#EAEAEF] sticky top-0 z-50">
      <div className="header-inner max-w-[1200px] mx-auto px-6 py-4 flex justify-between items-center">
        <div className="brand flex items-center gap-3">
          <span className="text-3xl">🍽️</span>
          <div>
            <h1 className="text-xl font-bold text-[#E65C00]">Canteen</h1>
            <p className="text-xs text-gray-500">Order · Pay · Skip the Queue</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a href="#" className="btn-ghost text-sm px-4 py-2 border border-gray-300 rounded-xl">Staff Display</a>
          <a href="#" className="btn-ghost text-sm px-4 py-2 border border-gray-300 rounded-xl">Admin</a>
          
          <button 
            className="cart-btn flex items-center gap-2 bg-[#E65C00] text-white px-5 py-2.5 rounded-xl font-semibold"
            onClick={() => document.getElementById('cart-sidebar').classList.toggle('open')}
          >
            🛒 <span id="cartCount">{itemCount}</span> items
            <span className="cart-total-pill bg-white/25 px-3 py-0.5 rounded-full text-sm">₹{total}</span>
          </button>
        </div>
      </div>
    </header>
  );
}