
import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const ContactUs: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Get In Touch</h2>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Have questions or want to place a bulk order? Our customer support team is here to help you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-blue-50 p-8 rounded-3xl text-center border border-blue-100 hover:shadow-lg transition-all group">
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Phone className="w-8 h-8 text-blue-600" />
            </div>
            <h4 className="text-xl font-bold text-blue-900 mb-2">Phone</h4>
            <p className="text-gray-600">{CONTACT_INFO.phone}</p>
          </div>

          <div className="bg-blue-50 p-8 rounded-3xl text-center border border-blue-100 hover:shadow-lg transition-all group">
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Mail className="w-8 h-8 text-blue-600" />
            </div>
            <h4 className="text-xl font-bold text-blue-900 mb-2">Email</h4>
            <p className="text-gray-600">{CONTACT_INFO.email}</p>
          </div>

          <div className="bg-blue-50 p-8 rounded-3xl text-center border border-blue-100 hover:shadow-lg transition-all group">
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <MapPin className="w-8 h-8 text-blue-600" />
            </div>
            <h4 className="text-xl font-bold text-blue-900 mb-2">Service Area</h4>
            <p className="text-gray-600">{CONTACT_INFO.serviceArea}</p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <a
            href={CONTACT_INFO.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-green-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-600 transition-all shadow-xl hover:shadow-green-200"
          >
            <MessageCircle className="w-6 h-6" />
            WhatsApp Order Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
