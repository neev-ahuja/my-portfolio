import { Nav } from "@/components/nav";
import { CaseCard } from "@/components/case-card";
import { Skills } from "@/components/skills";
import { motion } from "framer-motion";
import textureBg from "@assets/generated_images/abstract_dark_grain_texture_background.png";
import ecommerceImg from "@assets/generated_images/ecommerce.png";
import herSaheliImg from "@assets/generated_images/her-saheli.png";
import chessGameImg from "@assets/generated_images/chess-game-next.png";
import vehicleRentalImg from "@assets/generated_images/vehicle-rental.png";
const projects = [
  {
    id: "ecommerce",
    title: "Ecommerce",
    category: "Ecommerce • Web App",
    image: ecommerceImg
  },
  {
    id: "her-saheli",
    title: "Her Saheli",
    category: "HealthCare • Mobile App",
    image: herSaheliImg
  },
  {
    id: "chess-game-next",
    title: "Chess Game",
    category: "Chess • Web App",
    image: chessGameImg
  },
  {
    id: "vehicle-rental",
    title: "Vehicle Rental",
    category: "Vehicle • Web App",
    image: vehicleRentalImg
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Background Texture */}
      <div
        className="fixed inset-0 opacity-20 pointer-events-none z-0 mix-blend-overlay"
        style={{
          backgroundImage: `url(${textureBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />

      <Nav />

      <main className="relative z-10 px-6 md:px-12 pt-32 pb-20 max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="mb-32 md:mb-48">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif leading-[1.1] max-w-4xl"
          >
            I build digital products that combine <span className="italic text-muted-foreground">clarity</span> with <span className="italic text-muted-foreground">craft</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed"
          >
            Hi, I'm Neev. A developer focused on building clean, scalable, and intuitive software. I enjoy creating seamless user experiences and crafting systems that work beautifully behind the scenes.
          </motion.p>
        </section>


        {/* Selected Work */}
        <section>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-12"
          >
            <span className="w-12 h-[1px] bg-border"></span>
            <span className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Selected Work</span>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
            {projects.map((project, index) => (
              <CaseCard
                key={project.id}
                index={index}
                {...project}
              />
            ))}
          </div>
        </section>
        <div className="mt-32 mb-32">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-serif mb-12 max-w-2xl"
          >
            Beyond the code, I focus on the <span className="text-muted-foreground italic">impact</span>.
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Design",
                desc: "Crafting intuitive interfaces that delight users and elevate brands.",
                delay: 0
              },
              {
                title: "Development",
                desc: "Building robust, scalable applications with modern tech stacks.",
                delay: 0.1
              },
              {
                title: "Strategy",
                desc: "Turning complex problems into simple, effective digital solutions.",
                delay: 0.2
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: item.delay }}
                className="group p-8 rounded-2xl border border-white/5 bg-secondary/20 hover:bg-secondary/40 transition-colors duration-300"
              >
                <div className="mb-4 w-12 h-1 bg-primary/40 group-hover:bg-primary transition-colors"></div>
                <h3 className="text-xl font-serif mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
        {/* Skills Section */}
        <Skills />
      </main>

      <footer className="relative z-10 px-6 md:px-12 py-12 border-t border-border/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-muted-foreground text-sm">
          <p>© 2024 Neev Ahuja. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="https://github.com/neev-ahuja" className="hover:text-primary transition-colors">Github</a>
            <a href="https://www.linkedin.com/in/neev-ahuja-94b742327/" className="hover:text-primary transition-colors">LinkedIn</a>
            <a href="https://leetcode.com/u/neevahuja/" className="hover:text-primary transition-colors">LeetCode</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
