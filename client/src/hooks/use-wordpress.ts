import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

const WORDPRESS_BASE_URL = (import.meta as any)?.env?.VITE_WORDPRESS_API_URL as string | undefined;

function candidateBases(): string[] {
  const bases: string[] = [];
  if (WORDPRESS_BASE_URL && typeof WORDPRESS_BASE_URL === 'string') {
    bases.push(WORDPRESS_BASE_URL);
  }
  
  // For production (hosted on GoDaddy), use absolute URL
  if (typeof window !== 'undefined' && window.location.hostname === '3qstechnologies.com') {
    bases.push('https://3qstechnologies.com/blogs/wp-json/wp/v2');
  }
  
  // Always include dev proxy path as a fallback for local dev
  bases.push('/wp-json/wp/v2');
  return Array.from(new Set(bases));
}

async function tryGet<T = unknown>(path: string, params?: any): Promise<T> {
  const bases = candidateBases();
  let lastError: any;
  for (const base of bases) {
    try {
      const response = await axios.get(`${base}${path}`, { params });
      return response.data as T;
    } catch (err: any) {
      lastError = err;
      // Try next candidate
      continue;
    }
  }
  throw lastError || new Error('All WordPress endpoints failed');
}

// WordPress API types
export interface WordPressPost {
  id: number;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  date: string;
  modified: string;
  slug: string;
  status: string;
  author: number;
  featured_media: number;
  categories: number[];
  tags: number[];
}

export interface WordPressPage {
  id: number;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  date: string;
  modified: string;
  slug: string;
  status: string;
  parent: number;
  menu_order: number;
}

export interface WordPressCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  count: number;
}

export interface WordPressMedia {
  id: number;
  title: { rendered: string };
  media_details: {
    file: string;
    width: number;
    height: number;
    sizes: Record<string, any>;
  };
  source_url: string;
  alt_text: string;
}

// WordPress hooks
export const useWordPressPosts = (params?: any) => {
  return useQuery({
    queryKey: ['wordpress', 'posts', params],
    queryFn: async () => {
      const data = await tryGet<any>('/posts', params);
      return Array.isArray(data) ? data : (data?.posts as WordPressPost[]) || [];
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useWordPressPost = (id: number) => {
  return useQuery({
    queryKey: ['wordpress', 'posts', id],
    queryFn: async () => {
      const data = await tryGet<any>(`/posts/${id}`);
      return (data?.post as WordPressPost) || (data as WordPressPost);
    },
    enabled: !!id,
  });
};

export const useWordPressPages = (params?: any) => {
  return useQuery({
    queryKey: ['wordpress', 'pages', params],
    queryFn: async () => {
      const data = await tryGet<any>('/pages', params);
      return Array.isArray(data) ? data : (data?.pages as WordPressPage[]) || [];
    },
    staleTime: 5 * 60 * 1000,
  });
};

export const useWordPressCategories = (params?: any) => {
  return useQuery({
    queryKey: ['wordpress', 'categories', params],
    queryFn: async () => {
      const data = await tryGet<any>('/categories', params);
      return Array.isArray(data) ? data : (data?.categories as WordPressCategory[]) || [];
    },
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useWordPressMedia = (params?: any) => {
  return useQuery({
    queryKey: ['wordpress', 'media', params],
    queryFn: async () => {
      const data = await tryGet<any>('/media', params);
      return Array.isArray(data) ? data : (data?.media as WordPressMedia[]) || [];
    },
    staleTime: 5 * 60 * 1000,
  });
};

export const useWordPressMediaItem = (id: number) => {
  return useQuery({
    queryKey: ['wordpress', 'media', id],
    queryFn: async () => {
      const data = await tryGet<any>(`/media/${id}`);
      return (data?.media as WordPressMedia) || (data as WordPressMedia);
    },
    enabled: !!id && id > 0,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

// Utility functions for WordPress content
export const stripHtmlTags = (html: string): string => {
  return html.replace(/<[^>]*>/g, '');
};

export const formatWordPressDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const getWordPressExcerpt = (post: WordPressPost, maxLength: number = 150): string => {
  const excerpt = stripHtmlTags(post.excerpt.rendered);
  if (excerpt.length <= maxLength) return excerpt;
  return excerpt.substring(0, maxLength).trim() + '...';
};

export const getWordPressContent = (post: WordPressPost): string => {
  return stripHtmlTags(post.content.rendered);
};
