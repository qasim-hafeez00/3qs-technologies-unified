import React from 'react';
import { useWordPressPosts, useWordPressPages, useWordPressCategories } from '../../hooks/use-wordpress';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Skeleton } from '../ui/skeleton';
import { formatWordPressDate, getWordPressExcerpt, stripHtmlTags } from '../../hooks/use-wordpress';
import { BlogPostCard } from './BlogPostCard';

interface WordPressContentProps {
  contentType: 'posts' | 'pages';
  limit?: number;
  categoryId?: number;
  showExcerpt?: boolean;
  showDate?: boolean;
  showCategories?: boolean;
  className?: string;
}

export const WordPressContent: React.FC<WordPressContentProps> = ({
  contentType,
  limit = 6,
  categoryId,
  showExcerpt = true,
  showDate = true,
  showCategories = true,
  className,
}) => {
  const { data: posts, isLoading: postsLoading, error: postsError } = useWordPressPosts({
    per_page: limit,
    categories: categoryId,
    status: 'publish',
  });

  const { data: pages, isLoading: pagesLoading, error: pagesError } = useWordPressPages({
    per_page: limit,
    status: 'publish',
  });

  const { data: categories } = useWordPressCategories();

  const isLoading = contentType === 'posts' ? postsLoading : pagesLoading;
  const error = contentType === 'posts' ? postsError : pagesError;
  // Ensure we only attempt to map arrays; WordPress REST returns arrays for list endpoints
  const content = contentType === 'posts' ? posts : pages;

  if (isLoading) {
    return (
      <div className={className}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: limit }).map((_, index) => (
            <Card key={index}>
              <CardHeader>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-20 w-full" />
                <div className="mt-4 flex gap-2">
                  <Skeleton className="h-6 w-16" />
                  <Skeleton className="h-6 w-20" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={className}>
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-red-500">
              Failed to load {contentType}. Please try again later.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!Array.isArray(content) || content.length === 0) {
    return (
      <div className={className}>
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-gray-500">
              No {contentType} found.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {content.map((item) => (
          contentType === 'posts' ? (
            <BlogPostCard
              key={item.id}
              post={item as any}
              categories={categories}
              showExcerpt={showExcerpt}
              showDate={showDate}
              showCategories={showCategories}
            />
          ) : (
            <Card key={item.id} className="h-full flex flex-col">
              <CardHeader>
                <CardTitle className="line-clamp-2">
                  {stripHtmlTags(item.title.rendered)}
                </CardTitle>
                {showDate && (
                  <CardDescription>
                    {formatWordPressDate(item.date)}
                  </CardDescription>
                )}
              </CardHeader>
              
              <CardContent className="flex-1 flex flex-col">
                {showExcerpt && (
                  <p className="text-sm text-gray-600 mb-4 flex-1">
                    {stripHtmlTags(item.excerpt.rendered).substring(0, 120) + '...'}
                  </p>
                )}
                
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full">
                    Read More
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        ))}
      </div>
    </div>
  );
};

// Individual post/page component
interface WordPressPostProps {
  postId: number;
  showContent?: boolean;
  showExcerpt?: boolean;
  showDate?: boolean;
  showCategories?: boolean;
  className?: string;
}

export const WordPressPost: React.FC<WordPressPostProps> = ({
  postId,
  showContent = false,
  showExcerpt = true,
  showDate = true,
  showCategories = true,
  className,
}) => {
  const { data: post, isLoading, error } = useWordPressPost(postId);
  const { data: categories } = useWordPressCategories();

  if (isLoading) {
    return (
      <div className={className}>
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-32 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className={className}>
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-red-500">
              Failed to load post. Please try again later.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <article className={className}>
      <Card>
        <CardHeader>
          <CardTitle>{stripHtmlTags(post.title.rendered)}</CardTitle>
          {showDate && (
            <CardDescription>
              Published on {formatWordPressDate(post.date)}
            </CardDescription>
          )}
        </CardHeader>
        
        <CardContent>
          {showExcerpt && (
            <div className="mb-4">
              <p className="text-gray-600">
                {getWordPressExcerpt(post, 200)}
              </p>
            </div>
          )}
          
          {showContent && (
            <div 
              className="prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content.rendered }}
            />
          )}
          
          {showCategories && categories && (
            <div className="mt-4 flex flex-wrap gap-2">
              {post.categories?.map((catId) => {
                const category = categories.find(cat => cat.id === catId);
                return category ? (
                  <Badge key={catId} variant="secondary">
                    {category.name}
                  </Badge>
                ) : null;
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </article>
  );
};
