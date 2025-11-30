import React, { useState, useMemo } from 'react';
import { useWordPressPosts, useWordPressCategories } from '../hooks/use-wordpress';
import { Button } from './ui/button';

interface BlogCategoryFilterProps {
  onCategoryChange: (categoryId: number | null) => void;
  className?: string;
}

export const BlogCategoryFilter: React.FC<BlogCategoryFilterProps> = ({
  onCategoryChange,
  className = '',
}) => {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  
  // Fetch all posts to calculate category counts
  const { data: allPosts } = useWordPressPosts({ per_page: 100 });
  
  // Fetch all categories
  const { data: categories } = useWordPressCategories();

  // Calculate category counts and get top 3 categories
  const categoryData = useMemo(() => {
    if (!allPosts || !categories) return { topCategories: [], totalPosts: 0 };

    const categoryCounts = new Map<number, number>();
    let totalPosts = 0;

    // Count posts in each category
    allPosts.forEach((post) => {
      totalPosts++;
      post.categories.forEach((categoryId) => {
        categoryCounts.set(categoryId, (categoryCounts.get(categoryId) || 0) + 1);
      });
    });

    // Get top 3 categories by post count
    const sortedCategories = Array.from(categoryCounts.entries())
      .sort(([, countA], [, countB]) => countB - countA)
      .slice(0, 3)
      .map(([categoryId, count]) => {
        const category = categories.find(cat => cat.id === categoryId);
        return category ? { ...category, postCount: count } : null;
      })
      .filter(Boolean);

    return {
      topCategories: sortedCategories,
      totalPosts,
    };
  }, [allPosts, categories]);

  const handleCategoryClick = (categoryId: number | null) => {
    setSelectedCategory(categoryId);
    onCategoryChange(categoryId);
  };

  if (!categories || categoryData.topCategories.length === 0) {
    return null;
  }

  return (
    <div className={`flex flex-wrap gap-4 justify-center ${className}`}>
      {/* All Categories Button */}
      <div className="relative">
        <Button
          variant={selectedCategory === null ? "default" : "outline"}
          className={`rounded-lg px-6 py-2 h-12 min-w-[97px] ${
            selectedCategory === null 
              ? "bg-white border border-black text-black" 
              : "bg-transparent border border-black text-black hover:bg-gray-50"
          }`}
          onClick={() => handleCategoryClick(null)}
        >
          <span className="text-sm font-medium">All</span>
        </Button>
        {/* Count Badge */}
        <div className="absolute -top-2 -right-2 bg-gray-300 rounded-full w-6 h-6 flex items-center justify-center">
          <span className="text-xs font-medium text-black">
            {categoryData.totalPosts}
          </span>
        </div>
      </div>

      {/* Top 3 Categories */}
      {categoryData.topCategories.map((category) => (
        <div key={category.id} className="relative">
          <Button
            variant={selectedCategory === category.id ? "default" : "outline"}
            className={`rounded-lg px-6 py-2 h-12 min-w-[244px] ${
              selectedCategory === category.id 
                ? "bg-white border border-black text-black" 
                : "bg-transparent border border-black text-black hover:bg-gray-50"
            }`}
            onClick={() => handleCategoryClick(category.id)}
          >
            <span className="text-sm font-medium">{category.name}</span>
          </Button>
          {/* Count Badge */}
          <div className="absolute -top-2 -right-2 bg-gray-300 rounded-full w-6 h-6 flex items-center justify-center">
            <span className="text-xs font-medium text-black">
              {category.postCount}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
