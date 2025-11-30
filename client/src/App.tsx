import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";
import NotFound from "@/pages/not-found";

// Import all page components
import { HomeDesktop } from "@/pages/HomeDesktop";
import { Services } from "@/pages/Services";
import { Industries } from "@/pages/Industries";
import { About } from "@/pages/About";
import { Contact } from "@/pages/Contact";
import { Blogs } from "@/pages/Blogs";
import { BlogPost } from "@/pages/BlogPost";

function Router() {
  // Enable scroll to top on route changes
  useScrollToTop();

  return (
    <Switch>
      {/* Home page */}
      <Route path="/" component={HomeDesktop} />
      
      {/* Services page */}
      <Route path="/services" component={Services} />
      
      {/* Industries page */}
      <Route path="/industries" component={Industries} />
      
      {/* About page */}
      <Route path="/about" component={About} />
      
      {/* Contact page */}
      <Route path="/contact" component={Contact} />
      
      {/* Blogs page */}
      <Route path="/blog" component={Blogs} />
      
      {/* Individual Blog Post page */}
      <Route path="/blog/:id" component={BlogPost} />
      
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
