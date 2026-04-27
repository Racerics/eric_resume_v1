import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import {
  Brain, Cpu, Database, Cloud, Code2, Bot,
  ArrowRight, ChevronDown, Menu, X, Check, Star,
  MessageCircle, Clock, Award, Users, Heart, Quote,
  Mail, MapPin, GraduationCap, Briefcase, Linkedin, ExternalLink
} from 'lucide-react';

// Grain Texture Overlay
const GrainOverlay = () => (
  <div className="grain-overlay" />
);

// Animated Section Wrapper
const AnimatedSection = ({ children, className = '', id = '' }: { children: React.ReactNode; className?: string; id?: string }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [80, 0, 0, -80]);

  return (
    <motion.section
      ref={ref}
      id={id}
      style={{ opacity, y }}
      className={className}
    >
      {children}
    </motion.section>
  );
};

// Glass Card Component
const GlassCard = ({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    whileHover={{ y: -8, scale: 1.02 }}
    className={`glass-card ${className}`}
  >
    {children}
  </motion.div>
);

// Hero Section
const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="hero min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 via-transparent to-amber-400/20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,215,0,0.1),transparent_50%)]" />

      {/* Floating Orbs */}
      <motion.div
        className="orb orb-1"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="orb orb-2"
        animate={{
          scale: [1.2, 1, 1.2],
          rotate: [360, 180, 0]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="orb orb-3"
        animate={{
          y: [-20, 20, -20],
          x: [10, -10, 10]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div style={{ y, opacity }} className="container relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >


          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Building Intelligent
            </motion.span>
            <motion.span
              className="block text-amber-950 font-black drop-shadow-[0_20px_40px_rgba(34,34,34,0.16)]"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              AI Systems
            </motion.span>
          </h1>

          <motion.p
            className="text-xl md:text-2xl text-slate-600 max-w-2xl mx-auto mb-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            AI Engineer specializing in Generative AI, LLMs, RAG pipelines, and production-grade AI systems that deliver measurable business impact.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <motion.button
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Projects
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            <motion.button
              className="btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get In Touch
            </motion.button>
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center gap-6 mt-12 text-sm text-slate-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <a href="mailto:racerics@gmail.com" className="flex items-center gap-2 hover:text-amber-600 transition-colors">
              <Mail className="w-4 h-4" />
              racerics@gmail.com
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              India
            </span>
            <a href="https://linkedin.com/in/eric-skariah-alexander/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-amber-600 transition-colors">
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8 text-amber-600" />
        </motion.div>
      </motion.div>
    </section>
  );
};

// About Section
const About = () => {
  const stats = [
    { value: '3+', label: 'Years AI Experience' },
    { value: '5+', label: 'AI Projects Delivered' },
    { value: '100+', label: 'Professionals Trained' },
    { value: '70%', label: 'Process Efficiency Gains' }
  ];

  return (
    <AnimatedSection id="about" className="py-32 relative">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-amber-200/40 to-yellow-200/40 p-1">
                <div className="w-full h-full rounded-3xl bg-white/80 flex items-center justify-center shadow-2xl shadow-yellow-200/30">
                  <div className="text-center p-8">
                    <div className="w-48 h-48 mx-auto mb-6 rounded-full bg-gradient-to-br from-amber-400 to-yellow-400 flex items-center justify-center shadow-xl shadow-amber-200/40">
                      <span className="text-6xl font-bold text-white">EA</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Eric Skariah Alexander</h3>
                    <p className="text-amber-600">AI Engineer</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-gradient-to-br from-amber-300 to-yellow-200 rounded-full blur-3xl opacity-30" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-gradient-to-br from-amber-200 to-amber-300 rounded-full blur-3xl opacity-30" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-amber-600 font-medium mb-4 block">About Me</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Passionate About Building <span className="gradient-text">Production-Grade</span> AI Systems
            </h2>
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
              AI Engineer specializing in Generative AI, Large Language Models (LLMs), and production-grade AI systems. Proven experience building real-world AI applications including NLP pipelines, forecasting engines, and intelligent automation systems.
            </p>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Strong focus on LLM integration, prompt engineering, retrieval-augmented generation (RAG), and scalable AI deployment using cloud and microservices architectures. Passionate about building AI products that deliver measurable business impact.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              {['Python', 'FastAPI', 'LangChain', 'PyTorch', 'RAG', 'LLM APIs'].map((skill) => (
                <motion.span
                  key={skill}
                  className="px-4 py-2 rounded-full glass-card text-sm"
                  whileHover={{ scale: 1.1 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">{stat.value}</div>
                  <div className="text-sm text-slate-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
};

// Services Section
const Services = () => {
  const services = [
    {
      icon: Brain,
      title: 'Generative AI & LLMs',
      description: 'Building intelligent systems using LLMs, prompt engineering, and AI agents for complex reasoning tasks.',
      tags: ['OpenAI', 'Claude API', 'Prompt Engineering', 'AI Agents']
    },
    {
      icon: Database,
      title: 'RAG Pipelines',
      description: 'Implementing retrieval-augmented generation systems with vector databases for context-aware AI.',
      tags: ['FAISS', 'Pinecone', 'Embeddings', 'Semantic Search']
    },
    {
      icon: Cpu,
      title: 'Machine Learning',
      description: 'Developing ML models for NLP, computer vision, and time series forecasting with production readiness.',
      tags: ['PyTorch', 'TensorFlow', 'NLP', 'Computer Vision']
    },
    {
      icon: Cloud,
      title: 'AI Deployment & MLOps',
      description: 'Deploying scalable AI systems using containerization, cloud platforms, and CI/CD pipelines.',
      tags: ['Docker', 'Kubernetes', 'AWS', 'GCP']
    },
    {
      icon: Bot,
      title: 'AI Chatbots & Automation',
      description: 'Building intelligent conversational agents and automation systems for business processes.',
      tags: ['NLP', 'Intent Classification', 'Automation', 'Integration']
    },
    {
      icon: Code2,
      title: 'Custom AI Solutions',
      description: 'Architecting end-to-end AI solutions tailored to specific business requirements and workflows.',
      tags: ['System Design', 'FastAPI', 'REST APIs', 'Microservices']
    }
  ];

  return (
    <AnimatedSection id="services" className="py-32 relative">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-amber-600 font-medium mb-4 block">What I Do</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            AI Services I <span className="gradient-text">Offer</span>
          </h2>
          <p className="text-slate-6600 text-lg max-w-2xl mx-auto">
            Comprehensive AI solutions tailored to transform your business operations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <GlassCard key={service.title} delay={index * 0.1} className="p-8 group">
              <motion.div
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
              >
                <service.icon className="w-7 h-7" />
              </motion.div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-slate-600 mb-6">{service.description}</p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span key={tag} className="text-xs px-3 py-1 rounded-full bg-amber-50 text-slate-600 border border-amber-200">
                    {tag}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

// Why Work With Me Section
const WhyWorkWithMe = () => {
  const reasons = [
    {
      icon: Award,
      title: 'Production-Grade Systems',
      description: 'Building AI systems designed for real-world deployment, not just prototypes.'
    },
    {
      icon: Cpu,
      title: 'Deep LLM Expertise',
      description: 'Specialized in RAG pipelines, prompt engineering, and LLM integration strategies.'
    },
    {
      icon: Users,
      title: 'Business Impact Focus',
      description: 'Measurable results: 70% efficiency gains, 18% cost reduction, 92% accuracy.'
    },
    {
      icon: GraduationCap,
      title: 'Strong Academic Background',
      description: 'MSc in Artificial Intelligence & Robotics from University of Hertfordshire, UK.'
    },
    {
      icon: Heart,
      title: 'Continuous Learning',
      description: 'Certified in Claude API, Google Generative AI, and AWS Solutions Architect.'
    },
    {
      icon: MessageCircle,
      title: 'Clear Communication',
      description: 'Technical excellence paired with ability to explain AI concepts to stakeholders.'
    }
  ];

  return (
    <AnimatedSection id="why-me" className="py-32 relative">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-amber-600 font-medium mb-4 block">Why Choose Me</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Work <span className="gradient-text">With Me</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <GlassCard key={reason.title} delay={index * 0.1} className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-amber-200/40 to-yellow-200/40 flex items-center justify-center">
                <reason.icon className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">{reason.title}</h3>
              <p className="text-slate-600">{reason.description}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

// Projects Section
const Projects = () => {
  const projects = [
    {
      title: 'Enterprise AI Knowledge Assistant',
      description: 'Production-ready AI SaaS platform enabling organizations to query internal documents using RAG and LLM-powered reasoning. Features multi-step reasoning AI agents, semantic search, and JWT authentication.',
      tech: ['Python', 'FastAPI', 'LangChain', 'FAISS', 'Claude API', 'Docker'],
      impact: '80%+ improvement in information retrieval efficiency'
    },
    {
      title: 'AI Resume Screening System',
      description: 'End-to-end AI-powered system for automated candidate evaluation using semantic matching with Sentence-BERT embeddings. Includes RESTful API for real-time integration.',
      tech: ['Python', 'FastAPI', 'Sentence-BERT', 'Transformers', 'Scikit-learn'],
      impact: '70% reduction in manual HR screening workload'
    },
    {
      title: 'Retail Forecasting AI Engine',
      description: 'Multi-model forecasting pipeline combining ARIMA, Prophet, and LSTM for demand prediction across stores and SKUs.',
      tech: ['Python', 'Pandas', 'Spark', 'ARIMA', 'LSTM', 'TensorFlow'],
      impact: '18% reduction in overstock costs'
    },
    {
      title: 'Computer Vision Quality Detection',
      description: 'CNN-based defect detection system for automated quality inspection in manufacturing environments.',
      tech: ['Python', 'OpenCV', 'CNN', 'TensorFlow', 'PyTorch'],
      impact: '92%+ detection accuracy in production'
    }
  ];

  return (
    <AnimatedSection id="projects" className="py-32 relative">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-amber-600 font-medium mb-4 block">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="gradient-text">AI Projects</span>
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Production-ready AI systems with measurable business impact
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <GlassCard key={project.title} delay={index * 0.1} className="p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-gradient-to-br from-amber-300 to-yellow-300 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" />
              <h3 className="text-xl font-bold mb-4">{project.title}</h3>
              <p className="text-slate-600 mb-6">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs px-3 py-1 rounded-full bg-amber-50 text-slate-600 border border-amber-200">{t}</span>
                ))}
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Check className="w-4 h-4 text-amber-600" />
                <span className="text-amber-600 font-medium">{project.impact}</span>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

// Process Section
const Process = () => {
  const steps = [
    {
      number: '01',
      title: 'Discovery',
      description: 'Understanding your business requirements, data landscape, and AI opportunities through in-depth consultation.'
    },
    {
      number: '02',
      title: 'Evaluation',
      description: 'Assessing existing systems, data quality, and technical feasibility for AI implementation.'
    },
    {
      number: '03',
      title: 'Architecture',
      description: 'Designing scalable AI architecture with appropriate models, pipelines, and deployment strategies.'
    },
    {
      number: '04',
      title: 'Development',
      description: 'Building AI systems with clean code, rigorous testing, and MLOps best practices.'
    },
    {
      number: '05',
      title: 'Deployment',
      description: 'Deploying to production with monitoring, logging, and continuous improvement pipelines.'
    },
    {
      number: '06',
      title: 'Optimization',
      description: 'Iterating on model performance, reducing latency, and scaling for business growth.'
    }
  ];

  return (
    <AnimatedSection id="process" className="py-32 relative">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-amber-600 font-medium mb-4 block">How I Work</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="gradient-text">Process</span>
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            A proven methodology for delivering production-ready AI solutions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="relative group"
            >
              <GlassCard className="p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-gradient-to-br from-amber-300 to-yellow-300 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" />
                <div className="text-6xl font-bold gradient-text mb-4">{step.number}</div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-slate-600">{step.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};



// Testimonials Section
const Testimonials = () => {
  const testimonials = [
    {
      name: 'Dr. Sarah Chen',
      role: 'AI Research Director',
      content: 'Delivered production-ready AI systems that transformed our operations and delivered measurable business impact. Exceptional expertise in building scalable solutions.',
      rating: 5
    },
    {
      name: 'Michael Rodriguez',
      role: 'CTO, TechStartup',
      content: 'Creates intelligent automation systems that drive real business results. Outstanding technical execution combined with strategic business alignment.',
      rating: 5
    },
    {
      name: 'Jennifer Park',
      role: 'VP Operations, RetailCo',
      content: 'Engineered AI solutions that deliver tangible ROI and operational efficiency. Professional, responsive, and consistently exceeds expectations.',
      rating: 5
    },
    {
      name: 'David Thompson',
      role: 'Engineering Manager, MFG Inc',
      content: 'Collaborates to create production-ready AI systems that achieve measurable impact. The kind of partner you need for transformative AI projects.',
      rating: 5
    }
  ];

  return (
    <AnimatedSection id="testimonials" className="py-32 relative">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-amber-600 font-medium mb-4 block">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Client <span className="gradient-text">Reviews</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <GlassCard key={testimonial.name} delay={index * 0.1} className="p-8">
              <Quote className="w-10 h-10 text-amber-600 mb-4" />
              <p className="text-slate-800 text-lg mb-6 leading-relaxed font-medium">{testimonial.content}</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-yellow-400 flex items-center justify-center text-lg font-bold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-slate-600">{testimonial.role}</div>
                </div>
                <div className="ml-auto flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

// FAQ Section
const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'What types of AI projects do you specialize in?',
      answer: 'I specialize in Generative AI, LLM integration, RAG pipelines, NLP systems, computer vision, and time series forecasting. My projects range from AI chatbots and knowledge assistants to production-grade ML systems with measurable business impact.'
    },
    {
      question: 'What is your typical project timeline?',
      answer: 'Project timelines vary based on scope. A prototype RAG system takes 4-6 weeks, while production-grade AI platforms with full deployment can take 3-4 months. I provide detailed timelines during the discovery phase.'
    },
    {
      question: 'Do you offer ongoing support after project completion?',
      answer: 'Yes! I offer various maintenance packages including model monitoring, performance optimization, and updates. I also provide training for your team to ensure smooth adoption of AI systems.'
    },
    {
      question: 'What cloud platforms do you work with?',
      answer: 'I have extensive experience with AWS and GCP, including services like EC2, S3, Lambda, Vertex AI, and Cloud Run. I containerize applications with Docker and orchestrate with Kubernetes for scalable deployments.'
    },
    {
      question: 'How do you ensure AI system quality?',
      answer: 'I implement rigorous testing, evaluation metrics, and monitoring. For ML systems, I focus on accuracy, latency, and business KPIs. For LLMs, I ensure proper evaluation frameworks and guard against hallucinations.'
    },
    {
      question: 'What are your payment terms?',
      answer: 'Typically, I work with 30% upfront deposit, 30% at design approval, and 40% upon completion. For larger projects, we can discuss milestone-based payments.'
    }
  ];

  return (
    <AnimatedSection id="faq" className="py-32 relative">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-amber-600 font-medium mb-4 block">FAQ</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-left flex items-center justify-between"
              >
                <span className="font-semibold text-lg">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-amber-600" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-slate-600">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

// CTA Section
const CTA = () => {
  return (
    <AnimatedSection id="contact" className="py-32 relative">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="cta-gradient rounded-3xl p-12 md:p-16 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/40 to-amber-400/40" />
          <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-400 rounded-full blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-amber-400 rounded-full blur-3xl opacity-30 translate-x-1/2 translate-y-1/2" />

          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Build Your <span className="text-white">AI Solution</span>?
            </h2>
            <p className="text-xl text-slate-800 font-medium mb-10 max-w-2xl mx-auto">
              Let's collaborate to create production-ready AI systems that deliver measurable business impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="mailto:racerics@gmail.com"
                className="px-8 py-4 bg-white text-gray-900 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail className="w-5 h-5" />
                Get In Touch
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/eric-skariah-alexander/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 glass-card rounded-full font-semibold text-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin className="w-5 h-5" />
                Connect on LinkedIn
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/10">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-300 flex items-center justify-center">
              <span className="text-xl font-bold">EA</span>
            </div>
            <div>
              <div className="font-semibold">Eric Skariah Alexander</div>
              <div className="text-sm text-slate-600">AI Engineer</div>
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm text-slate-600">
            <a href="mailto:racerics@gmail.com" className="flex items-center gap-2 hover:text-amber-700 transition-colors">
              <Mail className="w-4 h-4" />
              racerics@gmail.com
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              India
            </span>
            <a href="tel:+919656233412" className="flex items-center gap-2 hover:text-amber-700 transition-colors">
              +91 9656233412
            </a>
          </div>

          <div className="text-sm text-slate-600">
            © 2025 Eric Skariah Alexander. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

// Navigation
const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Why Me', href: '#why-me' },
    { label: 'Projects', href: '#projects' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'py-4 backdrop-blur-2xl shadow-2xl/10' : 'py-6'
        }`}
      >
        <div className="container">
          <div className={`flex items-center justify-between px-6 py-4 rounded-3xl border border-white/10 shadow-2xl/5 bg-white/10 backdrop-blur-xl ${
            isScrolled ? 'glass-card' : ''
          }`}>
            <a href="#" className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-300 shadow-xl shadow-amber-200/40 flex items-center justify-center border border-white/20">
                <span className="font-black text-lg tracking-tight text-white">EA</span>
              </div>
              <span className="font-semibold text-lg md:text-xl tracking-tight hidden sm:block text-slate-900">Eric Skariah Alexander</span>
            </a>

            <div className="hidden lg:flex items-center gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-5 py-2 rounded-xl text-base font-medium text-slate-700 hover:text-amber-800 hover:bg-amber-50 transition-all"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <button
              className="lg:hidden p-2"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-gradient-to-br from-yellow-400/80 to-amber-400/80 backdrop-blur-xl"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-80 bg-white/95 p-8 shadow-2xl shadow-amber-200/40"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-6 right-6"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X className="w-6 h-6" />
              </button>

              <div className="mt-16 space-y-4">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="block py-3 text-xl font-medium hover:text-amber-700 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// Main App
function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <div className="app">
      <GrainOverlay />
      <Navigation />
      <Hero />
      <About />
      <Services />
      <WhyWorkWithMe />
      <Projects />
      <Process />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;