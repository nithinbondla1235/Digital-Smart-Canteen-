// src/components/CartSidebar.jsx
import { useCart } from '../context/CartContext';

export default function CartSidebar({ onProceedToPay }) {
  const { cart, updateQty, removeFromCart, clearCart, getSubtotal, getGST, getGrandTotal } = useCart();

  return (
    <aside id="cart-sidebar" className="cart-sidebar bg-white border-2 border-gray-200 rounded-3xl p-6 sticky top-24 self-start max-h-[calc(100vh-100px)] overflow-hidden flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Your Order</h2>
        <button onClick={clearCart} className="text-sm text-gray-400 hover:text-red-500">Clear all</button>
      </div>

      <div className="flex-1 overflow-auto">
        {cart.length === 0 ? (
          <div className="cart-empty text-center py-16">
            <div className="text-6xl mb-4">🍽️</div>
            <p className="text-lg font-medium">Your cart is empty</p>
            <p className="text-sm text-gray-500 mt-2">Add items from the menu</p>
          </div>
        ) : (
          <div className="space-y-4">
            {cart.map(item => (
              <div key={item.id} className="cart-item flex gap-4 border-b pb-6">
                <div className="text-4xl">{item.emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm">{item.name}</div>
                  <div className="text-xs text-gray-500">₹{item.price} each</div>
                  
                  <div className="flex items-center gap-3 mt-3">
                    <button 
                      onClick={() => updateQty(item.id, item.qty - 1)}
                      className="w-7 h-7 border rounded-full flex items-center justify-center text-lg hover:bg-gray-100"
                    >−</button>
                    <span className="font-bold text-[#E65C00] w-6 text-center">{item.qty}</span>
                    <button 
                      onClick={() => updateQty(item.id, item.qty + 1)}
                      className="w-7 h-7 border rounded-full flex items-center justify-center text-lg hover:bg-gray-100"
                    >+</button>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-[#E65C00]">₹{item.price * item.qty}</div>
                  <button onClick={() => removeFromCart(item.id)} className="text-xs text-red-500 mt-2">Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <div className="pt-6 border-t mt-auto">
          <div className="price-breakdown space-y-2 mb-6 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>₹{getSubtotal()}</span></div>
            <div className="flex justify-between"><span>GST (5%)</span><span>₹{getGST()}</span></div>
            <div className="flex justify-between font-bold text-base border-t pt-3"><span>Total Payable</span><span>₹{getGrandTotal()}</span></div>
          </div>
          
          <button 
            onClick={onProceedToPay}
            className="checkout-btn w-full py-4 bg-[#E65C00] hover:bg-[#d14f00] text-white font-bold text-lg rounded-2xl transition"
          >
            Proceed to Pay →
          </button>
        </div>
      )}
    </aside>
  );
}