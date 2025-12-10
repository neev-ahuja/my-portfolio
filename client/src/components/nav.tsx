import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function Nav() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Work" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 backdrop-blur-sm"
    >
      <Link href="/" className="text-xl font-serif font-medium tracking-tight hover:opacity-70 transition-opacity">
        Neev Ahuja
      </Link>

      <div className="flex gap-8">
        {links.map((link) => (
          <Link 
            key={link.href} 
            href={link.href}
            className={cn(
              "text-sm font-medium transition-colors cursor-pointer",
              location === link.href ? "text-primary" : "text-muted-foreground hover:text-primary"
            )}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </motion.nav>
  );
}
