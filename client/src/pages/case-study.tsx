import { Nav } from "@/components/nav";
import { motion } from "framer-motion";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import { Link, useRoute } from "wouter";
import textureBg from "@assets/generated_images/abstract_dark_grain_texture_background.png";
import ecommerceImg from "@assets/generated_images/ecommerce.png";
import herSaheliImg from "@assets/generated_images/her-saheli.png";
import chessGameImg from "@assets/generated_images/chess-game-next.png";
import vehicleRentalImg from "@assets/generated_images/vehicle-rental.png";

interface Project {
  title: string;
  category: string;
  year: string;
  role: string;
  description: string;
  image: string;
  challenge: string;
  solution: string;
  github: string;
  live?: string;
}

const projects: Record<string, Project> = {
  "ecommerce": {
    title: "E-Commerce Application",
    category: "Full-Stack • Web App",
    year: "2025",
    role: "Full-Stack Developer",
    description:
      "A modern full-stack e-commerce platform built with Spring Boot and React. Features secure JWT authentication, real-time Razorpay payments, order tracking, and a responsive product browsing experience.",
    image: ecommerceImg,
    challenge:
      "Most e-commerce templates lack real production features such as secure authentication, scalable backend architecture, or integrated payment gateways.",
    solution:
      "Designed a complete end-to-end system with Spring Boot as a robust backend, React + Redux for an interactive UI, JWT-based security, Razorpay for payments, and PostgreSQL for reliable persistence.",
    github: "https://github.com/neev-ahuja/ecommerce-springboot-react"
  },
  "her-saheli": {
    title: "Her Saheli",
    category: "Health & Wellness • Mobile App",
    year: "2025",
    role: "Product Designer & Frontend Developer",
    description:
      "A period and wellness tracking app built with React Native, designed for a diverse audience with adaptive modes including regular cycle tracking, pregnancy, and menopause. Her Saheli focuses on accessibility, personalized insights, and intuitive health analytics.",
    image: herSaheliImg,
    challenge:
      "Most period-tracking apps fail to accurately support users with non-standard cycles or different life stages such as pregnancy or menopause, resulting in generic and unreliable predictions.",
    solution:
      "Created a mode-adaptive experience that changes predictions, UI states, insights, and notifications based on the user's chosen life stage. Leveraging React Native ensures a smooth cross-platform experience with fast interactions and a clean, inclusive design.",
    github: "https://github.com/neev-ahuja/her-saheli-app"
  },
  "chess-game-next": {
    title: "Chess Game",
    category: "Gaming • Web App",
    year: "2025",
    role: "Frontend & Game Logic Developer",
    description:
      "A modern Chess Game built with Next.js, featuring classic two-player gameplay, AI opponent powered by Stockfish, real-time multiplayer using Socket.io, and a clean, intuitive interface. The game follows standard chess rules and offers adjustable AI difficulty levels.",
    image: chessGameImg,
    challenge:
      "Creating a seamless chess experience on the web requires precise move validation, efficient board state handling, and real-time gameplay synchronization for both PvP and AI matches.",
    solution:
      "Implemented Chess.js for accurate rule enforcement, integrated Stockfish for AI difficulty levels, and used Socket.io for real-time multiplayer. The UI was built with TailwindCSS and Next.js App Router to ensure fast rendering and a smooth gameplay flow.",
    github: "https://github.com/neev-ahuja/chess-game-next",
    live: "https://chess-game-next-ashen.vercel.app/"
  },
  "vehicle-rental": {
    title: "Vehicle Rental",
    category: "Full Stack • Web App",
    year: "2025",
    role: "Full Stack Developer",
    description:
      "A comprehensive vehicle rental platform facilitating seamless booking and fleet management. The system allows users to browse available vehicles, manage bookings, and process payments, while admins can track inventory and maintenance schedules in real-time.",
    image: vehicleRentalImg,
    challenge:
      "Traditional manual booking systems often lead to double-bookings, inventory tracking errors, and inefficient document verification processes, causing operational bottlenecks.",
    solution:
      "Built a robust digital solution featuring automated booking workflows, conflict-free calendar scheduling, and an integrated dashboard for fleet tracking. The platform streamlines the entire rental lifecycle from reservation to return.",
    github: "https://github.com/neev-ahuja/vehicle-rental"
  }
};

export default function CaseStudy() {
  const [match, params] = useRoute("/case-study/:id");
  const project = params && projects[params.id as keyof typeof projects];

  if (!project) return <div>Project not found</div>;

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <div
        className="fixed inset-0 opacity-20 pointer-events-none z-0 mix-blend-overlay"
        style={{
          backgroundImage: `url(${textureBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />

      <Nav />

      <main className="relative z-10 pt-32 pb-20">
        {/* Header */}
        <div className="px-6 md:px-12 max-w-7xl mx-auto mb-12">
          <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group cursor-pointer">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Work
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif mb-6">{project.title}</h1>
            <div className="flex gap-4">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm uppercase tracking-wider hover:text-primary transition-colors border border-border/50 px-4 py-2 rounded-full hover:border-primary/50">
                  <Github className="w-4 h-4" /> Code
                </a>
              )}
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm uppercase tracking-wider hover:text-primary transition-colors border border-border/50 px-4 py-2 rounded-full hover:border-primary/50">
                  <ExternalLink className="w-4 h-4" /> Live Demo
                </a>
              )}
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm md:text-base text-muted-foreground border-t border-b border-border/20 py-6">
              <div>
                <span className="block text-xs uppercase tracking-widest opacity-60 mb-1">Role</span>
                {project.role}
              </div>
              <div>
                <span className="block text-xs uppercase tracking-widest opacity-60 mb-1">Year</span>
                {project.year}
              </div>
              <div>
                <span className="block text-xs uppercase tracking-widest opacity-60 mb-1">Category</span>
                {project.category}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full aspect-video bg-secondary overflow-hidden mb-24"
        >
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
        </motion.div>

        {/* Content */}
        <div className="px-6 md:px-12 max-w-4xl mx-auto space-y-24">
          <section>
            <h2 className="text-2xl font-serif mb-6">The Overview</h2>
            <p className="text-lg md:text-xl leading-relaxed text-muted-foreground">
              {project.description}
            </p>
          </section>

          <div className="grid md:grid-cols-2 gap-12">
            <section>
              <h3 className="text-xl font-serif mb-4">The Challenge</h3>
              <p className="leading-relaxed text-muted-foreground">
                {project.challenge}
              </p>
            </section>
            <section>
              <h3 className="text-xl font-serif mb-4">The Solution</h3>
              <p className="leading-relaxed text-muted-foreground">
                {project.solution}
              </p>
            </section>
          </div>

          <section className="bg-card p-12 rounded-lg border border-white/5">
            <h3 className="text-xl font-serif mb-8 text-center">Design Process Gallery</h3>
            <div className="grid grid-cols-2 gap-4 opacity-50">
              <div className="aspect-square bg-secondary/50 rounded flex items-center justify-center text-xs">Wireframes</div>
              <div className="aspect-square bg-secondary/50 rounded flex items-center justify-center text-xs">User Testing</div>
              <div className="aspect-square bg-secondary/50 rounded flex items-center justify-center text-xs">Typography</div>
              <div className="aspect-square bg-secondary/50 rounded flex items-center justify-center text-xs">Components</div>
            </div>
            <p className="text-center text-xs text-muted-foreground mt-4 italic">Detailed process assets coming soon.</p>
          </section>
        </div>

        {/* Next Project Nav */}
        <div className="mt-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-border/20 pt-12 flex justify-between items-center">
          <Link href="/" className="text-2xl font-serif hover:opacity-70 transition-opacity cursor-pointer">
            Next Project &rarr;
          </Link>
        </div>
      </main >
    </div >
  );
}
