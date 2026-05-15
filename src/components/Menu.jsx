// src/components/Menu.jsx
import { useState, useMemo } from 'react';
import { useDB } from '../../../canteen-react/src/context/DBContext';
import { useCart } from '../../../canteen-react/src/context/CartContext';

const categories = ["All", "Meals", "Snacks", "Drinks"];

export default function Menu() {
  const { menu } = useDB();
  const { addToCart } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredMenu = useMemo(() => {
    return menu
      .filter(item => 
        item.available && 
        (activeCategory === 'All' || item.category === activeCategory) &&
        (item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
         item.desc.toLowerCase().includes(searchTerm.toLowerCase()))
      );
  }, [menu, searchTerm, activeCategory]);

  const groupedByCategory = useMemo(() => {
    const groups = {};
    filteredMenu.forEach(item => {
      if (!groups[item.category]) groups[item.category] = [];
      groups[item.category].push(item);
    });
    return groups;
  }, [filteredMenu]);

  return (
    <section className="menu-section">
      <div className="search-bar mb-6">
        <input
          type="text"
          className="w-full px-5 py-3 border-2 border-gray-200 rounded-2xl focus:border-[#E65C00] outline-none text-base"
          placeholder="🔍 Search food items..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        
        <div className="filter-chips flex gap-2 mt-4 flex-wrap">
          {categories.map(cat => (
            <div
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`chip px-5 py-2 rounded-full border text-sm cursor-pointer transition-all ${
                activeCategory === cat 
                  ? 'bg-[#E65C00] text-white border-[#E65C00]' 
                  : 'bg-white border-gray-200 hover:bg-gray-50'
              }`}
            >
              {cat}
            </div>
          ))}
        </div>
      </div>

      <div id="menuContainer">
        {Object.keys(groupedByCategory).map(category => (
          <div key={category} className="category-block mb-10">
            <div className="category-title text-sm uppercase tracking-widest font-semibold text-gray-500 mb-4 flex items-center gap-3">
              {category}
              <div className="h-px flex-1 bg-gray-200" />
            </div>
            
            <div className="item-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {groupedByCategory[category].map(item => (
                <div 
                  key={item.id}
                  className="item-card bg-white border-2 border-gray-200 rounded-3xl p-5 hover:border-[#E65C00] hover:shadow-xl transition-all cursor-pointer group"
                  onClick={() => addToCart(item)}
                >
                  <div className="text-5xl mb-4 text-center">{item.emoji}</div>
                  
                  <div className={`veg-badge inline-flex items-center gap-1 text-xs px-3 py-1 rounded mb-3 ${item.isVeg ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {item.isVeg ? '🟢 Veg' : '🔴 Non-Veg'}
                  </div>
                  
                  <div className="item-name font-semibold text-base mb-1">{item.name}</div>
                  <div className="item-desc text-xs text-gray-500 line-clamp-2 mb-4">{item.desc}</div>
                  
                  <div className="item-footer flex justify-between items-center">
                    <div className="item-price text-xl font-bold text-[#E65C00]">₹{item.price}</div>
                    <button 
                      className="qty-btn add w-9 h-9 rounded-full bg-[#E65C00] text-white text-xl flex items-center justify-center shadow hover:scale-110 transition-transform"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}