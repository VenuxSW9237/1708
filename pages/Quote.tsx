import React, { useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import Button from '../components/Button';
import { CATEGORIES } from '../constants';
import { useData } from '../context/DataContext';
import { useNavigate } from 'react-router-dom';

const Quote: React.FC = () => {
  const { addOrder } = useData();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    category: '',
    quantity: '',
    material: '',
    name: '',
    email: '',
    details: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    addOrder({
      customerName: formData.name,
      email: formData.email,
      productCategory: formData.category,
      quantity: parseInt(formData.quantity) || 0,
      material: formData.material,
      details: formData.details
    });

    alert("Quote request submitted successfully! Our team will contact you shortly.");
    navigate('/');
  };

  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="text-center mb-10">
           <h1 className="text-3xl font-heading font-bold text-gray-900 mb-2">Request a Quote</h1>
           <p className="text-gray-600">Tell us about your project and we'll get back to you with a custom price.</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-10 flex items-center justify-between relative">
           <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 -z-10"></div>
           <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-brand-primary -z-10 transition-all duration-300" style={{width: `${((step - 1) / 2) * 100}%`}}></div>
           
           {[1, 2, 3].map((s) => (
             <div key={s} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step >= s ? 'bg-brand-primary text-white' : 'bg-white border-2 border-gray-200 text-gray-400'}`}>
               {step > s ? <Check size={20} /> : s}
             </div>
           ))}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
           <form onSubmit={handleSubmit}>
             
             {/* Step 1: Product Info */}
             {step === 1 && (
               <div className="space-y-6">
                 <h3 className="text-xl font-bold text-gray-900">Product Selection</h3>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-sm font-medium text-gray-700">Category</label>
                       <select 
                         name="category"
                         value={formData.category}
                         onChange={handleChange}
                         className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none"
                       >
                         <option value="">Select Category</option>
                         {CATEGORIES.slice(1).map(c => <option key={c} value={c}>{c}</option>)}
                       </select>
                    </div>
                    <div className="space-y-2">
                       <label className="text-sm font-medium text-gray-700">Quantity</label>
                       <input 
                         type="number"
                         name="quantity"
                         value={formData.quantity}
                         onChange={handleChange}
                         placeholder="e.g. 500"
                         className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none"
                       />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                       <label className="text-sm font-medium text-gray-700">Material Preference</label>
                       <select 
                          name="material"
                          value={formData.material}
                          onChange={handleChange}
                          className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none"
                       >
                          <option value="">Select Material</option>
                          <option value="Cardboard">Cardboard</option>
                          <option value="Kraft Paper">Kraft Paper</option>
                          <option value="Corrugated">Corrugated Board</option>
                          <option value="Art Paper">Art Paper</option>
                       </select>
                    </div>
                 </div>
                 
                 <div className="flex justify-end pt-4">
                   <Button type="button" onClick={nextStep}>Next Step <ChevronRight size={18} className="ml-2" /></Button>
                 </div>
               </div>
             )}

             {/* Step 2: Contact Info */}
             {step === 2 && (
               <div className="space-y-6">
                 <h3 className="text-xl font-bold text-gray-900">Contact Details</h3>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-sm font-medium text-gray-700">Full Name</label>
                       <input 
                         type="text"
                         name="name"
                         value={formData.name}
                         onChange={handleChange}
                         className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none"
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-sm font-medium text-gray-700">Email Address</label>
                       <input 
                         type="email"
                         name="email"
                         value={formData.email}
                         onChange={handleChange}
                         className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none"
                       />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                       <label className="text-sm font-medium text-gray-700">Project Details / Special Requests</label>
                       <textarea 
                          name="details"
                          value={formData.details}
                          onChange={handleChange}
                          rows={4}
                          className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none"
                          placeholder="Describe your design, dimensions, or specific needs..."
                       ></textarea>
                    </div>
                 </div>
                 
                 <div className="flex justify-between pt-4">
                   <Button type="button" variant="ghost" onClick={prevStep}>Back</Button>
                   <Button type="button" onClick={nextStep}>Review <ChevronRight size={18} className="ml-2" /></Button>
                 </div>
               </div>
             )}

             {/* Step 3: Review */}
             {step === 3 && (
               <div className="space-y-6">
                 <h3 className="text-xl font-bold text-gray-900">Review & Submit</h3>
                 
                 <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="block text-gray-500">Category</span>
                        <span className="font-medium">{formData.category || '-'}</span>
                      </div>
                      <div>
                        <span className="block text-gray-500">Quantity</span>
                        <span className="font-medium">{formData.quantity || '-'}</span>
                      </div>
                      <div>
                        <span className="block text-gray-500">Material</span>
                        <span className="font-medium">{formData.material || '-'}</span>
                      </div>
                      <div>
                        <span className="block text-gray-500">Name</span>
                        <span className="font-medium">{formData.name || '-'}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="block text-gray-500">Email</span>
                        <span className="font-medium">{formData.email || '-'}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="block text-gray-500">Details</span>
                        <span className="font-medium">{formData.details || '-'}</span>
                      </div>
                    </div>
                 </div>
                 
                 <div className="flex justify-between pt-4">
                   <Button type="button" variant="ghost" onClick={prevStep}>Back</Button>
                   <Button type="submit">Submit Request</Button>
                 </div>
               </div>
             )}

           </form>
        </div>
      </div>
    </div>
  );
};

export default Quote;