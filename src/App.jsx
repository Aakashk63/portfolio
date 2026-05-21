import React, { useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight, Mail, Code, Zap, Monitor, Video, Layout } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20">
        {/* Placeholder for 3D element or particles */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent rounded-full filter blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600 rounded-full filter blur-[120px]"></div>
      </div>
      
      <div className="z-10 text-center px-4 max-w-5xl">
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-bebas text-6xl md:text-8xl lg:text-9xl tracking-wider text-white mb-6"
        >
          CREATIVE DEVELOPER <br/> <span className="text-accent">&</span> VIDEO EDITOR
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-sora text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10"
        >
          Building futuristic digital experiences through code, AI, and cinematic visuals.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <button className="bg-accent hover:bg-orange-600 text-white font-sora py-3 px-8 rounded-full transition-all flex items-center gap-2 hover-glow">
            View Projects <ChevronRight size={18} />
          </button>
          <button className="glass-panel text-white font-sora py-3 px-8 rounded-full hover:bg-white/10 transition-all">
            Hire Me
          </button>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative">
      <motion.div 
        initial={{ opacity: 0, rotateX: 45 }}
        whileInView={{ opacity: 1, rotateX: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass-panel rounded-3xl p-8 md:p-16 transform-gpu"
        style={{ perspective: '1000px' }}
      >
        <h2 className="font-bebas text-5xl md:text-7xl text-accent mb-8">WHO AM I</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <p className="font-sora text-gray-300 text-lg leading-relaxed mb-6">
              I am a Creative Technologist, bridging the gap between cutting-edge AI development, sleek UI/UX design, and cinematic video editing.
            </p>
            <p className="font-sora text-gray-400 leading-relaxed">
              My mission is to craft immersive digital experiences that not only function flawlessly but also captivate and engage users on a profound level.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {[
              { label: 'Projects Completed', value: '50+' },
              { label: 'Happy Clients', value: '30+' },
              { label: 'Years Experience', value: '5+' },
              { label: 'Technologies', value: '15+' },
            ].map((stat, i) => (
              <div key={i} className="glass-panel p-6 rounded-2xl text-center hover-glow">
                <div className="font-bebas text-4xl text-white mb-2">{stat.value}</div>
                <div className="font-sora text-sm text-accent">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const Skills = () => {
  const skills = [
    { name: 'Python', level: 90 },
    { name: 'AI/LLMs', level: 85 },
    { name: 'FlutterFlow', level: 80 },
    { name: 'n8n Automation', level: 75 },
    { name: 'After Effects', level: 95 },
    { name: 'Premiere Pro', level: 90 },
    { name: 'UI/UX Design', level: 85 },
    { name: 'Blender', level: 70 },
  ];

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <h2 className="font-bebas text-5xl md:text-7xl text-white mb-16 text-center">CORE SKILLS</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skills.map((skill, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="glass-panel p-6 rounded-2xl hover-glow group"
          >
            <div className="flex justify-between font-sora text-white mb-4">
              <span>{skill.name}</span>
              <span className="text-accent">{skill.level}%</span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
                className="bg-accent h-full rounded-full shadow-[0_0_10px_#ff5a1f]"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    { title: 'AI Resume Screening System', desc: 'Automated candidate filtering using LLMs.', tech: 'Python, React, OpenAI' },
    { title: 'Healthcare AI Scheduler', desc: 'Smart appointment booking with n8n.', tech: 'n8n, Node.js, React' },
    { title: 'CredEase Finance App', desc: 'Modern UI for personal finance management.', tech: 'FlutterFlow, Firebase' },
    { title: 'RAG PDF QA System', desc: 'Chat with documents instantly.', tech: 'Python, LangChain, Pinecone' },
  ];

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <h2 className="font-bebas text-5xl md:text-7xl text-white mb-16 text-center">FEATURED <span className="text-accent">PROJECTS</span></h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {projects.map((project, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="glass-panel rounded-3xl overflow-hidden group cursor-pointer"
          >
            <div className="h-64 bg-gray-800 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] to-transparent z-10" />
              {/* Image placeholder */}
              <div className="w-full h-full bg-gray-700 flex items-center justify-center font-sora text-gray-500 group-hover:scale-110 transition-transform duration-700">
                Project Preview Image
              </div>
            </div>
            <div className="p-8 relative z-20 -mt-12">
              <h3 className="font-bebas text-3xl text-white mb-2 group-hover:text-accent transition-colors">{project.title}</h3>
              <p className="font-sora text-gray-400 mb-4">{project.desc}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.split(', ').map((t, idx) => (
                  <span key={idx} className="text-xs font-sora bg-white/10 px-3 py-1 rounded-full text-gray-300">{t}</span>
                ))}
              </div>
              <button className="text-accent font-sora text-sm flex items-center gap-1 hover:text-white transition-colors">
                View Project <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { icon: <Code size={32} />, title: 'AI Development', desc: 'Custom LLMs, RAG systems, and AI agents.' },
    { icon: <Zap size={32} />, title: 'Automation', desc: 'n8n and Zapier workflows to save hours.' },
    { icon: <Layout size={32} />, title: 'UI/UX Design', desc: 'Premium, futuristic web interfaces.' },
    { icon: <Video size={32} />, title: 'Video Editing', desc: 'Cinematic and engaging video content.' },
  ];

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <h2 className="font-bebas text-5xl md:text-7xl text-white mb-16 text-center">SERVICES</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel p-8 rounded-2xl hover-glow text-center group"
          >
            <div className="text-accent mb-6 flex justify-center group-hover:scale-110 transition-transform">{service.icon}</div>
            <h3 className="font-bebas text-2xl text-white mb-4">{service.title}</h3>
            <p className="font-sora text-gray-400 text-sm">{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section className="py-24 px-6 md:px-12 max-w-4xl mx-auto text-center relative">
      <div className="absolute inset-0 z-0 flex justify-center items-center opacity-10">
        <div className="w-full h-64 bg-accent rounded-full filter blur-[150px]"></div>
      </div>
      <div className="relative z-10 glass-panel p-12 rounded-3xl">
        <h2 className="font-bebas text-5xl md:text-7xl text-white mb-6">INITIATE <span className="text-accent">CONTACT</span></h2>
        <p className="font-sora text-gray-400 mb-10">Ready to build something futuristic together?</p>
        
        <form className="flex flex-col gap-6 mb-10 text-left">
          <input type="text" placeholder="Your Name" className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white font-sora focus:outline-none focus:border-accent transition-colors" />
          <input type="email" placeholder="Your Email" className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white font-sora focus:outline-none focus:border-accent transition-colors" />
          <textarea placeholder="Your Message" rows="4" className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white font-sora focus:outline-none focus:border-accent transition-colors resize-none"></textarea>
          <button type="button" className="bg-accent hover:bg-orange-600 text-white font-sora py-4 rounded-xl transition-all hover-glow uppercase font-bold tracking-wider">
            Send Transmission
          </button>
        </form>
        
        <div className="flex justify-center gap-6">
          <a href="#" className="p-3 bg-white/5 rounded-full text-white hover:text-accent hover:bg-white/10 transition-all">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>
          <a href="#" className="p-3 bg-white/5 rounded-full text-white hover:text-accent hover:bg-white/10 transition-all">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a href="#" className="p-3 bg-white/5 rounded-full text-white hover:text-accent hover:bg-white/10 transition-all">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
            </svg>
          </a>
          <a href="#" className="p-3 bg-white/5 rounded-full text-white hover:text-accent hover:bg-white/10 transition-all"><Mail size={24} /></a>
        </div>
      </div>
    </section>
  );
};

const App = () => {
  return (
    <div className="bg-[#0d0d0d] min-h-screen text-white selection:bg-accent selection:text-white">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Services />
      <Contact />
      
      <footer className="py-8 text-center border-t border-white/5">
        <p className="font-sora text-gray-600 text-sm">© {new Date().getFullYear()} Creative Technologist. All systems operational.</p>
      </footer>
    </div>
  );
};

export default App;
