import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";

interface CaseCardProps {
  id: string;
  title: string;
  category: string;
  image: string;
  index: number;
}

export function CaseCard({ id, title, category, image, index }: CaseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative cursor-pointer"
    >
      <Link href={`/case-study/${id}`}>
        <div className="block">
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-secondary mb-4">
            <motion.img
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
              src={image}
              alt={title}
              className="object-cover w-full h-full"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
          </div>
          
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-2xl font-serif mb-1 group-hover:text-muted-foreground transition-colors">{title}</h3>
              <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">{category}</p>
            </div>
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-y-2 group-hover:translate-y-0">
              <ArrowUpRight className="w-6 h-6" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
