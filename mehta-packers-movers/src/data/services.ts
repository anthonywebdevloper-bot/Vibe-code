export interface Service {
  id: number;
  name: string;
  description: string;
  icon: string;
  slug: string;
}

export const services: Service[] = [
  {
    id: 1,
    name: 'Home Relocation',
    description: 'Professional home shifting services with safe packing and timely delivery across India.',
    icon: 'Home',
    slug: 'home-relocation',
  },
  {
    id: 2,
    name: 'Office Relocation',
    description: 'Complete office shifting solutions with minimal downtime and maximum efficiency.',
    icon: 'Building2',
    slug: 'office-relocation',
  },
  {
    id: 3,
    name: 'Local Shifting',
    description: 'Fast and affordable local shifting services within the same city.',
    icon: 'MapPin',
    slug: 'local-shifting',
  },
  {
    id: 4,
    name: 'Intercity Shifting',
    description: 'Reliable intercity relocation services with GPS tracking and insurance.',
    icon: 'Globe2',
    slug: 'intercity-shifting',
  },
  {
    id: 5,
    name: 'Car Transportation',
    description: 'Safe and secure car transportation services across India with full insurance.',
    icon: 'Car',
    slug: 'car-transportation',
  },
  {
    id: 6,
    name: 'Bike Transportation',
    description: 'Professional bike transportation services with protective packing.',
    icon: 'Bike',
    slug: 'bike-transportation',
  },
  {
    id: 7,
    name: 'Packing Services',
    description: 'Expert packing services using high-quality materials for maximum protection.',
    icon: 'Package',
    slug: 'packing-services',
  },
  {
    id: 8,
    name: 'Loading & Unloading',
    description: 'Professional loading and unloading services with trained staff and equipment.',
    icon: 'Truck',
    slug: 'loading-unloading',
  },
  {
    id: 9,
    name: 'Storage & Warehousing',
    description: 'Secure storage and warehousing facilities for short-term and long-term needs.',
    icon: 'Warehouse',
    slug: 'storage-warehousing',
  },
];

export const quickServices = [
  'Home Shifting',
  'Office Relocation',
  'Car Transport',
  'Bike Transport',
  'Packing Services',
  'Storage Solutions',
];
