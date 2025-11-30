import { JSX } from "react";
import { useParams } from "wouter";
import { useWordPressPost, useWordPressCategories, useWordPressMediaItem } from "@/hooks/use-wordpress";
import { UnifiedNavigation } from "@/components/UnifiedNavigation";
import { UnifiedFooter } from "@/components/UnifiedFooter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Calendar, User, Tag } from "lucide-react";
import { formatWordPressDate, stripHtmlTags } from "@/hooks/use-wordpress";
import { Link } from "wouter";
import { scrollToTop } from "@/hooks/use-scroll-to-top";

export const BlogPost = (): JSX.Element => {
  const params = useParams();
  const postId = parseInt(params.id || "0", 10);

  const { data: post, isLoading: postLoading, error: postError } = useWordPressPost(postId);
  const { data: categories } = useWordPressCategories();
  const { data: featuredMedia, isLoading: mediaLoading } = useWordPressMediaItem(post?.featured_media || 0);

  const getImageUrl = () => {
    if (!featuredMedia) return null;
    
    // Try to get large size first, then full size, then source_url as fallback
    const sizes = featuredMedia.media_details?.sizes;
    if (sizes?.large?.source_url) {
      return sizes.large.source_url;
    }
    if (sizes?.full?.source_url) {
      return sizes.full.source_url;
    }
    return featuredMedia.source_url;
  };

  const imageUrl = getImageUrl();
  const altText = featuredMedia?.alt_text || stripHtmlTags(post?.title.rendered || '');

  if (postLoading) {
    return (
      <div className="bg-white w-full min-h-screen">
        <div className="bg-white w-full max-w-[1440px] mx-auto flex flex-col">
          <UnifiedNavigation />
          
          <main className="flex-1 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="mb-6">
                <Skeleton className="h-10 w-32" />
              </div>
              
              <Card>
                <CardHeader>
                  <Skeleton className="h-8 w-3/4 mb-4" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-64 w-full mb-6" />
                  <div className="space-y-3">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </main>
          
          <UnifiedFooter />
        </div>
      </div>
    );
  }

  if (postError || !post) {
    return (
      <div className="bg-white w-full min-h-screen">
        <div className="bg-white w-full max-w-[1440px] mx-auto flex flex-col">
          <UnifiedNavigation />
          
          <main className="flex-1 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="mb-6">
                <Link href="/blog" onClick={scrollToTop}>
                  <Button variant="outline" className="flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Blogs
                  </Button>
                </Link>
              </div>
              
              <Card>
                <CardContent className="pt-6">
                  <p className="text-center text-red-500">
                    Blog post not found. Please check the URL and try again.
                  </p>
                </CardContent>
              </Card>
            </div>
          </main>
          
          <UnifiedFooter />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white w-full min-h-screen">
      <div className="bg-white w-full max-w-[1440px] mx-auto flex flex-col">
        <UnifiedNavigation />
        
        <main className="flex-1 py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            <div className="mb-6">
              <Link href="/blog" onClick={scrollToTop}>
                <Button variant="outline" className="flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Back to Blogs
                </Button>
              </Link>
            </div>

            {/* Blog Post Card */}
            <Card className="overflow-hidden">
              {/* Featured Image */}
              {imageUrl && (
                <div className="w-full h-64 md:h-96 bg-gray-200 relative overflow-hidden">
                  {mediaLoading ? (
                    <Skeleton className="w-full h-full" />
                  ) : (
                    <img
                      src={imageUrl}
                      alt={altText}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              )}

              <CardHeader className="space-y-4">
                <CardTitle className="text-2xl md:text-3xl text-blue-600 leading-tight">
                  {stripHtmlTags(post.title.rendered)}
                </CardTitle>
                
                {/* Meta Information */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{formatWordPressDate(post.date)}</span>
                  </div>
                  
                  {post.categories && categories && (
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4" />
                      <div className="flex flex-wrap gap-1">
                        {post.categories.map((catId: number) => {
                          const category = categories.find(cat => cat.id === catId);
                          return category ? (
                            <Badge key={catId} variant="secondary" className="text-xs">
                              {category.name}
                            </Badge>
                          ) : null;
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </CardHeader>

              <CardContent>
                {/* Blog Content */}
                <div 
                  className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-blue-600 prose-strong:text-gray-900"
                  dangerouslySetInnerHTML={{ __html: post.content.rendered }}
                />
              </CardContent>
            </Card>
          </div>
        </main>
        
        <UnifiedFooter />
      </div>
    </div>
  );
};
