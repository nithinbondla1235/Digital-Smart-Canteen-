// src/components/SuccessModal.jsx
export default function SuccessModal({ token, order, onClose }) {
  return (
    <div className="modal-overlay fixed inset-0 bg-black/50 flex items-center justify-center z-[100]">
      <div className="modal success-modal bg-white rounded-3xl p-10 text-center max-w-md w-full">
        <div className="text-7xl mb-6">✅</div>
        <h2 className="text-3xl font-bold mb-2">Order Confirmed!</h2>
        
        <p className="text-sm text-gray-500 mb-1">Your Token Number</p>
        <div className="text-7xl font-bold text-[#E65C00] tracking-widest my-4">#{token}</div>
        
        <div className="bg-gray-100 rounded-2xl p-5 text-left my-6">
          {order.items.map((item, idx) => (
            <div key={idx} className="flex justify-between py-1 text-sm">
              <span>{item.emoji} {item.name} ×{item.qty}</span>
              <span>₹{item.price * item.qty}</span>
            </div>
          ))}
        </div>

        <p className="text-sm text-gray-500 mb-8">Show this token at the counter when called</p>

        <div className="flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 py-4 border-2 border-gray-300 rounded-2xl font-medium hover:bg-gray-50"
          >
            🖨️ New Order
          </button>
          <button 
            onClick={() => window.print()}
            className="flex-1 py-4 bg-[#E65C00] text-white rounded-2xl font-medium"
          >
            Print Token
          </button>
        </div>
      </div>
    </div>
  );
}