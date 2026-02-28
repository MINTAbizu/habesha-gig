export interface User {
  id: string;
  name: string;
  email: string;
  role: 'freelancer' | 'client' | 'admin';
  avatar?: string;
  bio?: string;
  location?: string;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  budget: number;
  type: 'fixed' | 'hourly';
  category: string;
  postedAt: string;
  skills: string[];
  client: {
    name: string;
    verified: boolean;
  };
}

export interface Freelancer {
  id: string;
  name: string;
  title: string;
  rating: number;
  reviewCount: number;
  skills: string[];
  hourlyRate: number;
  avatar: string;
  location: string;
}