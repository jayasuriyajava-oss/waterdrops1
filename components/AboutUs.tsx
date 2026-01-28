
import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1540324155974-7523202daa3f?auto=format&fit=crop&q=80&w=800"
                alt="Clean pure water"
                className="rounded-3xl shadow-xl w-full h-[400px] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-lg border border-blue-100 hidden sm:block">
                <span className="text-4xl font-bold text-blue-600">10+</span>
                <p className="text-gray-600 font-medium">Years of Purity</p>
              </div>
            </div>
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">About PureDrop</h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Founded with a simple mission: to make clean, safe drinking water accessible to everyone. PureDrop has grown from a small local distributor to a trusted partner for thousands of households and businesses.
            </p>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              We focus on quality, using advanced purification technologies and rigorous quality checks. Our dedicated fleet ensures that your bulk water requirements are met on time, every time.
            </p>
            <div className="flex gap-8">
              <div>
                <h5 className="text-blue-900 font-bold">Quality Guaranteed</h5>
                <p className="text-sm text-gray-500">ISI Certified processing</p>
              </div>
              <div className="w-px h-12 bg-blue-200"></div>
              <div>
                <h5 className="text-blue-900 font-bold">Eco-Conscious</h5>
                <p className="text-sm text-gray-500">Recyclable packaging</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
