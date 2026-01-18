
export interface PropertyImage {
  id: string;
  url: string;
  category: 'Interior' | 'Exterior' | 'Drone' | 'Night';
  title: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  property: string;
  content: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  description: string;
  price: string;
  features: string[];
}

export interface OrderData {
  serviceId: string;
  address: string;
  preferredDate: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
}
