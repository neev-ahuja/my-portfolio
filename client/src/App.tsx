import { Switch, Route, Link } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import CaseStudy from "@/pages/case-study";
import Contact from "@/pages/contact";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/case-study/:id" component={CaseStudy} />
      <Route path="/contact" component={Contact} />
      <Route path="/about" component={() => (
        <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
          <div className="text-center px-6">
            <h1 className="text-4xl font-serif mb-4">About Me</h1>
            <p className="text-muted-foreground max-w-md mx-auto leading-relaxed">
              I'm Neev, a developer who enjoys building clean, scalable, and user-focused software.
              I love turning ideas into functional digital products and continuously exploring better ways to solve problems.
            </p>
            <Link href="/" className="inline-block mt-8 text-primary hover:underline cursor-pointer">
              Back to Work
            </Link>
          </div>
        </div>

      )} />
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
