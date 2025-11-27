import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Truck, Zap, PenTool } from 'lucide-react';
import Button from '../components/Button';
import { CATEGORIES } from '../constants';
import { useData } from '../context/DataContext';

const Home: React.FC = () => {
  const { products } = useData();

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gray-50">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-brand-secondary/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="lg:w-1/2 text-center lg:text-left">
              <span className="inline-block px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary font-semibold text-sm mb-6">
                Premium Packaging Solutions
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-gray-900 leading-tight mb-6">
                Excellence in <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">Packaging</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                Elevate your brand with custom packaging that speaks volumes. From high-end gift boxes to sustainable paper bags, we bring your vision to life.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <Link to="/products">
                  <Button size="lg" className="w-full sm:w-auto shadow-xl shadow-brand-primary/20">Explore Products</Button>
                </Link>
                <Link to="/quote">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">Get Quote</Button>
                </Link>
              </div>
              
              <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-center">
                <div>
                  <h4 className="text-3xl font-bold text-gray-900">10+</h4>
                  <p className="text-gray-500 text-sm">Years Exp.</p>
                </div>
                <div className="w-px h-10 bg-gray-200"></div>
                <div>
                  <h4 className="text-3xl font-bold text-gray-900">5k+</h4>
                  <p className="text-gray-500 text-sm">Customers</p>
                </div>
                <div className="w-px h-10 bg-gray-200"></div>
                <div>
                  <h4 className="text-3xl font-bold text-gray-900">1M+</h4>
                  <p className="text-gray-500 text-sm">Delivered</p>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 relative">
               <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500">
                  <img 
                    src="https://picsum.photos/800/600?random=20" 
                    alt="Hero Packaging" 
                    className="w-full h-auto object-cover"
                  />
               </div>
               <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-gray-100 max-w-xs animate-bounce hidden md:block">
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                     <Star size={20} fill="currentColor" />
                   </div>
                   <div>
                     <p className="font-bold text-gray-900">Top Rated Service</p>
                     <p className="text-xs text-gray-500">4.9/5 Average Rating</p>
                   </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">Product Categories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Explore our wide range of custom packaging solutions designed to fit your needs.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {CATEGORIES.slice(1).map((category, idx) => (
              <Link 
                key={idx} 
                to={`/products?category=${encodeURIComponent(category)}`}
                className="group relative overflow-hidden rounded-2xl aspect-square bg-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <img 
                  src={`https://picsum.photos/400/400?random=${idx + 30}`} 
                  alt={category} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-white font-bold text-xl mb-1">{category}</h3>
                  <span className="text-white/80 text-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-300">
                    View Collection <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">Why Choose 1704avenue</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We combine quality, speed, and affordability to deliver the best packaging experience.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "Quality Assurance", desc: "Rigorous quality checks at every stage of production." },
              { icon: Truck, title: "Fast Delivery", desc: "Quick turnaround times and reliable shipping partners." },
              { icon: Zap, title: "Affordable Pricing", desc: "Competitive rates without compromising on quality." },
              { icon: PenTool, title: "Custom Solutions", desc: "Tailored designs to match your unique brand identity." }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary mb-6">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">Featured Products</h2>
              <p className="text-gray-600">Our best-selling packaging solutions beloved by clients.</p>
            </div>
            <Link to="/products" className="hidden md:flex text-brand-primary font-medium items-center gap-2 hover:gap-3 transition-all">
              View All <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.slice(0, 4).map((product) => (
              <div key={product.id} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300">
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <Link to={`/products/${product.id}`}>
                      <Button variant="secondary" size="sm">Quick View</Button>
                    </Link>
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-xs font-semibold text-brand-primary uppercase tracking-wider mb-2">{product.category}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-brand-primary transition-colors">{product.name}</h3>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-gray-500 text-sm">Starting from <span className="text-gray-900 font-bold text-lg">${product.priceStart.toFixed(2)}</span></span>
                    <Link to={`/products/${product.id}`}>
                         <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                            <ArrowRight size={16} />
                         </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Link to="/products">
              <Button variant="outline" fullWidth>View All Products</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-primary">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">Ready to Start Your Project?</h2>
          <p className="text-purple-100 text-lg max-w-2xl mx-auto mb-10">
            Get a custom quote for your packaging needs today. Our team is ready to help you create something amazing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/quote">
               <button className="bg-white text-brand-primary font-bold py-3.5 px-8 rounded-lg shadow-lg hover:bg-gray-50 hover:scale-105 transition-all duration-200">
                 Get Free Quote
               </button>
            </Link>
            <Link to="/contact">
               <button className="bg-transparent border-2 border-white text-white font-bold py-3.5 px-8 rounded-lg hover:bg-white/10 transition-all duration-200">
                 Contact Us
               </button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;