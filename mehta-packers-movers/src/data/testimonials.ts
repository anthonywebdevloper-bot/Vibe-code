export interface Testimonial {
  id: number;
  name: string;
  city: string;
  rating: number;
  review: string;
  image: string;
  date: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    city: 'Mumbai, Maharashtra',
    rating: 5,
    review: 'Excellent service! Mehta Packers & Movers handled our home relocation perfectly. All items arrived safely and on time. Highly recommended!',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    date: '2 weeks ago',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    city: 'Delhi, NCR',
    rating: 5,
    review: 'Professional team with great attention to detail. Our office relocation was completed without any hassle. Very satisfied with their service.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    date: '1 month ago',
  },
  {
    id: 3,
    name: 'Amit Patel',
    city: 'Bengaluru, Karnataka',
    rating: 5,
    review: 'Best movers in Bangalore! They packed all our household items carefully and delivered on time. The team was very professional and friendly.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    date: '3 weeks ago',
  },
  {
    id: 4,
    name: 'Sneha Reddy',
    city: 'Hyderabad, Telangana',
    rating: 5,
    review: 'I was worried about my car transportation, but Mehta Packers & Movers handled it perfectly. The car arrived in pristine condition. Thank you!',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    date: '2 months ago',
  },
  {
    id: 5,
    name: 'Vikram Singh',
    city: 'Pune, Maharashtra',
    rating: 5,
    review: 'Very affordable and reliable service. They provided packing materials and completed the move in record time. Will definitely use again.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    date: '1 week ago',
  },
  {
    id: 6,
    name: 'Anjali Mehta',
    city: 'Ahmedabad, Gujarat',
    rating: 5,
    review: 'The team was punctual, professional, and very careful with our belongings. The entire process was smooth and stress-free. Highly recommended!',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    date: '1 month ago',
  },
];
