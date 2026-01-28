
import React, { useState } from 'react';
import { PRODUCTS } from '../constants';
import { Send, CheckCircle } from 'lucide-react';

const OrderForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    product: PRODUCTS[0].id,
    quantity: 1
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    console.log("Order Data:", formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
    setFormData({
      name: '',
      phone: '',
      address: '',
      product: PRODUCTS[0].id,
      quantity: 1
    });
  };

  return (
    <section id="order" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-600 rounded-[40px] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          {/* Form Side */}
          <div className="lg:w-3/5 p-8 md:p-16 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Place Your Order</h2>
            <p className="text-blue-100 mb-10">Fill in the details below and we'll reach out to confirm your delivery schedule.</p>

            {isSubmitted ? (
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-10 text-center animate-bounce-in">
                <CheckCircle className="w-16 h-16 text-white mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Order Received!</h3>
                <p className="text-blue-100">Our team will call you within 15 minutes to confirm.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-blue-100 mb-1">Customer Name</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-blue-700 border-none rounded-xl px-4 py-3 text-white placeholder-blue-300 focus:ring-2 focus:ring-white transition-all"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-blue-100 mb-1">Phone Number</label>
                    <input
                      required
                      type="tel"
                      className="w-full bg-blue-700 border-none rounded-xl px-4 py-3 text-white placeholder-blue-300 focus:ring-2 focus:ring-white transition-all"
                      placeholder="+91 00000 00000"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-blue-100 mb-1">Delivery Address</label>
                  <textarea
                    required
                    rows={3}
                    className="w-full bg-blue-700 border-none rounded-xl px-4 py-3 text-white placeholder-blue-300 focus:ring-2 focus:ring-white transition-all"
                    placeholder="Detailed address with landmark"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-blue-100 mb-1">Water Case Size</label>
                    <select
                      className="w-full bg-blue-700 border-none rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-white transition-all appearance-none"
                      value={formData.product}
                      onChange={(e) => setFormData({...formData, product: e.target.value})}
                    >
                      {PRODUCTS.map(p => (
                        <option key={p.id} value={p.id} className="text-blue-900">{p.name} (₹{p.price})</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-blue-100 mb-1">Number of Cases</label>
                    <input
                      required
                      type="number"
                      min="1"
                      className="w-full bg-blue-700 border-none rounded-xl px-4 py-3 text-white placeholder-blue-300 focus:ring-2 focus:ring-white transition-all"
                      value={formData.quantity}
                      onChange={(e) => setFormData({...formData, quantity: parseInt(e.target.value)})}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-white text-blue-700 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all flex items-center justify-center gap-2 shadow-xl"
                >
                  Confirm Order <Send className="w-5 h-5" />
                </button>
              </form>
            )}
          </div>

          {/* Image Side */}
          <div className="hidden lg:block lg:w-2/5 relative">
            <img
              src="https://images.unsplash.com/photo-1523362628744-0c1001502dc2?auto=format&fit=crop&q=80&w=800"
              alt="Water cases"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-blue-900/20"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderForm;
