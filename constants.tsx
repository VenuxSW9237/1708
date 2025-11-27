import { Product, Service, Testimonial } from './types';
import { Box, Printer, Stamp, Briefcase, Flag, Image as ImageIcon, Layers, Gift } from 'lucide-react';

export const CATEGORIES = [
  "All",
  "Gift Boxes",
  "Paper Bags",
  "Business Cards",
  "Custom Packaging",
  "Flyers",
  "Banners"
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Luxury Rigid Gift Box',
    category: 'Gift Boxes',
    priceStart: 4.50,
    description: 'Premium rigid boxes with magnetic closure, perfect for luxury retail and corporate gifting.',
    image: 'https://picsum.photos/600/600?random=1',
    rating: 4.9,
    reviews: 124
  },
  {
    id: '2',
    name: 'Eco-Friendly Kraft Bag',
    category: 'Paper Bags',
    priceStart: 0.85,
    description: 'Sustainable kraft paper bags with twisted handles. 100% recyclable and durable.',
    image: 'https://picsum.photos/600/600?random=2',
    rating: 4.7,
    reviews: 89
  },
  {
    id: '3',
    name: 'Matte Business Cards',
    category: 'Business Cards',
    priceStart: 0.15,
    description: 'Soft-touch matte finish business cards on heavy 400gsm cardstock.',
    image: 'https://picsum.photos/600/600?random=3',
    rating: 4.8,
    reviews: 210
  },
  {
    id: '4',
    name: 'Custom Product Sleeve',
    category: 'Custom Packaging',
    priceStart: 1.20,
    description: 'Wrap-around sleeves for boxes or food containers. Full color printing available.',
    image: 'https://picsum.photos/600/600?random=4',
    rating: 4.6,
    reviews: 56
  },
  {
    id: '5',
    name: 'Event Roll-up Banner',
    category: 'Banners',
    priceStart: 85.00,
    description: 'Portable retractable banner stands with high-resolution printing.',
    image: 'https://picsum.photos/600/600?random=5',
    rating: 4.9,
    reviews: 42
  },
  {
    id: '6',
    name: 'Die-Cut Stickers',
    category: 'Promotional Items',
    priceStart: 0.10,
    description: 'Custom shape vinyl stickers, waterproof and UV resistant options.',
    image: 'https://picsum.photos/600/600?random=6',
    rating: 4.8,
    reviews: 315
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Custom Packaging Design',
    description: 'Our expert team creates structural and graphic designs tailored to your brand identity.',
    icon: 'Box'
  },
  {
    id: 's2',
    title: 'Commercial Printing',
    description: 'High-volume offset and digital printing for brochures, flyers, and corporate stationery.',
    icon: 'Printer'
  },
  {
    id: 's3',
    title: 'Branding & Identity',
    description: 'Logo design and complete visual identity packages to make your brand stand out.',
    icon: 'Stamp'
  },
  {
    id: 's4',
    title: 'Corporate Gifting',
    description: 'End-to-end fulfillment for corporate gift boxes and promotional merchandise.',
    icon: 'Gift'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Johnson',
    role: 'Marketing Director',
    company: 'Bloom Cosmetics',
    content: '1704avenue transformed our unboxing experience. The quality of the rigid boxes is unmatched.',
    avatar: 'https://picsum.photos/100/100?random=10'
  },
  {
    id: 't2',
    name: 'Michael Chen',
    role: 'Founder',
    company: 'TechFlow',
    content: 'Fast turnaround and excellent customer service. They helped us meet a tight deadline for our launch.',
    avatar: 'https://picsum.photos/100/100?random=11'
  },
  {
    id: 't3',
    name: 'Jessica Williams',
    role: 'Event Planner',
    company: 'Elite Events',
    content: 'The banners and signage for our expo were vibrant and sturdy. Highly recommend their services.',
    avatar: 'https://picsum.photos/100/100?random=12'
  }
];

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Products', path: '/products' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];