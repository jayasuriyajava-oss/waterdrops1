
import React from 'react';
import { FEATURES } from '../constants';

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-24 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">Why Choose Us?</h2>
            <p className="text-gray-600 text-lg mb-10 leading-relaxed">
              At PureDrop, we don't just sell water; we deliver health and peace of mind. Our state-of-the-art purification process ensures that every drop you drink is as pure as nature intended.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {FEATURES.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 bg-white p-3 rounded-2xl shadow-sm h-fit">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900 mb-1">{feature.title}</h4>
                    <p className="text-sm text-gray-500 leading-snug">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 relative">
             {/* Main Image */}
             <div className="rounded-[40px] overflow-hidden shadow-2xl relative z-10">
               <img
                 src="https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?auto=format&fit=crop&q=80&w=800"
                 alt="Person drinking water"
                 className="w-full h-[500px] object-cover"
               />
             </div>
             {/* Decorative Elements */}
             <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-600 rounded-3xl -z-0"></div>
             <div className="absolute -top-6 -right-6 w-32 h-32 border-4 border-blue-200 rounded-full -z-0"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
