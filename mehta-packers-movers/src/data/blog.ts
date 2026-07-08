export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: '10 Essential Packing Tips for a Stress-Free Move',
    slug: 'packing-tips-stress-free-move',
    excerpt: 'Learn the best packing strategies to ensure your belongings arrive safely at your new home.',
    image: 'https://images.unsplash.com/photo-1576137442832-699106399a80?w=400&h=250&fit=crop',
    date: 'June 15, 2024',
    category: 'Packing Tips',
  },
  {
    id: 2,
    title: 'The Ultimate Moving Checklist: Don\'t Forget These!',
    slug: 'ultimate-moving-checklist',
    excerpt: 'A comprehensive checklist to help you stay organized before, during, and after your move.',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=250&fit=crop',
    date: 'June 8, 2024',
    category: 'Moving Guide',
  },
  {
    id: 3,
    title: 'House Shifting Guide: Step-by-Step Process',
    slug: 'house-shifting-guide',
    excerpt: 'Everything you need to know about house shifting, from planning to unpacking.',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=250&fit=crop',
    date: 'May 28, 2024',
    category: 'House Shifting',
  },
  {
    id: 4,
    title: 'Office Relocation: Minimizing Downtime',
    slug: 'office-relocation-minimizing-downtime',
    excerpt: 'Tips and strategies to ensure your office relocation is smooth and causes minimal disruption.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=250&fit=crop',
    date: 'May 20, 2024',
    category: 'Office Relocation',
  },
  {
    id: 5,
    title: 'Car Transport Guide: What You Need to Know',
    slug: 'car-transport-guide',
    excerpt: 'Essential information about car transportation services, safety measures, and what to expect.',
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=250&fit=crop',
    date: 'May 10, 2024',
    category: 'Car Transport',
  },
  {
    id: 6,
    title: 'How to Choose the Right Packers and Movers',
    slug: 'choose-right-packers-movers',
    excerpt: 'Key factors to consider when selecting a reliable and professional moving company.',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=250&fit=crop',
    date: 'April 25, 2024',
    category: 'Moving Tips',
  },
];
