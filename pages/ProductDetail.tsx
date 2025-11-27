import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Check, Shield, Truck, Clock } from 'lucide-react';
import { useData } from '../context/DataContext';
import Button from '../components/Button';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products } = useData();
  
  // Find product from context, fallback to first if not found (for demo safety)
  const product = products.find(p => p.id === id) || products[0];
  
  const [activeImage, setActiveImage] = useState(0);
  
  // Mock additional images for gallery based on main image
  const images = [
    product.image,
    `https://picsum.photos/600/600?random=${parseInt(product.id) * 10 + 1}`,
    `https://picsum.photos/600/600?random=${parseInt(product.id) * 10 + 2}`,
    `https://picsum.photos/600/600?random=${parseInt(product.id) * 10 + 3}`,
  ];

  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-8">
           <Link to="/" className="hover:text-brand-primary">Home</Link> / 
           <Link to="/products" className="hover:text-brand-primary ml-1">Products</Link> / 
           <span className="text-gray-900 ml-1">{product.name}</span>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Gallery */}
            <div className="space-y-4">
               <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
                 <img src={images[activeImage]} alt={product.name} className="w-full h-full object-cover" />
               </div>
               <div className="grid grid-cols-4 gap-4">
                 {images.map((img, idx) => (
                   <button 
                     key={idx}
                     onClick={() => setActiveImage(idx)}
                     className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-brand-primary' : 'border-transparent hover:border-gray-300'}`}
                   >
                     <img src={img} alt="" className="w-full h-full object-cover" />
                   </button>
                 ))}
               </div>
            </div>

            {/* Info */}
            <div>
               <div className="mb-6">
                 <span className="inline-block px-3 py-1 rounded-full bg-purple-50 text-brand-primary text-xs font-bold uppercase tracking-wider mb-3">
                   {product.category}
                 </span>
                 <h1 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-2">{product.name}</h1>
                 <div className="flex items-center gap-2 mb-4">
                   <div className="flex text-yellow-400">
                     {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                   </div>
                   <span className="text-sm text-gray-500">({product.reviews || 10} reviews)</span>
                 </div>
                 <p className="text-gray-600 text-lg leading-relaxed">{product.description}</p>
               </div>

               <div className="border-t border-gray-100 py-6 mb-6">
                 <div className="flex items-end gap-2 mb-6">
                   <span className="text-sm text-gray-500 mb-1">Starting from</span>
                   <span className="text-4xl font-bold text-gray-900">${product.priceStart.toFixed(2)}</span>
                   <span className="text-sm text-gray-400 mb-1">/ unit</span>
                 </div>
                 
                 <div className="flex flex-col gap-3">
                   <Link to="/quote" className="w-full">
                     <Button size="lg" fullWidth>Request Custom Quote</Button>
                   </Link>
                   <Link to="/contact" className="w-full">
                     <Button variant="outline" size="lg" fullWidth>Contact Sales</Button>
                   </Link>
                 </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                 {[
                   { icon: Shield, text: "Quality Guarantee" },
                   { icon: Truck, text: "Fast Shipping" },
                   { icon: Clock, text: "Quick Turnaround" },
                   { icon: Check, text: "Low Min. Order" }
                 ].map((feat, i) => (
                   <div key={i} className="flex items-center gap-3 text-gray-700">
                     <feat.icon size={20} className="text-brand-primary" />
                     <span className="text-sm font-medium">{feat.text}</span>
                   </div>
                 ))}
               </div>
            </div>
          </div>

          {/* Details Tabs */}
          <div className="mt-16 border-t border-gray-100 pt-10">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Product Specifications</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <tbody>
                  {[
                    ['Material', 'Premium Cardstock, Kraft Paper, Corrugated Board'],
                    ['Printing', 'CMYK Offset, Digital Printing, Pantone'],
                    ['Finishing', 'Matte/Gloss Lamination, UV Spot, Foil Stamping'],
                    ['Size', 'Custom sizes available per request'],
                    ['MOQ', '500 units']
                  ].map(([label, val], i) => (
                    <tr key={i} className="border-b border-gray-100 last:border-0">
                      <td className="py-4 font-medium text-gray-900 w-1/3 md:w-1/4">{label}</td>
                      <td className="py-4 text-gray-600">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;