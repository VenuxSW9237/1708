import React from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import Button from '../components/Button';

const Contact: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-white min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Form */}
          <div>
            <span className="text-brand-primary font-bold tracking-wide uppercase text-sm mb-2 block">Get in Touch</span>
            <h1 className="text-4xl font-heading font-bold text-gray-900 mb-6">We'd love to hear from you</h1>
            <p className="text-gray-600 mb-8">Whether you have a question about pricing, products, or anything else, our team is ready to answer all your questions.</p>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea rows={5} className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all"></textarea>
              </div>
              <Button type="submit" size="lg" className="w-full md:w-auto">Send Message</Button>
            </form>
          </div>

          {/* Info */}
          <div className="space-y-8 lg:pt-12">
             <div className="bg-gray-50 p-8 rounded-2xl space-y-8">
               <div className="flex items-start gap-4">
                 <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-primary shadow-sm shrink-0">
                   <MapPin size={20} />
                 </div>
                 <div>
                   <h3 className="font-bold text-gray-900">Office</h3>
                   <p className="text-gray-600 mt-1">123 Packaging St<br/>New York, NY 10012</p>
                 </div>
               </div>
               
               <div className="flex items-start gap-4">
                 <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-primary shadow-sm shrink-0">
                   <Phone size={20} />
                 </div>
                 <div>
                   <h3 className="font-bold text-gray-900">Phone</h3>
                   <p className="text-gray-600 mt-1">+1 (555) 123-4567</p>
                   <p className="text-gray-500 text-sm mt-1">Mon-Fri from 8am to 5pm</p>
                 </div>
               </div>

               <div className="flex items-start gap-4">
                 <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-primary shadow-sm shrink-0">
                   <Mail size={20} />
                 </div>
                 <div>
                   <h3 className="font-bold text-gray-900">Email</h3>
                   <p className="text-gray-600 mt-1">hello@1704avenue.com</p>
                   <p className="text-gray-600 mt-1">support@1704avenue.com</p>
                 </div>
               </div>
             </div>

             <div className="bg-gray-900 p-8 rounded-2xl text-white">
               <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                 <Clock size={20} /> Working Hours
               </h3>
               <ul className="space-y-3 text-gray-300">
                 <li className="flex justify-between"><span>Monday - Friday</span> <span>9:00 AM - 6:00 PM</span></li>
                 <li className="flex justify-between"><span>Saturday</span> <span>10:00 AM - 4:00 PM</span></li>
                 <li className="flex justify-between"><span>Sunday</span> <span>Closed</span></li>
               </ul>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;