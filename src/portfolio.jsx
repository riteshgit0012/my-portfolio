import photo from "./assets/photo.jpg";
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Mail, 
  ExternalLink, 
  Code2, 
  Palette, 
  Terminal, 
  Cpu, 
  X,
  ChevronRight,
  Menu,
  MapPin,
  Calendar,
  Briefcase,
  Star,
  Zap,
  Globe,
  Heart,
  GraduationCap,
  Brain,
  Eye,
  Gamepad2,
  Bot,
  Video,
  Image as ImageIcon,
  BookOpen,
  Database,
  Layout,
  Monitor
} from 'lucide-react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

// --- Utility Function ---
function cn(...inputs) {
  return twMerge(clsx(...inputs));
}

// --- Real Projects Data (Your Actual Work) ---
const PROJECTS = [
  {
    id: 1,
    title: "Learning Management System",
    category: "Web",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=800",
    description: "Complete LMS built with ASP.NET featuring course management, student enrollment, progress tracking, assignments submission, and interactive learning modules. Implemented role-based authentication for admins, teachers, and students.",
    tech: ["ASP.NET", "C#", "SQL Server", "Bootstrap", "jQuery", "Entity Framework"],
    link: "#",
    color: "from-blue-500 to-cyan-500",
    icon: <BookOpen className="w-6 h-6" />
  },
  {
    id: 2,
    title: "Face Detection System",
    category: "AI/ML",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=800",
    description: "Real-time face detection system using OpenCV and Haar Cascades. Features face recognition, attendance marking, and security alert system. Achieved 95% accuracy on custom trained dataset.",
    tech: ["Python", "OpenCV", "Haar Cascades", "NumPy", "Machine Learning"],
    link: "#",
    color: "from-green-500 to-emerald-500",
    icon: <Brain className="w-6 h-6" />
  },
  {
    id: 3,
    title: "Eye Detection & Tracking",
    category: "AI/ML",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800",
    description: "Advanced computer vision project for eye detection and gaze tracking. Applications include driver fatigue detection, accessibility tools for disabled users, and attention monitoring systems.",
    tech: ["Python", "OpenCV", "Dlib", "TensorFlow", "Computer Vision"],
    link: "#",
    color: "from-purple-500 to-pink-500",
    icon: <Eye className="w-6 h-6" />
  },
  {
    id: 4,
    title: "Tic Tac Toe AI Game",
    category: "Game",
    image: "https://images.unsplash.com/photo-1611996908543-160275cc0d6a?auto=format&fit=crop&q=80&w=800",
    description: "Unbeatable Tic Tac Toe game with AI opponent using Minimax algorithm. Features multiple difficulty levels, score tracking, player vs player mode, and beautiful GUI using Pygame.",
    tech: ["Python", "Pygame", "Minimax Algorithm", "AI", "Game Development"],
    link: "#",
    color: "from-orange-500 to-red-500",
    icon: <Gamepad2 className="w-6 h-6" />
  },
  {
    id: 5,
    title: "AI Chat Bot",
    category: "AI/ML",
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&q=80&w=800",
    description: "Intelligent chatbot with Natural Language Processing capabilities. Features intent recognition, context awareness, multi-language support, and integration with messaging platforms.",
    tech: ["Python", "NLTK", "TensorFlow", "Flask", "NLP"],
    link: "#",
    color: "from-indigo-500 to-violet-500",
    icon: <Bot className="w-6 h-6" />
  },
  {
    id: 6,
    title: "Screen Recorder App",
    category: "Desktop",
    image: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&q=80&w=800",
    description: "Desktop screen recording application with audio capture. Features region selection, webcam overlay, system audio recording, multiple export formats (MP4, AVI, GIF), and scheduled recording.",
    tech: ["Python", "PyQt5", "OpenCV", "FFmpeg", "Desktop App"],
    link: "#",
    color: "from-yellow-500 to-amber-500",
    icon: <Video className="w-6 h-6" />
  },
  {
    id: 7,
    title: "Image Recognition System",
    category: "AI/ML",
    image: "https://images.unsplash.com/photo-1561736778-92e52a7769ef?auto=format&fit=crop&q=80&w=800",
    description: "Deep learning-based image classification using Convolutional Neural Networks (CNN). Achieved 92% accuracy on custom dataset with transfer learning from pre-trained models.",
    tech: ["Python", "Keras", "TensorFlow", "CNN", "Deep Learning"],
    link: "#",
    color: "from-teal-500 to-cyan-500",
    icon: <ImageIcon className="w-6 h-6" />
  },
  {
    id: 8,
    title: "Portfolio Website",
    category: "Web",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&q=80&w=800",
    description: "Modern responsive portfolio built with React.js and Tailwind CSS. Features smooth animations, dark mode, interactive project showcase, and contact form integration.",
    tech: ["React", "Tailwind CSS", "Framer Motion", "Vite", "JavaScript"],
    link: "#",
    color: "from-pink-500 to-rose-500",
    icon: <Layout className="w-6 h-6" />
  }
];

// --- Skills Data (Your Actual Skills) ---
const SKILLS = [
  { name: "React.js", level: 75, icon: <Code2 className="w-5 h-5" />, color: "bg-blue-500" },
  { name: "JavaScript", level: 80, icon: <Terminal className="w-5 h-5" />, color: "bg-yellow-500" },
  { name: "Python", level: 85, icon: <Database className="w-5 h-5" />, color: "bg-green-500" },
  { name: "Django (Learning)", level: 60, icon: <Zap className="w-5 h-5" />, color: "bg-emerald-600" },
  { name: "Machine Learning", level: 80, icon: <Brain className="w-5 h-5" />, color: "bg-purple-500" },
  { name: "ASP.NET / C#", level: 70, icon: <Monitor className="w-5 h-5" />, color: "bg-indigo-500" },
  { name: "OpenCV / Computer Vision", level: 82, icon: <Eye className="w-5 h-5" />, color: "bg-orange-500" },
  { name: "SQL / Database", level: 75, icon: <Database className="w-5 h-5" />, color: "bg-cyan-500" },
];

// --- Experience Data (Your Real Experience) ---
const EXPERIENCE = [
  {
    year: "2025 - 2026",
    role: "Junior Web Developer",
    company: "Inverted Energy Pvt Ltd",
    description: "Working with JavaScript, Node.js, React.js, Python with Django and various frontend frameworks. Building scalable web applications and contributing to full-stack development projects.",
    icon: <Code2 className="w-5 h-5" />,
    current: true
  },
  {
    year: "2024",
    role: "Python & ML Trainee",
    Institute: "NIELIT GKP (U.P), INDIA",
    description: "Completed 3 months intensive training in Python, Machine Learning, and Computer Vision. Built multiple AI projects including Face Detection, Chatbot, and Image Recognition systems.",
    icon: <GraduationCap className="w-5 h-5" />,
    current: false
  },
  {
    year: "2023 - 2024",
    role: "Self Learning & Projects",
    company: "Personal Projects",
    description: "Started journey with ASP.NET web development. Built Learning Management System and explored Python programming fundamentals. Created multiple personal projects.",
    icon: <BookOpen className="w-5 h-5" />,
    current: false
  }
];

const TYPING_TEXTS = [
  "React Developer",
  "Python Programmer", 
  "ML Enthusiast",
  "Full Stack Learner",
  "Problem Solver"
];

// --- Components ---

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 origin-left z-50"
      style={{ scaleX }}
    />
  );
};

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] bg-zinc-950 flex flex-col items-center justify-center px-4"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center w-full max-w-md"
      >
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-8 tracking-tighter">
          Ritesh<span className="text-indigo-500">  </span>Sharma
        </h1>
        <div className="w-full max-w-xs mx-auto h-1 bg-zinc-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-zinc-500 mt-4 font-mono">{progress}%</p>
      </motion.div>
    </motion.div>
  );
};

const TypingAnimation = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const text = TYPING_TEXTS[currentIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (currentText.length < text.length) {
          setCurrentText(text.slice(0, currentText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (currentText.length > 0) {
          setCurrentText(currentText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % TYPING_TEXTS.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentIndex]);

  return (
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  );
};

const TiltCard = ({ children, className }) => {
  const ref = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    
    setRotateX((mouseY / (rect.height / 2)) * -10);
    setRotateY((mouseX / (rect.width / 2)) * 10);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transformStyle: 'preserve-3d'
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const Modal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 50 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative w-full max-w-5xl overflow-hidden bg-zinc-900/95 border border-zinc-700 rounded-2xl sm:rounded-3xl shadow-2xl max-h-[95vh] sm:max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 p-2 sm:p-3 text-white transition-all bg-black/50 rounded-full hover:bg-white/20 hover:rotate-90"
        >
          <X size={20} className="sm:w-6 sm:h-6" />
        </button>

        <div className="grid md:grid-cols-2">
          <div className="h-48 sm:h-72 md:h-auto relative overflow-hidden group">
            <motion.img 
              src={project.image} 
              alt={project.title}
              className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
            />
            <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20 mix-blend-overlay`} />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent md:bg-gradient-to-r" />
            
            {/* Icon Badge */}
            <div className="absolute top-4 left-4 w-10 h-10 sm:w-14 sm:h-14 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
              {project.icon}
            </div>
          </div>
          
          <div className="p-4 sm:p-8 md:p-12 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className={`inline-block px-3 py-1 sm:px-4 sm:py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 bg-gradient-to-r ${project.color} text-white`}>
                {project.category}
              </span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight"
            >
              {project.title}
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-zinc-400 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8"
            >
              {project.description}
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mb-6 sm:mb-8"
            >
              <h4 className="text-xs sm:text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-3 sm:mb-4">Technologies Used</h4>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {project.tech.map((t, i) => (
                  <motion.span 
                    key={t} 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + (i * 0.1) }}
                    className="px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium text-white bg-zinc-800 border border-zinc-700 rounded-full hover:border-indigo-500 hover:bg-zinc-700 transition-colors"
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <motion.a
                href={project.link}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-8 sm:py-4 font-bold text-white rounded-full bg-gradient-to-r ${project.color} shadow-lg shadow-indigo-500/25 text-sm sm:text-base`}
              >
                Live Demo <ExternalLink size={18} className="sm:w-5 sm:h-5" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-8 sm:py-4 font-bold text-white border-2 border-zinc-700 rounded-full hover:border-white transition-colors text-sm sm:text-base"
              >
                <Github size={18} className="sm:w-5 sm:h-5" /> Code
              </motion.a>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-500 border-b border-transparent",
        isScrolled ? "bg-zinc-950/90 backdrop-blur-xl border-zinc-800/50 py-3 sm:py-4" : "bg-transparent py-4 sm:py-6"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between">
        <motion.a 
          href="#" 
          className="text-xl sm:text-2xl font-bold text-white tracking-tighter group"
          whileHover={{ scale: 1.05 }}
        >
          Ritesh<span className="text-indigo-500 group-hover:text-purple-500 transition-colors">  </span>Sharma
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1 bg-zinc-900/50 backdrop-blur-md rounded-full p-1 border border-zinc-800">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="px-4 lg:px-5 py-2 text-sm font-medium text-zinc-400 hover:text-white rounded-full hover:bg-zinc-800 transition-all"
            >
              {link.name}
            </a>
          ))}
        </div>

        <motion.a 
          href="#contact"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="hidden md:flex px-5 py-2 sm:px-6 sm:py-2.5 text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full hover:shadow-lg hover:shadow-indigo-500/25 transition-all"
        >
          Contact Me
        </motion.a>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-zinc-950/95 backdrop-blur-xl border-b border-zinc-800 overflow-hidden"
          >
            <div className="flex flex-col p-4 sm:p-6 gap-2">
              {navLinks.map((link, i) => (
                <motion.a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="text-base sm:text-lg font-medium text-zinc-300 hover:text-white py-3 px-4 rounded-xl hover:bg-zinc-900 transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              <a 
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-4 w-full py-3 text-center font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl"
              >
                Contact Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 sm:pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-zinc-950">
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, 180, 360],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-[300px] h-[300px] sm:w-[600px] sm:h-[600px] bg-indigo-600/20 rounded-full blur-[80px] sm:blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1.3, 1, 1.3],
            rotate: [360, 180, 0],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] sm:w-[600px] sm:h-[600px] bg-purple-600/20 rounded-full blur-[80px] sm:blur-[120px]" 
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-zinc-900/80 border border-zinc-800 text-indigo-400 text-xs sm:text-sm font-medium mb-4 sm:mb-6 backdrop-blur-sm">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  Available for opportunities
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight mb-4 sm:mb-6"
              >
                Hi, I'm <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                  Ritesh Sharma 
                </span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg sm:text-2xl md:text-3xl text-zinc-400 mb-6 sm:mb-8 h-8 sm:h-10"
              >
                <TypingAnimation />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-base sm:text-lg text-zinc-400 mb-8 sm:mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed px-2 sm:px-0"
              >
                A passionate developer with 1 year of experience in Python, Machine Learning, 
                and Web Development. Currently working at Inverted Energy and Learning React.js.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4"
              >
                <motion.a 
                  href="#projects" 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white text-zinc-950 rounded-full font-bold hover:shadow-xl hover:shadow-white/20 transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  View Projects <ChevronRight size={18} className="sm:w-5 sm:h-5" />
                </motion.a>
                <motion.a 
                  href="#contact" 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-zinc-900 text-white border-2 border-zinc-800 rounded-full font-bold hover:border-indigo-500 hover:bg-zinc-800 transition-all text-sm sm:text-base"
                >
                  Contact Me
                </motion.a>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex items-center justify-center lg:justify-start gap-6 sm:gap-8 mt-8 sm:mt-12"
              >
                {[
                  { value: "8+", label: "Projects" },
                  { value: "1+", label: "Years Exp." },
                  { value: "3mo", label: "Training" }
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs sm:text-sm text-zinc-500">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right Content - Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="order-1 lg:order-2 flex justify-center mb-8 lg:mb-0 px-8 sm:px-12"
            >
              <TiltCard className="relative">
                {/* Glow Effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full blur opacity-30 group-hover:opacity-75 transition duration-1000 group-hover:duration-200" />
                
                {/* Main Image Container */}
                <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-zinc-800 shadow-2xl">
                  <img 
                    src={photo}
                    alt="Ritesh"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800";
                    }}
                  />
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent" />
                </div>

                {/* Floating Badges - Hidden on small mobile */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="hidden sm:block absolute -top-4 -right-4 bg-zinc-900 border border-zinc-700 rounded-2xl p-3 sm:p-4 shadow-xl"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                      <Code2 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
                    </div>
                    <div>
                      <div className="text-xs text-zinc-500">Learning</div>
                      <div className="text-xs sm:text-sm font-bold text-white">React.js</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="hidden sm:block absolute -bottom-4 -left-4 bg-zinc-900 border border-zinc-700 rounded-2xl p-3 sm:p-4 shadow-xl"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-yellow-500/20 rounded-full flex items-center justify-center">
                      <Terminal className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />
                    </div>
                    <div>
                      <div className="text-xs text-zinc-500">Expert</div>
                      <div className="text-xs sm:text-sm font-bold text-white">Python</div>
                    </div>
                  </div>
                </motion.div>
              </TiltCard>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 sm:gap-3"
      >
        <span className="text-xs text-zinc-500 uppercase tracking-widest">Scroll Down</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-zinc-700 rounded-full flex justify-center pt-1.5 sm:pt-2"
        >
          <motion.div 
            animate={{ opacity: [1, 0], y: [0, 12] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 sm:w-1.5 h-1 sm:h-1.5 bg-indigo-500 rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-20 sm:py-32 bg-zinc-950 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      <div className="absolute top-1/2 right-0 w-48 h-48 sm:w-96 sm:h-96 bg-indigo-600/10 rounded-full blur-[80px] sm:blur-[100px]" />

      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image & Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10">
              <TiltCard className="relative rounded-2xl sm:rounded-3xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800"
                  alt="About Ritesh"
                  className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
              </TiltCard>

              {/* Info Cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-6 sm:-bottom-10 -right-2 sm:-right-10 bg-zinc-900/90 backdrop-blur-xl border border-zinc-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-2xl"
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg sm:rounded-xl flex items-center justify-center">
                    <Briefcase className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <div>
                    <div className="text-lg sm:text-2xl font-bold text-white">Inverted</div>
                    <div className="text-xs sm:text-sm text-zinc-400">Energy Pvt Ltd</div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Decorative */}
            <div className="absolute -top-6 sm:-top-10 -left-6 sm:-left-10 w-24 h-24 sm:w-40 sm:h-40 border-2 border-dashed border-zinc-800 rounded-full animate-spin-slow" />
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-8 lg:mt-0"
          >
            <span className="text-indigo-400 font-mono text-xs sm:text-sm tracking-wider uppercase mb-3 sm:mb-4 block">
              About Me
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">
              Building the future with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                code & creativity
              </span>
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg mb-4 sm:mb-6 leading-relaxed">
              I'm a software developer with 1 year of professional experience, currently working at 
              <strong> Inverted Energy Pvt Ltd</strong> as a Junior Web Developer. My journey in tech 
              started with ASP.NET, where I built a complete Learning Management System from scratch.
            </p>
            <p className="text-zinc-400 text-base sm:text-lg mb-4 sm:mb-6 leading-relaxed">
              I completed 3 months of intensive training at <strong>Techpile Technology Pvt Ltd</strong>, 
              where I mastered Python and Machine Learning. During this period, I built multiple AI projects 
              including Face Detection, Eye Tracking, AI Chatbot, and Image Recognition systems.
            </p>
            <p className="text-zinc-400 text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed">
              Currently, I'm expanding my skills in <strong>React.js</strong> and <strong>Django</strong> 
              to become a full-stack developer. I'm passionate about creating innovative solutions 
              that combine web technologies with artificial intelligence.
            </p>

            {/* Personal Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-10">
              {[
                { icon: <MapPin size={18} className="sm:w-5 sm:h-5" />, label: "Location", value: "Ayodhya, U.P., India" },
                { icon: <Calendar size={18} className="sm:w-5 sm:h-5" />, label: "Experience", value: "1 Year" },
                { icon: <Mail size={18} className="sm:w-5 sm:h-5" />, label: "Email", value: "ritesh224172@gmail.com" },
                { icon: <Briefcase size={18} className="sm:w-5 sm:h-5" />, label: "Current", value: "Inverted Energy" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  className="flex items-center gap-3"
                >
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-indigo-400">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500">{item.label}</div>
                    <div className="text-xs sm:text-sm font-medium text-white">{item.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-full hover:shadow-lg hover:shadow-indigo-500/25 transition-all text-sm sm:text-base"
            >
              Get In Touch
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  const categories = ['All', 'Web', 'AI/ML', 'Game', 'Desktop'];

  return (
    <section id="projects" className="py-20 sm:py-32 bg-zinc-950 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-indigo-400 font-mono text-xs sm:text-sm tracking-wider uppercase mb-3 sm:mb-4 block"
          >
            Portfolio
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 sm:mb-6"
          >
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Projects</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-zinc-400 max-w-2xl mx-auto text-base sm:text-lg px-2"
          >
            A showcase of my work in Web Development, Machine Learning, and Python Programming.
          </motion.p>
        </div>

        {/* Filter Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 sm:mb-16 px-2"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "px-4 sm:px-6 py-2 sm:py-3 rounded-full text-xs sm:text-sm font-medium transition-all duration-300",
                filter === cat 
                  ? "bg-white text-zinc-950 shadow-lg shadow-white/10" 
                  : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-zinc-700 hover:text-white"
              )}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                key={project.id}
                className="group relative"
              >
                <TiltCard className="h-full">
                  <div 
                    className="relative h-full bg-zinc-900 rounded-2xl sm:rounded-3xl overflow-hidden border border-zinc-800 hover:border-zinc-700 transition-all duration-500 cursor-pointer"
                    onClick={() => setSelectedProject(project)}
                  >
                    {/* Image */}
                    <div className="aspect-[4/3] overflow-hidden relative">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                      
                      {/* Icon Badge */}
                      <div className="absolute top-3 left-3 sm:top-4 sm:left-4 w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white">
                        {project.icon}
                      </div>
                      
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-zinc-950/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center backdrop-blur-sm">
                        <motion.div
                          initial={{ scale: 0 }}
                          whileHover={{ scale: 1.1 }}
                          className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white flex items-center justify-center"
                        >
                          <ExternalLink className="w-5 h-5 sm:w-6 sm:h-6 text-zinc-950" />
                        </motion.div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4 sm:p-5">
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-xs font-bold uppercase tracking-wider bg-gradient-to-r ${project.color} bg-clip-text text-transparent`}>
                          {project.category}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors line-clamp-1">
                        {project.title}
                      </h3>
                      <p className="text-zinc-400 text-xs sm:text-sm line-clamp-2">
                        {project.description}
                      </p>
                      
                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-3 sm:mt-4">
                        {project.tech.slice(0, 2).map((t) => (
                          <span key={t} className="text-xs text-zinc-500 bg-zinc-800 px-2 py-0.5 sm:px-2 sm:py-1 rounded">
                            {t}
                          </span>
                        ))}
                        {project.tech.length > 2 && (
                          <span className="text-xs text-zinc-500">+{project.tech.length - 2}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <Modal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
    </section>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="py-20 sm:py-32 bg-zinc-950 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      <div className="absolute top-1/2 left-0 w-48 h-48 sm:w-96 sm:h-96 bg-purple-600/10 rounded-full blur-[80px] sm:blur-[100px]" />
      
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-indigo-400 font-mono text-xs sm:text-sm tracking-wider uppercase mb-3 sm:mb-4 block"
          >
            Journey
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 sm:mb-6"
          >
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Experience</span>
          </motion.h2>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline Line - Hidden on mobile, shown on md+ */}
          <div className="absolute left-4 sm:left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500 via-purple-500 to-transparent md:-translate-x-1/2" />

          {EXPERIENCE.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative mb-12 sm:mb-16 last:mb-0 pl-12 sm:pl-16 md:pl-0"
            >
              {/* Timeline Dot */}
              <div className="absolute left-2 sm:left-6 md:left-1/2 top-0 w-3 h-3 sm:w-4 sm:h-4 bg-zinc-950 border-2 border-indigo-500 rounded-full md:-translate-x-1/2 z-10">
                {exp.current && (
                  <div className="absolute inset-0 bg-indigo-500 rounded-full animate-ping opacity-20" />
                )}
              </div>

              {/* Content */}
              <div className={cn(
                "md:w-1/2",
                index % 2 === 0 ? "md:pr-12 md:ml-auto" : "md:pl-12"
              )}>
                <div className={cn(
                  "bg-zinc-900/50 backdrop-blur-sm border rounded-xl sm:rounded-2xl p-4 sm:p-6 transition-all duration-300 group",
                  exp.current ? "border-indigo-500/50 shadow-lg shadow-indigo-500/10" : "border-zinc-800 hover:border-indigo-500/30"
                )}>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                    <div className={cn(
                      "w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110 shrink-0",
                      exp.current ? "bg-indigo-500 text-white" : "bg-gradient-to-br from-indigo-500/20 to-purple-500/20 text-indigo-400"
                    )}>
                      {exp.icon}
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                      <span className="text-indigo-400 font-mono text-xs sm:text-sm">{exp.year}</span>
                      {exp.current && (
                        <span className="px-2 py-0.5 text-xs bg-green-500/20 text-green-400 rounded-full w-fit">Current</span>
                      )}
                    </div>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-1">{exp.role}</h3>
                  <p className="text-purple-400 font-medium text-sm sm:text-base mb-2">{exp.company || exp.Institute}</p>
                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">{exp.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  return (
    <section className="py-20 sm:py-32 bg-zinc-950 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-indigo-400 font-mono text-xs sm:text-sm tracking-wider uppercase mb-3 sm:mb-4 block"
          >
            Expertise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 sm:mb-6"
          >
            Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Technologies</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {SKILLS.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="group relative bg-zinc-900/50 border border-zinc-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:border-zinc-700 transition-all hover:shadow-xl hover:shadow-indigo-500/10"
            >
              <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl ${skill.color} bg-opacity-20 flex items-center justify-center text-white group-hover:scale-110 transition-transform`}>
                  {skill.icon}
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm sm:text-base">{skill.name}</h3>
                  <span className="text-xs text-zinc-500">{skill.level}%</span>
                </div>
              </div>
              
              <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                  className={`h-full ${skill.color} rounded-full relative`}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Form submitted:', formData);
    alert('Message sent successfully!');
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 sm:py-32 bg-zinc-950 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      <div className="absolute top-1/2 left-0 w-48 h-48 sm:w-72 sm:h-72 bg-indigo-600/10 rounded-full blur-[80px] sm:blur-[100px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-48 h-48 sm:w-72 sm:h-72 bg-purple-600/10 rounded-full blur-[80px] sm:blur-[100px] -translate-y-1/2" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-indigo-400 font-mono text-xs sm:text-sm tracking-wider uppercase mb-3 sm:mb-4 block"
            >
              Get In Touch
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 sm:mb-6"
            >
              Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Connect</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-zinc-400 max-w-2xl mx-auto text-base sm:text-lg px-2"
            >
              Have a project in mind or want to collaborate? I'm always open to discussing new opportunities.
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-6 sm:space-y-8"
            >
              <div className="space-y-4 sm:space-y-6">
                {[
                  { icon: <Mail size={20} className="sm:w-6 sm:h-6" />, title: "Email", value: "ritesh224172@gmail.com", href: "mailto:ritesh224172@gmail.com" },
                  { icon: <MapPin size={20} className="sm:w-6 sm:h-6" />, title: "Location", value: "Ayodhya, U.P., India", href: "#" },
                  { icon: <Briefcase size={20} className="sm:w-6 sm:h-6" />, title: "Availability", value: "Open to work", href: "#" }
                ].map((item, i) => (
                  <motion.a
                    key={i}
                    href={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 sm:gap-4 group"
                  >
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-500 transition-all shrink-0">
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm text-zinc-500">{item.title}</div>
                      <div className="text-white font-medium text-sm sm:text-base truncate group-hover:text-indigo-400 transition-colors">{item.value}</div>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Social Links */}
              <div className="pt-6 sm:pt-8 border-t border-zinc-800">
                <p className="text-xs sm:text-sm text-zinc-500 mb-3 sm:mb-4">Follow me on</p>
                <div className="flex gap-3 sm:gap-4">
                  {[Github, Linkedin, Twitter].map((Icon, i) => (
                    <motion.a 
                      key={i} 
                      href="https://web.whatsapp.com/" 
                      whileHover={{ scale: 1.1, y: -5 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-white hover:text-zinc-950 hover:border-white transition-all"
                    >
                      <Icon size={18} className="sm:w-5 sm:h-5" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <form onSubmit={handleSubmit} className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10">
                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-zinc-400 mb-1.5 sm:mb-2">Your Name</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg sm:rounded-xl px-4 sm:px-5 py-3 sm:py-4 text-white text-sm sm:text-base focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-zinc-400 mb-1.5 sm:mb-2">Your Email</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg sm:rounded-xl px-4 sm:px-5 py-3 sm:py-4 text-white text-sm sm:text-base focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                      placeholder="abc@gmail.com"
                    />
                  </div>
                </div>
                <div className="mb-4 sm:mb-6">
                  <label className="block text-xs sm:text-sm font-medium text-zinc-400 mb-1.5 sm:mb-2">Your Message</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg sm:rounded-xl px-4 sm:px-5 py-3 sm:py-4 text-white text-sm sm:text-base focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all resize-none"
                    placeholder="Tell me about your message..."
                  />
                </div>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                  type="submit"
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-3 sm:py-4 rounded-lg sm:rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>Send Message <Mail size={18} className="sm:w-5 sm:h-5" /></>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-zinc-950 py-8 sm:py-12 border-t border-zinc-900 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-2"
          >
            <span className="text-xl sm:text-2xl text-white tracking-tighter">
              Ritesh<span className="text-indigo-500"> </span>Sharma
            </span>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-zinc-500 text-xs sm:text-sm text-center"
          >
            © {new Date().getFullYear()} Ritesh. Built with language and passion. All rights reserved.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex gap-4 sm:gap-6 text-xs sm:text-sm text-zinc-500"
          >
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---
export default function Portfolio() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <div className="bg-zinc-950 min-h-screen text-zinc-100 selection:bg-indigo-500/30 overflow-x-hidden">
          <ScrollProgress />
          <Navbar />
          <main>
            <Hero />
            <About />
            <Projects />
            <Experience />
            <Skills />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </>
  );
}