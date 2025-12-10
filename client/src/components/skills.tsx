import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const skills = [
  {
    category: "Frontend",
    items: [
      "HTML/CSS",
      "JavaScript",
      "React",
      "Next.js",
      "Tailwind CSS"
    ]
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "MongoDB"
    ]
  },
  {
    category: "Tools",
    items: [
      "Git & GitHub",
      "Postman",
      "Docker"
    ]
  }
];


export function Skills() {
  return (
    <section className="mb-32">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="flex items-center gap-4 mb-12"
      >
        <span className="w-12 h-[1px] bg-border"></span>
        <span className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Skills & Tech</span>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {skills.map((group, index) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <h3 className="text-xl font-serif mb-6">{group.category}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span 
                  key={item}
                  className="px-3 py-1 text-sm border border-white/10 rounded-full text-muted-foreground hover:text-foreground hover:border-white/30 transition-colors cursor-default"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
