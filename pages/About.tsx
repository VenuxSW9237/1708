import React from 'react';
import { Target, Heart, Users } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-24 pb-20">
      
      {/* Hero */}
      <section className="container mx-auto px-4 md:px-6 mb-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6">Our Story</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            1704avenue was founded with a single mission: to revolutionize the packaging industry by combining premium quality with accessible customization.
          </p>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-2xl">
          <img src="https://picsum.photos/1200/500?grayscale" alt="Our Team" className="w-full h-[400px] object-cover" />
        </div>
      </section>

      {/* Mission */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { icon: Target, title: "Our Mission", text: "To empower businesses of all sizes with professional, sustainable, and stunning packaging solutions." },
              { icon: Heart, title: "Core Values", text: "Integrity, Innovation, Quality, and Customer-Centricity drive every decision we make." },
              { icon: Users, title: "Our Team", text: "A diverse group of designers, engineers, and support staff passionate about print." }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
                <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center text-brand-primary mx-auto mb-6">
                  <item.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-brand-primary text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
           <h2 className="text-3xl font-heading font-bold mb-12">Growing Together</h2>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
             {[
               { num: '2014', label: 'Founded' },
               { num: '500+', label: 'Products' },
               { num: '50k', label: 'Projects' },
               { num: '99%', label: 'Satisfaction' }
             ].map((stat, i) => (
               <div key={i}>
                 <div className="text-4xl md:text-5xl font-bold mb-2">{stat.num}</div>
                 <div className="text-purple-200">{stat.label}</div>
               </div>
             ))}
           </div>
        </div>
      </section>

    </div>
  );
};

export default About;