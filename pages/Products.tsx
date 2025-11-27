import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Filter, ChevronDown, Search } from 'lucide-react';
import { CATEGORIES } from '../constants';
import Button from '../components/Button';
import { useData } from '../context/DataContext';

const Products: React.FC = () => {
  const { products } = useData();
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || "All";
  
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [sortBy, setSortBy] = useState("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredProducts = products.filter(product => {
    if (selectedCategory !== "All" && product.category !== selectedCategory) return false;
    return true; // Simplified filter for demo
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.priceStart - b.priceStart;
    if (sortBy === 'price-high') return b.priceStart - a.priceStart;
    return 0; // featured/newest not fully implemented
  });

  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
             <h1 className="text-3xl font-heading font-bold text-gray-900">Shop Products</h1>
             <div className="text-sm text-gray-500 mt-1">
               <Link to="/" className="hover:text-brand-primary">Home</Link> / <span className="text-gray-900">Products</span>
             </div>
          </div>
          
          <div className="flex items-center gap-3">
             <div className="relative">
                <select 
                  className="appearance-none bg-white border border-gray-200 rounded-lg py-2.5 pl-4 pr-10 text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest Arrivals</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
             </div>
             <button 
                className="md:hidden p-2.5 bg-white border border-gray-200 rounded-lg text-gray-700"
                onClick={() => setMobileFiltersOpen(true)}
             >
                <Filter size={20} />
             </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar - Desktop */}
          <aside className="hidden lg:block w-64 shrink-0 space-y-8">
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4">Categories</h3>
              <div className="space-y-2">
                {CATEGORIES.map(cat => (
                  <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${selectedCategory === cat ? 'border-brand-primary bg-brand-primary' : 'border-gray-300 group-hover:border-brand-primary'}`}>
                      {selectedCategory === cat && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                    </div>
                    <input 
                      type="radio" 
                      name="category" 
                      className="hidden" 
                      checked={selectedCategory === cat}
                      onChange={() => setSelectedCategory(cat)}
                    />
                    <span className={`text-sm ${selectedCategory === cat ? 'text-brand-primary font-medium' : 'text-gray-600 group-hover:text-gray-900'}`}>{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4">Price Range</h3>
              <input 
                type="range" 
                min="0" 
                max="100" 
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-primary"
              />
              <div className="flex justify-between mt-2 text-sm text-gray-500">
                <span>$0</span>
                <span>$100+</span>
              </div>
            </div>
          </aside>

          {/* Mobile Sidebar Modal */}
          {mobileFiltersOpen && (
             <div className="fixed inset-0 z-50 bg-black/50 lg:hidden flex justify-end">
                <div className="w-80 bg-white h-full p-6 overflow-y-auto">
                   <div className="flex justify-between items-center mb-6">
                      <h3 className="font-bold text-xl">Filters</h3>
                      <button onClick={() => setMobileFiltersOpen(false)} className="text-gray-500">Close</button>
                   </div>
                   {/* Mobile filter content same as desktop but simplified structure */}
                   <div className="space-y-6">
                      <div>
                        <h4 className="font-semibold mb-3">Categories</h4>
                        <div className="space-y-2">
                          {CATEGORIES.map(cat => (
                            <div key={cat} onClick={() => {setSelectedCategory(cat); setMobileFiltersOpen(false)}} className="py-2 border-b border-gray-100 text-gray-700">
                              {cat}
                            </div>
                          ))}
                        </div>
                      </div>
                   </div>
                </div>
             </div>
          )}

          {/* Product Grid */}
          <div className="flex-1">
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <div key={product.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                    <div className="relative h-60 bg-gray-100 overflow-hidden group">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                         <Link to={`/products/${product.id}`}>
                           <Button variant="secondary" size="sm" className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">View Details</Button>
                         </Link>
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <div className="text-xs font-semibold text-brand-primary mb-1">{product.category}</div>
                      <h3 className="font-bold text-gray-900 text-lg mb-2">{product.name}</h3>
                      <p className="text-gray-500 text-sm mb-4 line-clamp-2">{product.description}</p>
                      
                      <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                         <div>
                            <span className="text-xs text-gray-400 block">Starting from</span>
                            <span className="font-bold text-gray-900 text-lg">${product.priceStart.toFixed(2)}</span>
                         </div>
                         <Link to={`/products/${product.id}`}>
                           <button className="text-brand-primary font-medium hover:underline text-sm">Get Quote</button>
                         </Link>
                      </div>
                    </div>
                  </div>
                ))}
             </div>
             
             {/* Pagination */}
             <div className="mt-12 flex justify-center gap-2">
                <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:border-brand-primary hover:text-brand-primary">1</button>
                <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:border-brand-primary hover:text-brand-primary">2</button>
                <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:border-brand-primary hover:text-brand-primary">3</button>
                <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:border-brand-primary hover:text-brand-primary">
                  <ChevronDown size={16} className="-rotate-90" />
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;