
import React from 'react';
import { PRODUCTS } from '../constants';
import { Box } from 'lucide-react';

const ProductSection: React.FC = () => {
  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Our Products & Pricing</h2>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We specialize in bulk water supply. Every case is packed with 90 bottles of pure, refreshing drinking water.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group bg-blue-50 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-blue-100 flex flex-col">
              <div className="h-64 overflow-hidden relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-full font-bold shadow-md">
                  ₹{product.price}
                </div>
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-blue-900">{product.name}</h3>
                    <p className="text-blue-600 font-medium">{product.size} bottles</p>
                  </div>
                  <div className="flex items-center gap-1 text-blue-800 bg-blue-200/50 px-3 py-1 rounded-lg">
                    <Box className="w-4 h-4" />
                    <span className="text-sm font-semibold">{product.bottlesPerCase} / Case</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-8">{product.description}</p>
                <div className="mt-auto">
                  <a
                    href={`#order?product=${product.id}`}
                    className="block w-full text-center bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-blue-200"
                    onClick={(e) => {
                        // Custom scroll to order section
                        const el = document.getElementById('order');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Order Now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-blue-900 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
          {/* Subtle water texture overlay */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <img src="https://images.unsplash.com/photo-1540324155974-7523202daa3f?auto=format&fit=crop&q=80&w=1200" alt="texture" className="w-full h-full object-cover" />
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Need Regular Delivery?</h3>
            <p className="text-blue-200 mb-8 max-w-xl mx-auto">
              We offer subscription plans for offices, events, and residential complexes. Get in touch for custom quotes.
            </p>
            <a href="#contact" className="inline-block bg-white text-blue-900 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition-colors">
              Enquire Today
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
