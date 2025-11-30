import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Calendar, User, Clock, ArrowRight } from 'lucide-react';

interface GoDaddyBlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  featuredImage?: string;
  categories: string[];
  readTime: string;
  slug: string;
}

interface GoDaddyBlogProps {
  limit?: number;
  showExcerpt?: boolean;
  showDate?: boolean;
  showCategories?: boolean;
  showAuthor?: boolean;
  showReadTime?: boolean;
  className?: string;
}

export const GoDaddyBlog: React.FC<GoDaddyBlogProps> = ({
  limit = 6,
  showExcerpt = true,
  showDate = true,
  showCategories = true,
  showAuthor = true,
  showReadTime = true,
  className
}) => {
  const [posts, setPosts] = useState<GoDaddyBlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchGoDaddyPosts();
  }, [limit]);

  const fetchGoDaddyPosts = async () => {
    try {
      setLoading(true);
      setError(null);

      // GoDaddy Website Builder Blog API endpoint
      // Replace with your actual GoDaddy blog API endpoint
      const response = await fetch(`/api/godaddy/blog/posts?limit=${limit}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch blog posts');
      }

      const data = await response.json();
      setPosts(data.posts || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load blog posts');
      console.error('Error fetching GoDaddy blog posts:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handlePostClick = (slug: string) => {
    // Navigate to GoDaddy blog post page
    window.open(`/blog/${slug}`, '_blank');
  };

  if (loading) {
    return (
      <div className={`space-y-6 ${className}`}>
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="h-3 bg-gray-200 rounded"></div>
                <div className="h-3 bg-gray-200 rounded w-5/6"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Card className={className}>
        <CardContent className="pt-6">
          <div className="text-center text-red-600">
            <p>Failed to load blog posts: {error}</p>
            <Button 
              onClick={fetchGoDaddyPosts}
              variant="outline" 
              className="mt-4"
            >
              Try Again
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (posts.length === 0) {
    return (
      <Card className={className}>
        <CardContent className="pt-6">
          <div className="text-center text-gray-500">
            <p>No blog posts available at the moment.</p>
            <p className="text-sm mt-2">Check back later for new content!</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {posts.map((post) => (
        <Card 
          key={post.id} 
          className="hover:shadow-lg transition-shadow duration-300 cursor-pointer group"
          onClick={() => handlePostClick(post.slug)}
        >
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <CardTitle className="text-xl font-semibold text-gray-900 group-hover:text-[#0848C8] transition-colors">
                  {post.title}
                </CardTitle>
                
                <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-gray-600">
                  {showDate && (
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(post.publishedAt)}</span>
                    </div>
                  )}
                  
                  {showAuthor && (
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                  )}
                  
                  {showReadTime && (
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  )}
                </div>
              </div>
              
              {post.featuredImage && (
                <div className="w-20 h-20 flex-shrink-0">
                  <img 
                    src={post.featuredImage} 
                    alt={post.title}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              )}
            </div>
          </CardHeader>
          
          <CardContent>
            {showExcerpt && (
              <CardDescription className="text-gray-600 leading-relaxed">
                {post.excerpt}
              </CardDescription>
            )}
            
            {showCategories && post.categories.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {post.categories.map((category, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {category}
                  </Badge>
                ))}
              </div>
            )}
            
            <div className="flex items-center justify-between mt-6">
              <Button 
                variant="ghost" 
                size="sm"
                className="text-[#0848C8] hover:text-[#0739A8] group-hover:translate-x-1 transition-transform"
              >
                Read More
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
