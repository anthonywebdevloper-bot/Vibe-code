export interface Stat {
  id: number;
  number: string;
  label: string;
  icon: string;
}

export interface TrustBadge {
  id: number;
  label: string;
  icon: string;
}

export interface TrustFeature {
  id: number;
  title: string;
  icon: string;
}

export const stats: Stat[] = [
  {
    id: 1,
    number: '15+',
    label: 'Years Experience',
    icon: 'Award',
  },
  {
    id: 2,
    number: '10,000+',
    label: 'Happy Customers',
    icon: 'Smile',
  },
  {
    id: 3,
    number: '500+',
    label: 'Cities Covered',
    icon: 'Globe',
  },
  {
    id: 4,
    number: '4.9★',
    label: 'Customer Rating',
    icon: 'Star',
  },
];

export const trustBadges: TrustBadge[] = [
  { id: 1, label: 'GST Registered', icon: 'FileText' },
  { id: 2, label: 'Fully Insured', icon: 'Shield' },
  { id: 3, label: 'Professional Staff', icon: 'Users' },
  { id: 4, label: '24×7 Customer Support', icon: 'Headphones' },
];

export const trustFeatures: TrustFeature[] = [
  { id: 1, title: 'Professional Packers', icon: 'PackageCheck' },
  { id: 2, title: 'Affordable Pricing', icon: 'Tag' },
  { id: 3, title: 'Safe Transportation', icon: 'Truck' },
  { id: 4, title: 'GPS Tracking', icon: 'Navigation' },
  { id: 5, title: 'Insurance Support', icon: 'ShieldCheck' },
  { id: 6, title: 'No Hidden Charges', icon: 'XCircle' },
  { id: 7, title: 'On-Time Delivery', icon: 'Clock' },
  { id: 8, title: 'Customer Support', icon: 'Headphones' },
];
