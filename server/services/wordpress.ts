import axios from 'axios';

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

class WordPressService {
  private baseUrl: string;
  private username: string;
  private password: string;

  constructor() {
    this.baseUrl = process.env.WORDPRESS_API_URL || '';
    this.username = process.env.WORDPRESS_USERNAME || '';
    this.password = process.env.WORDPRESS_APPLICATION_PASSWORD || '';
  }

  private getAuthHeader() {
    const credentials = Buffer.from(`${this.username}:${this.password}`).toString('base64');
    return `Basic ${credentials}`;
  }

  private async makeRequest<T>(endpoint: string, options: any = {}): Promise<T> {
    try {
      const response = await axios({
        url: `${this.baseUrl}${endpoint}`,
        method: options.method || 'GET',
        headers: {
          'Authorization': this.getAuthHeader(),
          'Content-Type': 'application/json',
          ...options.headers,
        },
        data: options.data,
        params: options.params,
      });
      return response.data;
    } catch (error: any) {
      console.error('WordPress API Error:', error.response?.data || error.message);
      throw new Error(`WordPress API Error: ${error.response?.data?.message || error.message}`);
    }
  }

  // Posts
  async getPosts(params: any = {}): Promise<WordPressPost[]> {
    return this.makeRequest<WordPressPost[]>('/posts', { params });
  }

  async getPost(id: number): Promise<WordPressPost> {
    return this.makeRequest<WordPressPost>(`/posts/${id}`);
  }

  async createPost(postData: Partial<WordPressPost>): Promise<WordPressPost> {
    return this.makeRequest<WordPressPost>('/posts', {
      method: 'POST',
      data: postData,
    });
  }

  async updatePost(id: number, postData: Partial<WordPressPost>): Promise<WordPressPost> {
    return this.makeRequest<WordPressPost>(`/posts/${id}`, {
      method: 'PUT',
      data: postData,
    });
  }

  async deletePost(id: number): Promise<boolean> {
    await this.makeRequest(`/posts/${id}`, { method: 'DELETE' });
    return true;
  }

  // Pages
  async getPages(params: any = {}): Promise<WordPressPage[]> {
    return this.makeRequest<WordPressPage[]>('/pages', { params });
  }

  async getPage(id: number): Promise<WordPressPage> {
    return this.makeRequest<WordPressPage>(`/pages/${id}`);
  }

  async createPage(pageData: Partial<WordPressPage>): Promise<WordPressPage> {
    return this.makeRequest<WordPressPage>('/pages', {
      method: 'POST',
      data: pageData,
    });
  }

  async updatePage(id: number, pageData: Partial<WordPressPage>): Promise<WordPressPage> {
    return this.makeRequest<WordPressPage>(`/pages/${id}`, {
      method: 'PUT',
      data: pageData,
    });
  }

  // Categories
  async getCategories(params: any = {}): Promise<WordPressCategory[]> {
    return this.makeRequest<WordPressCategory[]>('/categories', { params });
  }

  async getCategory(id: number): Promise<WordPressCategory> {
    return this.makeRequest<WordPressCategory>(`/categories/${id}`);
  }

  async createCategory(categoryData: Partial<WordPressCategory>): Promise<WordPressCategory> {
    return this.makeRequest<WordPressCategory>('/categories', {
      method: 'POST',
      data: categoryData,
    });
  }

  // Media
  async getMedia(params: any = {}): Promise<WordPressMedia[]> {
    return this.makeRequest<WordPressMedia[]>('/media', { params });
  }

  async getMediaItem(id: number): Promise<WordPressMedia> {
    return this.makeRequest<WordPressMedia>(`/media/${id}`);
  }

  async uploadMedia(file: Buffer, filename: string, mimeType: string): Promise<WordPressMedia> {
    const formData = new FormData();
    formData.append('file', new Blob([file], { type: mimeType }), filename);

    return this.makeRequest<WordPressMedia>('/media', {
      method: 'POST',
      data: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  }

  // Custom endpoints for your business
  async getServices(): Promise<any[]> {
    // This would be custom post type 'services' if you create it in WordPress
    return this.makeRequest<any[]>('/services');
  }

  async getIndustries(): Promise<any[]> {
    // This would be custom post type 'industries' if you create it in WordPress
    return this.makeRequest<any[]>('/industries');
  }

  async getBlogs(): Promise<WordPressPost[]> {
    return this.getPosts({ per_page: 10, status: 'publish' });
  }
}

export const wordpressService = new WordPressService();
