
import { PropertyImage, Testimonial, ServicePackage } from './types';

export const PORTFOLIO_IMAGES: PropertyImage[] = [
  { id: '1', url: 'https://picsum.photos/id/101/1200/800', category: 'Interior', title: 'Minimalist Penthouse Living' },
  { id: '2', url: 'https://picsum.photos/id/102/1200/800', category: 'Exterior', title: 'Glass Mansion Estate' },
  { id: '3', url: 'https://picsum.photos/id/103/1200/800', category: 'Drone', title: 'Coastal Cliff Property' },
  { id: '4', url: 'https://picsum.photos/id/104/1200/800', category: 'Night', title: 'Illuminated Garden Terrace' },
  { id: '5', url: 'https://picsum.photos/id/106/1200/800', category: 'Interior', title: 'Classic European Suite' },
  { id: '6', url: 'https://picsum.photos/id/107/1200/800', category: 'Exterior', title: 'Modern Brutalist Villa' },
  { id: '7', url: 'https://picsum.photos/id/108/1200/800', category: 'Drone', title: 'Vineyard Valley View' },
  { id: '8', url: 'https://picsum.photos/id/109/1200/800', category: 'Night', title: 'City Skyline Penthouse' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Arben Krasniqi',
    role: 'Luxury Broker',
    property: 'Beverly Hills Estate',
    content: "LuxeLens transformed my listing. The attention to detail and lighting brought in three full-cash offers within 48 hours."
  },
  {
    id: '2',
    name: 'Drita Berisha',
    role: 'Property Developer',
    property: 'Arbana Heights',
    content: "Their drone work is unparalleled. They didn't just take photos; they told the story of the architecture and its place in the neighborhood."
  },
  {
    id: '3',
    name: 'Luan Gashi',
    role: 'Interior Designer',
    property: 'Dardania Residence',
    content: "As a designer, I'm picky about lighting and texture. LuxeLens is the only team I trust to capture my work accurately and beautifully."
  }
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'classic',
    name: 'Classic Collection',
    description: 'Ideal for premium property listings that require high-quality daylight photography.',
    price: '€599',
    features: [
      '25 Professional HDR Photos',
      'Advanced Retouching',
      '24-Hour Delivery',
      'Dedicated Property Website'
    ]
  },
  {
    id: 'estate',
    name: 'Estate Collection',
    description: 'Our most popular package for large properties and comprehensive marketing needs.',
    price: '€999',
    features: [
      '40 Professional HDR Photos',
      'Drone Photography (5 Aerial Shots)',
      '3D Virtual Tour',
      '48-Hour Delivery'
    ]
  },
  {
    id: 'platinum',
    name: 'Platinum Signature',
    description: 'The ultimate visual package for flagship listings and high-end property portfolios.',
    price: '€1,899',
    features: [
      '60 Photos (Including Night & Twilight)',
      'Cinematic Video Tour',
      'Drone Video Coverage',
      'Social Media Teaser Clips'
    ]
  }
];
