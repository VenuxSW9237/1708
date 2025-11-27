import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  LogOut, 
  Search, 
  Edit2, 
  Save, 
  X, 
  Trash2,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';
import Button from '../components/Button';

const Admin: React.FC = () => {
  const { isAuthenticated, login, logout, products, orders, updateProduct, updateOrderStatus, deleteOrder } = useData();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'orders' | 'products'>('orders');

  // Login Handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      setError('');
    } else {
      setError('Invalid password');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
          <div className="text-center mb-8">
            <div className="flex flex-col items-center justify-center mb-4">
              <span className="font-serif text-4xl leading-none text-brand-primary font-bold tracking-tight">
                1704
              </span>
              <span className="font-sans text-[0.6rem] tracking-[0.4em] text-gray-500 font-medium uppercase">
                Avenue
              </span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Admin Panel</h2>
            <p className="text-gray-500">Enter your credentials to access</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none"
                placeholder="Enter password (admin123)"
              />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <Button fullWidth type="submit">Login</Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="bg-gray-900 text-white w-full md:w-64 shrink-0 md:h-screen sticky top-0">
        <div className="p-6 border-b border-gray-800">
          <div className="flex flex-col items-start justify-center">
            <span className="font-serif text-3xl leading-none text-white font-bold tracking-tight">
              1704
            </span>
            <span className="font-sans text-[0.5rem] tracking-[0.4em] text-gray-400 font-medium uppercase">
              Avenue
            </span>
          </div>
          <p className="text-gray-500 text-xs mt-2">Administrator</p>
        </div>
        <nav className="p-4 space-y-2">
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'orders' ? 'bg-brand-primary text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
          >
            <ShoppingCart size={20} />
            <span>Orders</span>
            {orders.filter(o => o.status === 'Pending').length > 0 && (
              <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {orders.filter(o => o.status === 'Pending').length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'products' ? 'bg-brand-primary text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
          >
            <Package size={20} />
            <span>Products</span>
          </button>
        </nav>
        <div className="p-4 border-t border-gray-800 mt-auto">
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900 mb-6 capitalize">
            {activeTab} Management
          </h1>

          {activeTab === 'orders' ? (
            <OrdersView orders={orders} updateStatus={updateOrderStatus} deleteOrder={deleteOrder} />
          ) : (
            <ProductsView products={products} updateProduct={updateProduct} />
          )}
        </div>
      </main>
    </div>
  );
};

// --- Sub Components for Admin ---

const OrdersView: React.FC<{ 
  orders: any[], 
  updateStatus: (id: string, status: any) => void,
  deleteOrder: (id: string) => void 
}> = ({ orders, updateStatus, deleteOrder }) => {
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Completed': return 'bg-green-100 text-green-700';
      case 'Processing': return 'bg-blue-100 text-blue-700';
      case 'Cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-yellow-100 text-yellow-700';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500 font-semibold">
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Product Details</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-500">No orders received yet.</td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50/50">
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {new Date(order.date).toLocaleDateString()}
                    <div className="text-xs text-gray-400">{new Date(order.date).toLocaleTimeString()}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{order.customerName}</div>
                    <div className="text-sm text-gray-500">{order.email}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{order.productCategory}</div>
                    <div className="text-xs text-gray-500">
                      Qty: {order.quantity} • {order.material}
                    </div>
                    {order.details && (
                      <div className="mt-1 text-xs text-gray-500 italic max-w-xs truncate" title={order.details}>
                        "{order.details}"
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order.id, e.target.value)}
                      className={`px-3 py-1 rounded-full text-xs font-medium border-0 cursor-pointer focus:ring-2 ring-offset-1 ring-brand-primary/20 ${getStatusColor(order.status)}`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => {
                        if(window.confirm('Are you sure you want to delete this order?')) deleteOrder(order.id);
                      }}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete Order"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const ProductsView: React.FC<{ 
  products: any[], 
  updateProduct: (id: string, data: any) => void 
}> = ({ products, updateProduct }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<any>({});

  const startEdit = (product: any) => {
    setEditingId(product.id);
    setEditForm({ ...product });
  };

  const saveEdit = () => {
    updateProduct(editingId!, editForm);
    setEditingId(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
          {editingId === product.id ? (
            // Edit Mode
            <div className="p-4 flex-1 flex flex-col gap-3">
               <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden mb-2">
                  <img src={editForm.image} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-2 text-white text-xs text-center">
                    Preview
                  </div>
               </div>
               <div>
                  <label className="text-xs font-bold text-gray-500 uppercase">Image URL</label>
                  <input 
                    type="text" 
                    value={editForm.image} 
                    onChange={(e) => setEditForm({...editForm, image: e.target.value})}
                    className="w-full text-sm p-2 border border-gray-300 rounded focus:border-brand-primary outline-none"
                  />
               </div>
               <div>
                  <label className="text-xs font-bold text-gray-500 uppercase">Product Name</label>
                  <input 
                    type="text" 
                    value={editForm.name} 
                    onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                    className="w-full text-sm p-2 border border-gray-300 rounded focus:border-brand-primary outline-none"
                  />
               </div>
               <div className="grid grid-cols-2 gap-2">
                 <div>
                    <label className="text-xs font-bold text-gray-500 uppercase">Price ($)</label>
                    <input 
                      type="number" 
                      step="0.01"
                      value={editForm.priceStart} 
                      onChange={(e) => setEditForm({...editForm, priceStart: parseFloat(e.target.value)})}
                      className="w-full text-sm p-2 border border-gray-300 rounded focus:border-brand-primary outline-none"
                    />
                 </div>
                 <div>
                    <label className="text-xs font-bold text-gray-500 uppercase">Category</label>
                    <input 
                      type="text" 
                      value={editForm.category} 
                      onChange={(e) => setEditForm({...editForm, category: e.target.value})}
                      className="w-full text-sm p-2 border border-gray-300 rounded focus:border-brand-primary outline-none"
                    />
                 </div>
               </div>
               <div className="mt-auto flex gap-2 pt-2">
                 <Button size="sm" fullWidth onClick={saveEdit} className="bg-green-600 hover:bg-green-700">
                   <Save size={16} className="mr-1" /> Save
                 </Button>
                 <Button size="sm" variant="secondary" fullWidth onClick={cancelEdit}>
                   <X size={16} className="mr-1" /> Cancel
                 </Button>
               </div>
            </div>
          ) : (
            // View Mode
            <>
              <div className="h-48 bg-gray-100 relative group">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <button 
                     onClick={() => startEdit(product)}
                     className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-brand-primary hover:text-white transition-colors"
                   >
                     <Edit2 size={16} /> Edit Product
                   </button>
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-gray-900">{product.name}</h3>
                  <span className="bg-purple-50 text-brand-primary text-xs px-2 py-1 rounded-full font-semibold">
                    ${product.priceStart.toFixed(2)}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mb-2">{product.category}</p>
                <p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default Admin;