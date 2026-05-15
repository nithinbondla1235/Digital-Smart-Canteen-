// src/context/DBContext.jsx
import { createContext, useContext, useEffect, useState } from 'react';

const DBContext = createContext();

const initialMenu = [
  { id: 1, name: "Butter Chicken", emoji: "🍗", price: 180, category: "Meals", desc: "Tender chicken in rich gravy", isVeg: false, available: true },
  { id: 2, name: "Paneer Butter Masala", emoji: "🧀", price: 160, category: "Meals", desc: "Cottage cheese in creamy sauce", isVeg: true, available: true },
  { id: 3, name: "Veg Biryani", emoji: "🍚", price: 140, category: "Meals", desc: "Fragrant rice with vegetables", isVeg: true, available: true },
  { id: 4, name: "French Fries", emoji: "🍟", price: 80, category: "Snacks", desc: "Crispy golden fries", isVeg: true, available: true },
  { id: 5, name: "Samosa", emoji: "🥟", price: 30, category: "Snacks", desc: "Spicy potato filled pastry", isVeg: true, available: true },
  { id: 6, name: "Mango Lassi", emoji: "🥭", price: 60, category: "Drinks", desc: "Sweet yogurt drink", isVeg: true, available: true },
  { id: 7, name: "Cold Coffee", emoji: "☕", price: 70, category: "Drinks", desc: "Refreshing cold coffee", isVeg: true, available: true },
];

export function DBProvider({ children }) {
  const [menu, setMenu] = useState(() => {
    const saved = localStorage.getItem('canteen_menu');
    return saved ? JSON.parse(saved) : initialMenu;
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('canteen_orders');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('canteen_menu', JSON.stringify(menu));
  }, [menu]);

  useEffect(() => {
    localStorage.setItem('canteen_orders', JSON.stringify(orders));
  }, [orders]);

  const addOrder = (order) => {
    const newOrder = {
      ...order,
      id: Date.now(),
      dateStr: new Date().toLocaleDateString('en-IN'),
      timeStr: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      status: 'preparing',
      token: Math.floor(100 + Math.random() * 900)
    };
    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrderStatus = (id, status) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  const getTodayStats = () => {
    const today = new Date().toLocaleDateString('en-IN');
    const todayOrders = orders.filter(o => o.dateStr === today);
    return {
      preparing: todayOrders.filter(o => o.status === 'preparing').length,
      ready: todayOrders.filter(o => o.status === 'ready').length,
      served: todayOrders.filter(o => o.status === 'served').length,
      revenue: todayOrders.reduce((sum, o) => sum + o.grandTotal, 0)
    };
  };

  return (
    <DBContext.Provider value={{ 
      menu, 
      setMenu, 
      orders, 
      addOrder, 
      updateOrderStatus, 
      getTodayStats 
    }}>
      {children}
    </DBContext.Provider>
  );
}

export const useDB = () => useContext(DBContext);