import React from 'react';
import { SERVICES } from '../constants';
import * as Icons from 'lucide-react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-heading font-bold text-gray-900 mb-4">Our Services</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Beyond just printing, we offer end-to-end solutions for your brand's physical presence.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {SERVICES.map((service, i) => {
            // Dynamic icon rendering
            const IconComponent = (Icons as any)[service.icon] || Icons.Box;

            return (
              <div key={i} className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100 flex gap-6 hover:shadow-lg transition-all">
                <div className="shrink-0 w-16 h-16 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary">
                  <IconComponent size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  <Link to="/contact">
                     <span className="text-brand-primary font-bold text-sm hover:underline cursor-pointer">Learn More &rarr;</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="bg-gray-900 rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden">
           <div className="relative z-10">
             <h2 className="text-3xl font-bold mb-6">Need a Custom Solution?</h2>
             <p className="text-gray-300 max-w-2xl mx-auto mb-8">
               Our team of packaging engineers can design unique structures tailored specifically for your product dimensions and shipping requirements.
             </p>
             <Link to="/contact">
               <Button variant="primary">Contact Our Team</Button>
             </Link>
           </div>
           {/* Decorative background circle */}
           <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-brand-primary rounded-full opacity-20 blur-3xl"></div>
        </div>

      </div>
    </div>
  );
};

export default Services;