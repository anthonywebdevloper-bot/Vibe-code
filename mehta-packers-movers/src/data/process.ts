export interface ProcessStep {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export const processSteps: ProcessStep[] = [
  {
    id: 1,
    title: 'Book Your Move',
    description: 'Contact us via phone, WhatsApp, or our online form to schedule your move.',
    icon: 'Calendar',
  },
  {
    id: 2,
    title: 'Free Survey',
    description: 'Our expert team visits your location to assess your requirements and provide an accurate quote.',
    icon: 'Eye',
  },
  {
    id: 3,
    title: 'Packing',
    description: 'Professional packing using high-quality materials to ensure maximum protection of your belongings.',
    icon: 'Package',
  },
  {
    id: 4,
    title: 'Loading',
    description: 'Careful loading of packed items into our specialized moving trucks with proper securing.',
    icon: 'Truck',
  },
  {
    id: 5,
    title: 'Transportation',
    description: 'Safe transportation with GPS tracking and real-time monitoring throughout the journey.',
    icon: 'Navigation',
  },
  {
    id: 6,
    title: 'Safe Delivery',
    description: 'Timely delivery at your destination with the same care and professionalism.',
    icon: 'CheckCircle',
  },
  {
    id: 7,
    title: 'Unpacking',
    description: 'Optional unpacking and arrangement services to help you settle in quickly.',
    icon: 'Box',
  },
];
