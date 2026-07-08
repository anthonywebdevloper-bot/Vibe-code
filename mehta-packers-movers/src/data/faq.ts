export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    id: 1,
    question: 'How much does shifting cost?',
    answer: 'The cost depends on various factors like distance, volume of goods, type of items, and additional services required. We provide free quotes based on your specific requirements.',
  },
  {
    id: 2,
    question: 'Is insurance available?',
    answer: 'Yes, we provide comprehensive insurance coverage for all your belongings during transit. Our insurance covers damages, loss, and theft.',
  },
  {
    id: 3,
    question: 'How long does relocation take?',
    answer: 'The duration depends on the distance and volume of goods. Local moves typically take 1-2 days, while intercity moves can take 3-7 days depending on the distance.',
  },
  {
    id: 4,
    question: 'Do you provide packing materials?',
    answer: 'Yes, we provide high-quality packing materials including boxes, bubble wrap, packing paper, and protective covers at no additional cost.',
  },
  {
    id: 5,
    question: 'Can I track my shipment?',
    answer: 'Absolutely! We provide GPS tracking for all our vehicles. You can track your shipment in real-time through our tracking system.',
  },
  {
    id: 6,
    question: 'What items do you not move?',
    answer: 'We do not transport hazardous materials, perishable goods, plants, pets, or illegal items. Please inform us about any special items during the survey.',
  },
  {
    id: 7,
    question: 'Do you offer storage services?',
    answer: 'Yes, we have secure warehousing facilities for both short-term and long-term storage needs with 24/7 security and climate control.',
  },
  {
    id: 8,
    question: 'How do I book your services?',
    answer: 'You can book our services by calling us, filling out our online quote form, or through WhatsApp. We also offer free on-site surveys for accurate quotes.',
  },
];
