export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  tags: string[];
  image: string;
  featured: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Building Scalable React Applications with Modern Architecture',
    excerpt: 'Learn how to structure React applications for scalability, maintainability, and performance. We\'ll explore modern patterns, state management, and architectural decisions.',
    content: 'Full content here...',
    date: 'Dec 15, 2024',
    readTime: '8 min read',
    tags: ['react', 'javascript', 'architecture'],
    image: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true
  },
  {
    id: '2',
    title: 'The Future of AI in Software Development',
    excerpt: 'Exploring how artificial intelligence is transforming the way we write, test, and deploy code. From AI-assisted development to automated testing.',
    content: 'Full content here...',
    date: 'Dec 10, 2024',
    readTime: '12 min read',
    tags: ['ai', 'machine-learning', 'future-tech'],
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true
  },
  {
    id: '3',
    title: 'Mastering TypeScript: Advanced Patterns and Best Practices',
    excerpt: 'Deep dive into TypeScript\'s advanced features including conditional types, mapped types, and utility types that will make your code more robust.',
    content: 'Full content here...',
    date: 'Dec 5, 2024',
    readTime: '10 min read',
    tags: ['typescript', 'javascript', 'programming'],
    image: 'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: false
  },
  {
    id: '4',
    title: 'Building Real-time Applications with WebSockets',
    excerpt: 'Learn how to implement real-time features in your web applications using WebSockets, Server-Sent Events, and modern real-time technologies.',
    content: 'Full content here...',
    date: 'Nov 28, 2024',
    readTime: '15 min read',
    tags: ['websockets', 'real-time', 'nodejs'],
    image: 'https://images.pexels.com/photos/5380664/pexels-photo-5380664.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: false
  },
  {
    id: '5',
    title: 'Docker and Kubernetes: A Practical Guide for Developers',
    excerpt: 'Containerization has revolutionized software deployment. Learn practical Docker and Kubernetes skills that every developer should know.',
    content: 'Full content here...',
    date: 'Nov 20, 2024',
    readTime: '20 min read',
    tags: ['docker', 'kubernetes', 'devops'],
    image: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: false
  },
  {
    id: '6',
    title: 'Web Performance Optimization: Beyond the Basics',
    excerpt: 'Advanced techniques for optimizing web performance including critical resource hints, service workers, and modern loading strategies.',
    content: 'Full content here...',
    date: 'Nov 15, 2024',
    readTime: '14 min read',
    tags: ['performance', 'web-development', 'optimization'],
    image: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true
  }
];