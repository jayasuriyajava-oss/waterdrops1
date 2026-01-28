
import React from 'react';
import { Droplets, ShieldCheck, Zap, Truck } from 'lucide-react';
import { Product } from './types';

export const BUSINESS_NAME = "PureDrop Water Service";
export const TAGLINE = "Clean • Safe • Pure Drinking Water";

export const PRODUCTS: Product[] = [
  {
    id: "300ml-case",
    name: "300ml Water Case",
    size: "300ml",
    price: 112,
    bottlesPerCase: 90,
    image: "https://images.unsplash.com/photo-1559839914-17aae19cea9e?auto=format&fit=crop&q=80&w=600",
    description: "Compact and convenient small bottled drinking water in bulk."
  },
  {
    id: "500ml-case",
    name: "500ml Water Case",
    size: "500ml",
    price: 200,
    bottlesPerCase: 90,
    image: "https://images.unsplash.com/photo-1523362628744-0c1001502dc2?auto=format&fit=crop&q=80&w=600",
    description: "Standard medium-size bottled drinking water cases for all needs."
  }
];

export const FEATURES = [
  {
    title: "Safe & Purified",
    description: "Multi-stage filtration process for peak purity.",
    icon: <Droplets className="w-8 h-8 text-blue-600" />
  },
  {
    title: "Hygienic Process",
    description: "Automated bottling in a sterile environment.",
    icon: <ShieldCheck className="w-8 h-8 text-blue-600" />
  },
  {
    title: "Affordable Bulk",
    description: "Best market rates for high-volume orders.",
    icon: <Zap className="w-8 h-8 text-blue-600" />
  },
  {
    title: "Fast Delivery",
    description: "Same-day or next-day delivery to your doorstep.",
    icon: <Truck className="w-8 h-8 text-blue-600" />
  }
];

export const CONTACT_INFO = {
  phone: "+91 98765 43210",
  email: "orders@puredrop.in",
  serviceArea: "Greater Mumbai & Surrounding Regions",
  whatsapp: "https://wa.me/919876543210"
};
