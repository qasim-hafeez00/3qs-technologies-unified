import React from 'react';
import { Link } from 'wouter';
import { WordPressPost } from '../../hooks/use-wordpress';
import { useWordPressMediaItem } from '../../hooks/use-wordpress';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Skeleton } from '../ui/skeleton';
import { formatWordPressDate, getWordPressExcerpt, stripHtmlTags } from '../../hooks/use-wordpress';
import { scrollToTop } from '../../hooks/use-scroll-to-top';

interface BlogPostCardProps {
  post: WordPressPost;
  categories?: Array<{ id: number; name: string; slug: string; description: string; count: number }>;
  showExcerpt?: boolean;
  showDate?: boolean;
  showCategories?: boolean;
  className?: string;
}

export const BlogPostCard: React.FC<BlogPostCardProps> = ({
  post,
  categories = [],
  showExcerpt = true,
  showDate = true,
  showCategories = true,
  className = '',
}) => {
  const { data: featuredMedia, isLoading: mediaLoading } = useWordPressMediaItem(post.featured_media);

  const getImageUrl = () => {
    if (!featuredMedia) return null;
    
    // Try to get medium size first, then full size, then source_url as fallback
    const sizes = featuredMedia.media_details?.sizes;
    if (sizes?.medium?.source_url) {
      return sizes.medium.source_url;
    }
    if (sizes?.full?.source_url) {
      return sizes.full.source_url;
    }
    return featuredMedia.source_url;
  };

  const imageUrl = getImageUrl();
  const altText = featuredMedia?.alt_text || stripHtmlTags(post.title.rendered);

  return (
    <Card className={`h-full flex flex-col overflow-hidden ${className}`}>
      {/* Featured Image */}
      <div className="w-full h-48 bg-gray-200 relative overflow-hidden">
        {mediaLoading ? (
          <Skeleton className="w-full h-full" />
        ) : imageUrl ? (
          <img
            src={imageUrl}
            alt={altText}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            onError={(e) => {
              // Hide image if it fails to load
              e.currentTarget.style.display = 'none';
            }}
          />
        ) : (
          // Fallback placeholder when no featured image
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
            <div className="text-center text-gray-500">
              <svg className="w-12 h-12 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
              </svg>
              <p className="text-sm">No Image</p>
            </div>
          </div>
        )}
      </div>

      <CardHeader className="flex-1 flex flex-col">
        <CardTitle className="line-clamp-2 text-lg leading-tight text-blue-600">
          {stripHtmlTags(post.title.rendered)}
        </CardTitle>
        {showDate && (
          <CardDescription className="text-sm">
            {formatWordPressDate(post.date)}
          </CardDescription>
        )}
      </CardHeader>
      
      <CardContent className="flex flex-col flex-1">
        {showExcerpt && (
          <p className="text-sm text-gray-600 mb-4 flex-1 line-clamp-3">
            {getWordPressExcerpt(post, 120)}
          </p>
        )}
        
        <div className="space-y-3">
          {showCategories && categories.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {post.categories?.slice(0, 3).map((catId: number) => {
                const category = categories.find(cat => cat.id === catId);
                return category ? (
                  <Badge key={catId} variant="secondary" className="text-xs">
                    {category.name}
                  </Badge>
                ) : null;
              })}
            </div>
          )}
          
          <Link href={`/blog/${post.id}`} onClick={scrollToTop}>
            <Button variant="outline" size="sm" className="w-full">
              Read More →
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};
