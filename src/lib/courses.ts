
export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  provider: {
    name: string;
    url: string;
  };
  image: string;
  duration: string;
  level: string;
  rating: number;
  reviewCount: number;
  price: string;
  currency: string;
  startDate?: string;
}

const courses: Course[] = [
  {
    id: '1',
    slug: 'advanced-nextjs-seo',
    title: 'Advanced Next.js for SEO and Performance',
    description: 'Master Server-Side Rendering (SSR), Structured Data, and Core Web Vitals optimization with Next.js App Router. Build high-performance web applications that rank well on Google.',
    provider: {
      name: 'TechAcademy',
      url: 'https://techacademy.example.com'
    },
    image: 'https://placehold.co/1200x630/png?text=Next.js+SEO+Course',
    duration: '6 weeks',
    level: 'Advanced',
    rating: 4.8,
    reviewCount: 124,
    price: '199.99',
    currency: 'USD',
    startDate: '2023-11-15'
  },
  {
    id: '2',
    slug: 'react-fundamentals',
    title: 'React Fundamentals: Zero to Hero',
    description: 'Learn React from scratch. Components, Hooks, State Management, and more. Perfect for beginners who want to start their web development journey.',
    provider: {
      name: 'CodeMasters',
      url: 'https://codemasters.example.com'
    },
    image: 'https://placehold.co/1200x630/png?text=React+Fundamentals',
    duration: '4 weeks',
    level: 'Beginner',
    rating: 4.9,
    reviewCount: 89,
    price: '99.99',
    currency: 'USD',
    startDate: '2023-12-01'
  }
];

export async function getCourseBySlug(slug: string): Promise<Course | null> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 100));
  return courses.find((course) => course.slug === slug) || null;
}

export async function getCourses(): Promise<Course[]> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 100));
  return courses;
}
