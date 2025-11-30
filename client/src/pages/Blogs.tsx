import { JSX, useState } from "react";
import { WordPressContent } from "@/components/wordpress/WordPressContent";
import { BlogCategoryFilter } from "@/components/BlogCategoryFilter";
import { UnifiedNavigation } from "@/components/UnifiedNavigation";
import { UnifiedFooter } from "@/components/UnifiedFooter";

export const Blogs = (): JSX.Element => {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  return (
    <div className="bg-white w-full min-h-screen">
      <div className="bg-white w-full max-w-[1440px] mx-auto flex flex-col">
        <UnifiedNavigation />
        
        {/* Hero Section */}
        <section className="w-full py-8 sm:py-12 lg:py-20">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                   <h1 className="text-center text-2xl sm:text-3xl lg:text-4xl xl:text-[40px] font-bold leading-tight lg:leading-[120%]">
                     <span className="text-black">
                       Expert
                     </span>{" "}
                     <span className="text-[#0848C8]">
                       Knowledge
                     </span>
                     <br />
                     <span className="text-black">
                       At Your Fingertips
                     </span>
                   </h1>
                   
                   <p className="mt-6 text-lg text-gray-600 max-w-2xl">
                     Stay updated with the latest insights, trends, and best practices in software development, 
                     digital marketing, and business technology solutions.
                   </p>
          </div>
        </section>

        {/* Category Filter Section */}
        <section className="w-full pt-2 pb-4 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <BlogCategoryFilter 
              onCategoryChange={setSelectedCategory}
              className="mb-4"
            />
          </div>
        </section>
        
        {/* Blog Content Section (WordPress) */}
        <section className="w-full py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <WordPressContent
              contentType="posts"
              limit={12}
              categoryId={selectedCategory}
              showExcerpt={true}
              showDate={true}
              showCategories={true}
              className=""
            />
          </div>
        </section>
        
        <UnifiedFooter />
      </div>
    </div>
  );
};