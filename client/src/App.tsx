import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";

import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Navbar from "@/components/navbar";
import CustomCursor from "@/components/cursor";
import Footer from "@/components/footer";

import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Work from "@/components/projects";
import About from "@/components/about";
import Detail from "@/components/about-me";
import Contact from "@/components/contact";
import Projects from "@/pages/project";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/work" component={Work} />
      <Route path="/about" component={About} />
      <Route path="/about-me" component={Detail} />
      <Route path="/contact" component={Contact} />
      <Route path="/projects" component={Projects} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className="cursor-none">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <CustomCursor />
          <Navbar />

          {/* Scroll Progress Bar */}
          <motion.div
            className="fixed top-17 left-0 right-0 h-1 bg-linear-to-r from-purple-500 via-cyan-500 to-blue-500 origin-left z-50 shadow-lg shadow-purple-500/20"
            style={{ scaleX }}
          />

          <Toaster />
          <Router />
          <Footer />
        </TooltipProvider>
      </QueryClientProvider>
    </div>
  );
}

export default App;
