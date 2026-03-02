/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUpRight, 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  ChevronDown,
  Menu,
  X,
  Code,
  Palette,
  Layers
} from 'lucide-react';

const projects = [
  {
    title: "Lumina Dashboard",
    category: "Product Design",
    image: "https://picsum.photos/seed/lumina/1200/800",
    link: "#"
  },
  {
    title: "Aether OS",
    category: "System Architecture",
    image: "https://picsum.photos/seed/aether/1200/800",
    link: "#"
  },
  {
    title: "Nexus Protocol",
    category: "Web3 Development",
    image: "https://picsum.photos/seed/nexus/1200/800",
    link: "#"
  },
  {
    title: "Vanguard UI",
    category: "Design System",
    image: "https://picsum.photos/seed/vanguard/1200/800",
    link: "#"
  }
];

const Nav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-4 glass' : 'py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-serif italic tracking-tighter"
        >
          Aura.
        </motion.div>
        
        <div className="hidden md:flex items-center gap-12">
          {['Work', 'About', 'Contact'].map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-white/60 hover:text-white transition-colors uppercase tracking-widest"
            >
              {item}
            </motion.a>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-6 py-2 rounded-full border border-white/20 hover:bg-white hover:text-black transition-all duration-300 text-sm"
          >
            Let's Talk
          </motion.button>
        </div>

        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {['Work', 'About', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-serif italic"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="min-h-screen flex flex-col justify-center px-6 pt-32 pb-20 relative overflow-hidden">
    <div className="max-w-7xl mx-auto w-full relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-sm uppercase tracking-[0.3em] text-white/40 mb-6 block">Creative Technologist</span>
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif italic leading-[0.9] text-gradient mb-8">
          Crafting digital <br />
          <span className="not-italic font-sans font-light">experiences.</span>
        </h1>
        <p className="max-w-xl text-lg md:text-xl text-white/50 font-light leading-relaxed mb-12">
          Specializing in the intersection of design and technology to build products that feel as good as they look.
        </p>
        <div className="flex flex-wrap gap-6">
          <button className="px-8 py-4 bg-white text-black rounded-full font-medium flex items-center gap-2 hover:scale-105 transition-transform">
            View Work <ArrowUpRight size={20} />
          </button>
          <div className="flex items-center gap-6 px-4">
            <a href="#" className="text-white/40 hover:text-white transition-colors"><Github size={24} /></a>
            <a href="#" className="text-white/40 hover:text-white transition-colors"><Linkedin size={24} /></a>
            <a href="#" className="text-white/40 hover:text-white transition-colors"><Mail size={24} /></a>
          </div>
        </div>
      </motion.div>
    </div>
    
    {/* Decorative Elements */}
    <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] -z-10" />
    <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] bg-white/5 rounded-full blur-[100px] -z-10" />
  </section>
);

interface ProjectCardProps {
  project: typeof projects[0];
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-zinc-900"
  >
    <img 
      src={project.image} 
      alt={project.title}
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
      referrerPolicy="no-referrer"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="absolute bottom-0 left-0 p-8 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
      <span className="text-xs uppercase tracking-widest text-white/60 mb-2 block">{project.category}</span>
      <h3 className="text-2xl font-serif italic mb-4">{project.title}</h3>
      <a href={project.link} className="inline-flex items-center gap-2 text-sm font-medium border-b border-white/20 pb-1 hover:border-white transition-colors">
        View Project <ExternalLink size={14} />
      </a>
    </div>
  </motion.div>
);

const Work = () => (
  <section id="work" className="py-32 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-20">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-white/40 mb-4 block">Selected Works</span>
          <h2 className="text-4xl md:text-5xl font-serif italic">Portfolio</h2>
        </div>
        <div className="hidden md:block text-white/40 text-sm uppercase tracking-widest">
          (04) Projects
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, i) => (
          <ProjectCard key={i} project={project} index={i} />
        ))}
      </div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-32 px-6 bg-zinc-950">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="aspect-square rounded-3xl overflow-hidden relative"
      >
        <img 
          src="https://picsum.photos/seed/profile/800/800" 
          alt="Profile" 
          className="w-full h-full object-cover grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl" />
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <span className="text-xs uppercase tracking-[0.3em] text-white/40 mb-4 block">The Story</span>
        <h2 className="text-4xl md:text-5xl font-serif italic mb-8">Driven by design, <br />defined by code.</h2>
        <p className="text-lg text-white/60 font-light leading-relaxed mb-8">
          With over 8 years of experience in the digital space, I've worked with startups and Fortune 500 companies to create meaningful digital products. My approach is rooted in minimalism and functional aesthetics.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-white/10">
          <div>
            <Palette className="mb-4 text-white/40" size={24} />
            <h4 className="font-medium mb-2">Design</h4>
            <p className="text-sm text-white/40">UI/UX, Branding, Motion Design</p>
          </div>
          <div>
            <Code className="mb-4 text-white/40" size={24} />
            <h4 className="font-medium mb-2">Development</h4>
            <p className="text-sm text-white/40">React, TypeScript, Node.js</p>
          </div>
          <div>
            <Layers className="mb-4 text-white/40" size={24} />
            <h4 className="font-medium mb-2">Strategy</h4>
            <p className="text-sm text-white/40">Product Design, User Research</p>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="py-32 px-6 relative overflow-hidden">
    <div className="max-w-7xl mx-auto text-center relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif italic mb-12">Let's create <br />something great.</h2>
        <p className="text-xl text-white/50 mb-12 max-w-2xl mx-auto">
          Currently available for freelance projects and collaborations.
        </p>
        <a 
          href="mailto:hello@aura.design" 
          className="inline-block text-2xl md:text-4xl font-light border-b-2 border-white/20 pb-2 hover:border-white transition-all duration-300"
        >
          hello@aura.design
        </a>
      </motion.div>
    </div>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-[150px] -z-10" />
  </section>
);

const Footer = () => (
  <footer className="py-12 px-6 border-t border-white/5">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="text-sm text-white/40">
        © 2024 Aura Design Studio. All rights reserved.
      </div>
      <div className="flex gap-8 text-sm uppercase tracking-widest text-white/40">
        <a href="#" className="hover:text-white transition-colors">Twitter</a>
        <a href="#" className="hover:text-white transition-colors">Instagram</a>
        <a href="#" className="hover:text-white transition-colors">Dribbble</a>
      </div>
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="p-3 rounded-full border border-white/10 hover:bg-white/5 transition-colors"
      >
        <ChevronDown className="rotate-180" size={20} />
      </button>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-white selection:text-black">
      <Nav />
      <main>
        <Hero />
        <Work />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
